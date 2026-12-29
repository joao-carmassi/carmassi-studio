"""Rasterise the drawn blog covers (src/assets/blog/*.svg) to 1200x630 PNG OG images in public/og/blog/.
Dark theme colours (social cards). Run after adding a cover: python scripts/og-covers.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
out = root / 'public/og/blog'
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={'width': 1200, 'height': 630})
    for svg in sorted((root / 'src/assets/blog').glob('*.svg')):
        page.set_content(
            '<style>html,body{margin:0;background:#0a0c09;color:#f1f5ea;--primary:#8cb31d;--pop:#a48dff}'
            'svg{display:block;width:1200px;height:630px}</style>' + svg.read_text(encoding='utf-8'))
        page.screenshot(path=str(out / f'{svg.stem}.png'))
        print(out / f'{svg.stem}.png')
