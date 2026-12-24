import { geoBounds, geoNaturalEarth1, geoPath } from 'd3-geo'

export const width = 540
export const height = 360

// Center the smallest longitude interval, including routes across the date line.
export function fitJourney(stops, worldView = false) {
  const coordinates = stops.map(({ lon, lat }) => [lon, lat])
  const points = { type: 'MultiPoint', coordinates }
  const [[west], [east]] = geoBounds(points)
  const center = (west + east + (east < west ? 360 : 0)) / 2
  const projection = geoNaturalEarth1()
  // In the world view keep the familiar Greenwich center unless the route
  // crosses the date line, in which case keep the Pacific together.
  if (!worldView || east < west) projection.rotate([-center, 0])
  if (worldView) {
    projection.fitExtent([[10, 12], [width - 10, height - 12]], { type: 'Sphere' })
  } else {
    // Measure at unit scale, reserving space for labels. Cap the zoom for
    // short journeys and for a single starting point.
    projection.scale(1).translate([0, 0])
    const [[x0, y0], [x1, y1]] = geoPath(projection).bounds(points)
    const scale = Math.min(2000, (width - 184) / (x1 - x0), (height - 152) / (y1 - y0))
    projection.scale(scale).translate([(width - (x0 + x1) * scale) / 2, (height - (y0 + y1) * scale) / 2])
  }
  projection.clipExtent([[-1, -1], [width + 1, height + 1]])
  const pins = coordinates.map(projection)
  return { projection, pins, legs: pins.slice(1).map((end, i) => leg(pins[i], end)) }
}

// Opposite directions bend to opposite sides. At the midpoint of a quadratic
// curve, the tangent is parallel to the line between its endpoints.
function leg([x, y], [u, v]) {
  const dx = u - x
  const dy = v - y
  const mx = (x + u) / 2
  const my = (y + v) / 2
  const cx = Math.max(12, Math.min(width - 12, mx - dy * .32))
  const cy = Math.max(12, Math.min(height - 12, my + dx * .32))
  return {
    path: `M${x} ${y}Q${cx} ${cy} ${u} ${v}`,
    arrow: Math.hypot(dx, dy) > 46 && `translate(${(mx + cx) / 2} ${(my + cy) / 2}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`,
  }
}
