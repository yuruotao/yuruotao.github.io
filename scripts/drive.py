"""Populate the ignored static cache for local development and GitHub Pages."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
from pathlib import Path
from subprocess import run
from tempfile import NamedTemporaryFile

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
FILES = json.loads((ROOT / 'content/drive-assets.json').read_text(encoding='utf-8'))


def verify(file, entry):
    if not file.is_file() or file.stat().st_size != entry['bytes']:
        return False
    checksum = sha256()
    with file.open('rb') as stream:
        for data in iter(lambda: stream.read(1024 * 1024), b''):
            checksum.update(data)
    return checksum.hexdigest() == entry['sha256']


def fetch(pair, *, preserve_cv=True):
    key, entry = pair
    path = (PUBLIC / key.lstrip('/')).resolve()
    if PUBLIC not in path.parents:
        raise ValueError(key)
    # The publish step selects either a Drive download or a Markdown-generated CV.
    if preserve_cv and key == '/Ruotao-Yu-CV.pdf' and path.is_file():
        return
    if verify(path, entry):
        return
    path.parent.mkdir(exist_ok=True, parents=True)
    url = f"https://drive.usercontent.google.com/download?id={entry['id']}&export=download&confirm=t"
    with NamedTemporaryFile(dir=path.parent, delete=False) as output:
        temp = Path(output.name)
    try:
        run(['curl', '-fsSL', '--retry', '3', '--retry-all-errors', '--connect-timeout', '15',
             '--max-time', '150', '--output', str(temp), url], check=True)
        if not verify(temp, entry):
            raise ValueError(f'Drive returned unexpected data for {key}. Check the file ID and checksum.')
        temp.chmod(0o644)
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(fetch, FILES.items()))
    print(f'{len(FILES)} documents and images ready.')
