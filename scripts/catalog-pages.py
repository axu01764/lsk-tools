"""Render selected catalogue pages for visual review. Requires PyMuPDF."""
from argparse import ArgumentParser
from pathlib import Path
import fitz

parser = ArgumentParser(description=__doc__)
parser.add_argument('pdf', type=Path)
parser.add_argument('first', type=int, help='first PDF page, counting cover as page 1')
parser.add_argument('last', type=int, help='last PDF page, inclusive')
parser.add_argument('--out', type=Path, default=Path('reports/catalogue'))
args = parser.parse_args()
with fitz.open(args.pdf) as pdf:
    if not 1 <= args.first <= args.last <= len(pdf):
        parser.error(f'Choose a range between 1 and {len(pdf)}')
    args.out.mkdir(parents=True, exist_ok=True)
    for number in range(args.first, args.last + 1):
        page = pdf[number - 1]
        target = args.out / f'page-{number:03}.png'
        scale = 1540 / page.rect.width
        page.get_pixmap(matrix=fitz.Matrix(scale, scale)).save(target)
        print(target)
