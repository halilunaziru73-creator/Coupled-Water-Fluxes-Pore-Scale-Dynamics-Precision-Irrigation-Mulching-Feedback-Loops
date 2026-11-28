#!/bin/sh
# Regenerates the expansion of the textbook and its layout, in this order, then builds the PDF.
set -e; cd "$(dirname "$0")/.."
python3 gen/plus_more.py      # exercises, essays, SWAFL exercises, objective questions  -> extra/moreNNx, moreNNs
python3 gen/plus_hooks2.py    # the order of the end of every chapter
python3 gen/plus_a.py         # further analysis and drawings of chapters 2 to 15         -> extra/plus01..14
python3 gen/axisfix.py        # axis titles clear of the tick labels
python3 gen/drawfix.py        # label positions of a few drawings
python3 gen/khsol.py          # the new worked examples written in full
python3 gen/khstyle.py        # every working on its own centred line, units and Ans. on the line of the result
python3 gen/khdetail.py       # formula first (numbered (i), (ii) ...), then the substitution
for i in 1 2 3; do pdflatex -interaction=nonstopmode main.tex > /dev/null; done
cp main.pdf ../Pore-Scale_Dynamics_Textbook.pdf
