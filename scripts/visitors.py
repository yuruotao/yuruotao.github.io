"""Build a public, aggregate GA4 snapshot. Credentials stay in the Actions runner."""
from datetime import date
import json
import os
from pathlib import Path

import pycountry
from google.oauth2.service_account import Credentials
from google.auth.transport.requests import AuthorizedSession

property_id = os.environ['GA_PROPERTY_ID']
if not property_id.isdecimal():
    raise ValueError('Use the numeric Google Analytics property ID.')
credentials = Credentials.from_service_account_info(
    json.loads(os.environ['GA_READER_JSON']),
    scopes=['https://www.googleapis.com/auth/analytics.readonly'],
)
session = AuthorizedSession(credentials)
endpoint = f'https://analyticsdata.googleapis.com/v1beta/properties/{property_id}:runReport'


def report(dimensions, metrics):
    payload = {
        'dateRanges': [{'startDate': '30daysAgo', 'endDate': 'yesterday'}],
        'dimensions': [{'name': name} for name in dimensions],
        'metrics': [{'name': name} for name in metrics],
    }
    response = session.post(endpoint, json=payload, timeout=25)
    response.raise_for_status()
    return response.json().get('rows', [])


# Query distinct users separately because one person may appear in several countries.
totals = report([], ['totalUsers', 'screenPageViews'])
users, views = [int(m['value']) for m in totals[0]['metricValues']] if totals else (0, 0)
places = []
for row in report(['countryId'], ['totalUsers']):
    country = pycountry.countries.get(alpha_2=row['dimensionValues'][0]['value'])
    if country:
        places.append({'id': country.numeric, 'count': int(row['metricValues'][0]['value'])})
Path('public/visitors.json').write_text(json.dumps({
    'users': users, 'views': views, 'places': places, 'updated': date.today().isoformat(),
}))
