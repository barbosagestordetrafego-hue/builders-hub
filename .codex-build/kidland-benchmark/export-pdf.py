from pathlib import Path

from PIL import Image
from reportlab.pdfgen import canvas


ROOT = Path('/Users/vitorbarbosa/Documents/builders-hub-main')
RENDERED = ROOT / '.codex-build/kidland-benchmark/rendered-revised-v2'
OUTPUT = ROOT / 'outputs/kidland-benchmark/kidland-benchmark-revised.pdf'

slides = [RENDERED / f'slide-{index}.png' for index in range(1, 7)]
missing = [str(path) for path in slides if not path.exists()]
if missing:
    raise FileNotFoundError(f'Missing rendered slides: {missing}')

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
page_width, page_height = 1280, 720
pdf = canvas.Canvas(str(OUTPUT), pagesize=(page_width, page_height))
for slide in slides:
    with Image.open(slide) as image:
        image = image.convert('RGB')
        pdf.drawInlineImage(image, 0, 0, width=page_width, height=page_height)
    pdf.showPage()
pdf.save()
print(OUTPUT)
