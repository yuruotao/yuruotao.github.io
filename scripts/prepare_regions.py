"""Offline asset preparation, independent of site builds.

Run with Python 3.12, Shapely 2.1 and PyProj 3.7. The input directory contains
Natural Earth ne_10m_admin_1_states_provinces.geojson (world.geojson) and Unicode
CLDR common/subdivisions/{en,zh}.xml. Keep public/unicode-license.txt with the data.
"""
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

import shapely as shp
from pyproj import Transformer
from shapely.affinity import affine_transform
from shapely.geometry import shape
from shapely.ops import transform

source = Path(sys.argv[1])


def labels(lang):
    tree = ET.parse(source / f'{lang}.xml')
    return {n.get('type').upper(): n.text.rstrip('¹²³⁴⁵') for n in tree.iter('subdivision')}


names = defaultdict(dict)
chinese = labels('zh')
for key, name in labels('en').items():
    names[key[:2]][key[2:]] = [name, chinese.get(key) or name]

# First-level codes for sources that also provide smaller districts.
uk = {'England': 'ENG', 'Scotland': 'SCT', 'Wales': 'WLS', 'Northern Ireland': 'NIR'}
poland = dict(zip('DS KP LU LB LD MA MZ OP PK PD PM SL SK WN WP ZP'.split(),
                  [f'{i:02}' for i in range(2, 33, 2)]))
groups = defaultdict(lambda: defaultdict(list))
for feature in json.loads((source / 'world.geojson').read_text())['features']:
    p = feature['properties']
    country = p['iso_a2']
    if not re.fullmatch('[A-Z]{2}', country):
        continue
    code = p['iso_3166_2'].split('-')[-1].strip()
    region = (p['region_cod'] or '').strip()
    if country == 'GB':
        code = uk[p['geonunit']]
    elif country == 'FR' and p['geonunit'] != 'France':
        continue  # Overseas departments have individual country codes.
    elif country == 'NL' and code.startswith('BQ'):
        continue  # Caribbean Netherlands uses a separate country code.
    elif country in ('FR', 'IT') and region.startswith(country + '-'):
        code = region[3:]
    elif country == 'ES' and p['region'] not in ('Ceuta', 'Melilla'):
        code = {'ES.NA': 'NC', 'ES.PM': 'IB', 'ES.LO': 'RI'}.get(region, region[3:])
    elif country == 'PL':
        code = poland[code]
    elif country == 'IN' and code == 'OR':
        code = 'OD'
    if not re.fullmatch('[A-Z0-9]{1,3}', code):
        continue
    name = p['name_en'] or p['name']
    if name:
        names[country].setdefault(code, [name, p['name_zh'] or name])
    if code in names[country]:
        groups[country][code].append(shape(feature['geometry']))


def polygons(geom):
    if geom.geom_type == 'Polygon':
        yield geom
    elif hasattr(geom, 'geoms'):
        for part in geom.geoms:
            yield from polygons(part)


def project(units, frame):
    # A local equal-area projection keeps the date line continuous. First fit
    # the main land masses so tiny, distant islands cannot shrink the map.
    x, y, width, height = frame
    primary = [max(polygons(g), key=lambda a: a.area) for g in units.values()]
    center = shp.GeometryCollection(primary).centroid
    crs = f'+proj=laea +lat_0={center.y} +lon_0={center.x} +datum=WGS84'
    project_point = Transformer.from_crs('EPSG:4326', crs, always_xy=True).transform
    bounds = shp.total_bounds([transform(project_point, p) for p in primary])
    left, bottom, right, top = bounds
    scale = min(width / (right - left), height / (top - bottom))
    affine = [scale, 0, 0, -scale, x + (width - scale * (right + left)) / 2,
              y + (height + scale * (top + bottom)) / 2]
    box = shp.box(x - 4, y - 4, x + width + 4, y + height + 4)
    shapes = []
    for unit in units.values():
        g = affine_transform(transform(project_point, unit), affine)
        parts = sorted(polygons(g), key=lambda a: -a.area)
        parts = [a for i, a in enumerate(parts) if not i or (a.area >= 2 and box.intersects(a))]
        shapes.append(shp.MultiPolygon(parts))
    # Simplify adjacent polygons together to preserve shared borders.
    result = shp.coverage_simplify(shapes, 1.65)
    return dict(zip(units, result))


def outline(geom):
    center = shp.maximum_inscribed_circle(geom, tolerance=.4).coords[0]
    path = []
    for poly in polygons(geom):
        for ring in [poly.exterior, *poly.interiors]:
            points = []
            for x, y in ring.coords[:-1]:
                point = f'{round(x)},{round(y)}'
                if not points or points[-1] != point:
                    points.append(point)
            if len(set(points)) >= 3:
                path.append('M' + ' '.join(points) + 'Z')
    xy = list(map(round, center))
    return {'d': ''.join(path) or f'M{xy[0]},{xy[1]}h1v1h-1Z', 'xy': xy}


maps = {}
for country, regions in sorted(groups.items()):
    if len(regions) < 2:
        continue
    units = {k: shp.union_all(v) for k, v in regions.items()}
    if country == 'US':
        alaska, hawaii = units.pop('AK'), units.pop('HI')
        projected = project(units, (12, 9, 496, 327))
        projected.update(project({'AK': alaska}, (10, 251, 113, 94)))
        islands = {i: p for i, p in enumerate(polygons(hawaii)) if p.area > .02}
        projected['HI'] = shp.union_all(list(project(islands, (123, 302, 67, 39)).values()))
    else:
        projected = project(units, (12, 10, 496, 334))
    maps[country] = {k: outline(g) for k, g in projected.items()}


def write(path, data):
    rows = [json.dumps(k) + ':' + json.dumps(v, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
            for k, v in sorted(data.items())]
    Path(path).write_text('{\n' + ',\n'.join(rows) + '\n}\n')


write('shared/regions.json', names)
write('scripts/region-outlines.json', maps)
print(len(maps), 'maps,', sum(map(len, maps.values())), 'outlines,', sum(map(len, names.values())), 'names')
