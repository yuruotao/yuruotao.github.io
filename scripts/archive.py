"""Build the read-only snapshot of the old site, without adding its media to Git."""
from pathlib import Path
import os
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
REV = '3d27b3eb5fed8133c84e43d3e3538b1b29c21bb8'
NAME = 'old-yuruotao.github.io'
URL = f'https://github.com/yuruotao/{NAME}.git'
OUT = ROOT / 'dist' / NAME
PREFIX = os.environ.get('SITE_BASE', '/').rstrip('/') + '/' + NAME + '/'


def git(path, *args):
    return subprocess.check_output(['git', '-C', str(path), *args])


def legacy_link(match):
    key, quotation, original = match.groups()
    url = original.strip().replace('\\', '/')
    if url.startswith(('www.1001fonts.com', 'www.hippopx.com')):
        url = 'https://' + url
    if url.startswith(('/action/', '/doi/', '/cms/', '/content/', '/toc/', '/pb-assets/',
                       '/specs/', '/journal/', '/custom-publishing', '/careers', '/news/', '/do/')):
        url = 'https://www.science.org' + url
    if url.startswith(('/html_files/', '/content_files/')):
        url = PREFIX + url[1:]
    aliases = {
        '/papers': PREFIX + 'papers.html', 'About': PREFIX + 'ABOUT.html',
        'yuruotao.com': PREFIX, '/c': 'https://www.science.org/',
        PREFIX + 'html_files/projects/': PREFIX + 'projects.html',
        PREFIX + 'html_files/projects/science_projects/gut/gut1.html':
            PREFIX + 'html_files/projects/science_projects/gut_microbiome/gut1.html',
        PREFIX + 'resources/videos/bg_grad.gif': PREFIX + 'resources/videos/beautiful_video.mp4',
        PREFIX + 'resources/images/starry_night.jpg': PREFIX + 'resources/images/starry_night_4_3.jpg',
        'CI5 - Home (iarc.fr)': 'https://ci5.iarc.who.int/',
        'jquery-3.5.1.js': 'https://code.jquery.com/jquery-3.5.1.min.js',
    }
    url = aliases.get(url, url)
    if url.startswith(PREFIX):
        url = url.replace('/gut2/gut1_cover.png', '/gut2/figure1.svg')
        url = url.replace('/docking/docking1/microbiome-note-print.pdf', '/gut_microbiome/gut1/microbiome-note-print.pdf')
        if url.endswith(('/2022_english_contest', '/2023_english_contest')):
            url += '.pdf'
        if url.endswith('/gut_microbiome/gut2'):
            url += '/figure1.svg'
    return key + quotation + url + quotation


def empty_project():
    # The original repository contains three zero-byte project pages.
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Archived project — Ruotao Yu</title>
<style>
:root {{ color-scheme: light dark }}
body {{ max-width: 36rem; margin: 15vh auto; padding: 1.5rem; font: 1.1rem/1.65 system-ui, sans-serif }}
a {{ color: #ad2330; text-underline-offset: .2em }}
@media (prefers-color-scheme: dark) {{ a {{ color: #ff989e }} }}
</style></head><body><main>
<h1>Archived project</h1>
<p>This page was empty in the original website. You can still browse the other projects.</p>
<p><a href="{PREFIX}projects.html">Archived projects</a> ·
<a href="{PREFIX.removesuffix(NAME + '/')}projects/">Current projects</a></p>
</main></body></html>"""


def build(source):
    if git(source, 'rev-parse', 'HEAD').decode().strip() != REV:
        raise ValueError('Unexpected archive revision')
    if git(source, 'status', '--porcelain', '--untracked-files=no').strip():
        raise ValueError('Archive working copy has uncommitted changes')
    total = 0
    for name in git(source, 'ls-files', '-z').decode().split('\0'):
        if not name or name in ('CNAME', 'robots.txt') or name.startswith('.') or name.endswith('.md'):
            continue
        src = source / name
        if not src.is_file() or src.is_symlink():
            raise ValueError(name)
        dst = OUT / name
        dst.parent.mkdir(exist_ok=True, parents=True)
        if src.suffix.lower() in ('.html', '.css', '.js', '.webmanifest'):
            text = src.read_text(encoding='utf-8', errors='replace')
            if src.suffix == '.html' and not text.strip():
                text = empty_project()
            # Root-relative references in the original site must stay inside the archive.
            text = re.sub(r'''(?i)(?P<quote>["']|url\()(?:https?://(?:www\.)?yuruotao(?:\.com|\.github\.io))?/(?!(?:/|old-yuruotao\.github\.io/))(?=(?:resources|products|wro|html_files|content_files|update)/|[a-z_]+\.html|["'])''',
                          lambda m: m['quote'] + PREFIX, text)
            if src.suffix == '.html':
                text = re.sub(r'''(?i)(\b(?:href|src)\s*=\s*)(["'])([^"']*)\2''', legacy_link, text)
                # The old template used the site root as a placeholder image URL.
                text = re.sub(r'''(?i)<img\b[^>]*\s(?:data-)?src\s*=\s*["'](?:''' +
                              re.escape(PREFIX) + r'''|/article png file)["'][^>]*>''', '', text)
                text = re.sub(r'(?i)<head(\s[^>]*)?>', lambda m: m[0] + '<meta name="robots" content="noindex">', text, count=1)
            dst.write_text(text, encoding='utf-8')
        else:
            shutil.copyfile(src, dst)
        total += 1
    if not (OUT / 'index.html').is_file():
        raise ValueError('Archive has no homepage')
    print(f'Archived {total} files from {NAME} at {REV[:8]}')


if __name__ == '__main__':
    if os.environ.get('ARCHIVE_SOURCE'):
        build(Path(os.environ['ARCHIVE_SOURCE']))
    else:
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            git(folder, 'init', '-q')
            git(folder, 'fetch', '--quiet', '--depth=1', URL, REV)
            git(folder, 'checkout', '-q', '--detach', 'FETCH_HEAD')
            build(folder)
