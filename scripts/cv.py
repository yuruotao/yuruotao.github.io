"""Prepare the CV download from Drive or generate it from the English web CV."""
from pathlib import Path
from html import escape
import re

import yaml
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[1]


def read(name):
    _, header, body = (ROOT / 'content' / f'{name}.md').read_text(encoding='utf-8').split('---', 2)
    return yaml.safe_load(header), body.partition('<!-- zh -->')[0].partition('<!-- details -->')[0].strip()


name = read('index')[0]['title']
meta, content = read('cv')
if meta.get('pdfSource') == 'drive':
    # Keep the public download independent of edits to the bilingual web CV.
    from drive import FILES, fetch
    fetch((meta['pdf'], FILES[meta['pdf']]), preserve_cv=False)
    raise SystemExit(0)

red = HexColor('#aa2029')
ink = HexColor('#262022')
doc = SimpleDocTemplate(str(ROOT / 'public/Ruotao-Yu-CV.pdf'), pagesize=A4,
                        topMargin=82, bottomMargin=49, leftMargin=46, rightMargin=46,
                        title=f'{name} — {meta["title"]}', author=name)


def frame(canvas, doc):
    width, height = A4
    canvas.setFillColor(red)
    canvas.rect(0, height - 6, width, 6, stroke=0, fill=1)
    canvas.setFont('Times-Bold', 30)
    canvas.drawString(52, height - 63, name)
    canvas.setFillColor(ink)
    canvas.setFont('Helvetica', 10)
    canvas.drawRightString(width - 52, height - 61, meta['title'].upper())
    canvas.setStrokeColor(HexColor('#d9ceca'))
    canvas.line(52, height - 80, width - 52, height - 80)
    canvas.line(52, 48, width - 52, 48)
    canvas.setFont('Helvetica', 9)
    canvas.drawString(52, 31, f'{name}   /   {meta["title"]}')
    canvas.drawRightString(width - 52, 31, str(doc.page))


def style(font, size, leading, before, color=ink, **options):
    return ParagraphStyle(font, fontName=font, fontSize=size, leading=leading,
                          spaceBefore=before, textColor=color, **options)


heading = style('Times-Bold', 17, 20, 10, red, keepWithNext=True, spaceAfter=1)
date = style('Helvetica-Bold', 10.5, 14, 7, ink, keepWithNext=True)
degree = style('Helvetica-Bold', 11, 14, 3, keepWithNext=True)
body = style('Helvetica', 10.25, 13.25, 3)
bullet = style('Helvetica', 10.25, 13.25, 3, leftIndent=13, bulletColor=red)

def inline(line):
    def link(match):
        title, target = match.groups()
        if target.startswith('/'):
            target = 'https://yuruotao.com' + target
        return f'<link href="{target}" color="#aa2029"><u>{title}</u></link>'

    text = re.sub(r'\[([^\]]+)\]\((https://[^\s)]+|/(?!/)[^\s)]*)\)', link, escape(line))
    text = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', text)
    return re.sub(r'\*([^*]+)\*', r'<i>\1</i>', text)


story = []
for line in content.splitlines():
    if not line.strip():
        continue
    kind = degree if line.startswith('**') and line.endswith('**') else body
    for prefix, fmt in [('## ', heading), ('### ', date), ('- ', bullet)]:
        if line.startswith(prefix):
            line, kind = line[len(prefix):], fmt
            break
    text = inline(line)
    story.append(Paragraph(text, kind, bulletText='•' if kind is bullet else None))
doc.build(story, onFirstPage=frame, onLaterPages=frame)
