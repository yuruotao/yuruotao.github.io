"""Render the English CV from the site's Markdown for GitHub Pages."""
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
red = HexColor('#aa2029')
ink = HexColor('#262022')
doc = SimpleDocTemplate(str(ROOT / 'public/Ruotao-Yu-CV.pdf'), pagesize=A4,
                        topMargin=90, bottomMargin=54, leftMargin=46, rightMargin=46,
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


heading = style('Times-Bold', 20, 26, 22, red, keepWithNext=True, spaceAfter=4)
date = style('Helvetica-Bold', 10.5, 16, 15, red, keepWithNext=True)
degree = style('Helvetica-Bold', 12.5, 17, 7, keepWithNext=True)
body = style('Helvetica', 11, 16, 5)
bullet = style('Helvetica', 11, 16, 6, leftIndent=13, bulletColor=red)

story = []
for line in content.splitlines():
    if not line.strip():
        continue
    kind = degree if line.startswith('**') and line.endswith('**') else body
    for prefix, fmt in [('## ', heading), ('### ', date), ('- ', bullet)]:
        if line.startswith(prefix):
            line, kind = line[len(prefix):], fmt
            break
    text = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', escape(line))
    story.append(Paragraph(text, kind, bulletText='•' if kind is bullet else None))
doc.build(story, onFirstPage=frame, onLaterPages=frame)
