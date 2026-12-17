"""Record the Drive ID and checksum of one public asset after verifying the upload."""
from pathlib import Path
from urllib.parse import urlparse, parse_qs
import argparse
import re
import json
import tempfile
from hashlib import sha256

from drive import fetch, FILES, ROOT
import drive

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url', help='Site path, e.g. /papers/my-paper/figure.png')
parser.add_argument('file', type=Path, help='Original local file')
parser.add_argument('share', help='Google Drive link to the individual file')
args = parser.parse_args()
if not re.fullmatch(r'/(?:Ruotao-Yu-CV\.pdf|(?:archive/[^?#]+|papers/[^?#]+|images/portrait)\.(?:pdf|png|jpg|jpeg|dwg|xlsx|rar|zip))', args.url) or '..' in args.url.split('/'):
    parser.error('Choose a CV, archive, paper or portrait path.')
link = urlparse(args.share)
if link.hostname != 'drive.google.com':
    parser.error('Use a Google Drive file link.')
match = re.search(r'/file/d/([\w-]+)', link.path)
file_id = match[1] if match else parse_qs(link.query).get('id', [''])[0]
if not re.fullmatch(r'[\w-]{15,}', file_id):
    parser.error('Choose the link for an individual Drive file.')
data = args.file.read_bytes()
entry = {'id': file_id, 'bytes': len(data), 'sha256': sha256(data).hexdigest()}
with tempfile.TemporaryDirectory() as tmp:
    drive.PUBLIC = Path(tmp).resolve()
    fetch((args.url, entry))
FILES[args.url] = entry
(ROOT / 'content/drive-assets.json').write_text(
    json.dumps(FILES, ensure_ascii=False, indent=2, sort_keys=True) + '\n', encoding='utf-8')
print('Verified and registered', args.url)
