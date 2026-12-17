"""Export the site's public content files into a new folder organized by page."""
import argparse
import hashlib
import shutil
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
PROJECTS = ROOT / 'content/projects'


def assets():
    pages = {md.relative_to(PROJECTS).with_suffix(''): unquote(md.read_text(encoding='utf-8'))
             for md in PROJECTS.rglob('*.md')}
    for source in sorted(PUBLIC.rglob('*')):
        if not source.is_file() or source.is_symlink() or source.name.startswith('.'):
            continue
        path = source.relative_to(PUBLIC)
        if path.parts[0] == 'papers':
            destination = Path('publications', *path.parts[1:])
        elif path.parts[:2] == ('archive', 'certificates'):
            destination = Path('cv', *path.parts[1:])
        elif path.parts[0] == 'archive':
            owners = [page for page, text in pages.items() if '/' + path.as_posix() in text]
            if len(owners) != 1:
                raise ValueError(f'Expected one project page for {path}, found {owners}')
            # Replace legacy learnNN and modelNN folders with the Markdown page path.
            relative = path.parts[2:] or (source.name,)
            destination = Path('projects', owners[0], *relative)
        elif path.as_posix() == 'images/portrait.png':
            destination = Path('home', source.name)
        elif path.as_posix() == 'Ruotao-Yu-CV.pdf':
            destination = Path('cv', source.name)
        else:
            continue  # Site icons and generated analytics stay with the application.
        yield source, destination


def digest(path):
    result = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            result.update(chunk)
    return result.digest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path, help='New folder outside the site repository')
    target = parser.parse_args().destination.expanduser().resolve()
    if target == ROOT or ROOT in target.parents:
        parser.error('Choose a folder outside the site repository.')
    if target.exists():
        parser.error('Choose a new destination so existing files are preserved.')
    entries = list(assets())
    if len({str(dst).casefold() for _, dst in entries}) != len(entries):
        parser.error('Two source files map to the same destination.')
    target.mkdir(parents=True, exist_ok=False)
    for source, relative in entries:
        output = target / relative
        output.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, output)
        if digest(source) != digest(output):
            raise IOError(f'Copy verification failed for {relative}')
    print(f'Verified {len(entries)} files in {target}')


if __name__ == '__main__':
    main()
