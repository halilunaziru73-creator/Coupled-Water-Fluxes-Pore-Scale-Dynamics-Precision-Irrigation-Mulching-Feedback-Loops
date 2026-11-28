"""Small corrections of label positions in the drawings of extra/plus00 and plus17 (idempotent)."""
import os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIX = {'plus00': [(r"\node[lab,rotate=52] at (0.55,1.05) {stage 1};", r"\node[lab,right] at (0.8,0.65) {stage 1};")],
       'plus17': [(r"\node[lab] at (2.45,2.0) {denitrification};", r"\node[lab] at (2.0,0.75) {denitrification};"),
                  (r"\node[lab] at (2.35,1.25) {sorbed, $t_2$};", r"\node[lab] at (1.85,1.75) {sorbed, $t_2$};")]}
import re
for f, pairs in FIX.items():
    p = os.path.join(D, 'extra', f + '.tex'); s = open(p).read()
    for a, b in pairs: s = s.replace(a, b)
    if f == 'plus00':   # the y title of the right panel of the two stages of evaporation stays in its own panel
        s = re.sub(r'\\node\[lab,rotate=90\] at \(-[0-9.]+,1\.8\) \{cumulative evaporation\}', r'\\node[lab,rotate=90] at (-0.4,1.8) {cumulative evaporation}', s)
    open(p, 'w').write(s)
