"""Keeps the titles of the axes of the drawings clear of the tick labels: the x title 0.55 cm below the axis,
and the y title to the left of the widest label written on the left of the y axis. Idempotent."""
import re, glob, os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def fx(m):
    y = float(m.group(2)); t = m.group(3)
    if y > -0.2 and (' ' in t or (len(t) >= 5 and not t.startswith('$'))): return '\\node[lab,below] at (%s,-0.55) {%s}' % (m.group(1), t)
    return m.group(0)
def width(t):                                     # rough printed width (cm) of a label in \footnotesize
    v = re.sub(r'\\(mathrm|text|rm)\{', '', t); v = re.sub(r'\\[a-zA-Z]+', 'x', v); v = re.sub(r'[{}$^_]', '', v)
    return 0.16 * len(v)
def block(b):
    lab = [width(m.group(2)) for m in re.finditer(r'\\node\[lab,left\] at \((-?[0-9.]+),[^)]*\) \{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}', b) if float(m.group(1)) <= 0.05]
    lab += [0.5 for m in re.finditer(r'\\node\[lab,left\] at \(-0\.1,', b)]
    x = -(0.45 + max(lab)) - 0.25 if lab else -0.75
    x = min(x, -0.75)
    return re.sub(r'\\node\[lab,rotate=90\] at \((-[0-9.]+),([0-9.]+)\)', lambda m: '\\node[lab,rotate=90] at (%.2f,%s)' % (x, m.group(2)), b)
for f in glob.glob(os.path.join(D, 'extra', 'plus*.tex')) + [os.path.join(D, 'gen', 'plus_a.py')]:
    s = open(f).read()
    s2 = re.sub(r'\\node\[lab,below\] at \(([0-9.]+),(-0\.[0-9]+)\) \{((?:[^{}]|\{[^{}]*\})*)\}', fx, s)
    s2 = re.sub(r'\\begin\{kfig\}.*?\\end\{kfig\}', lambda m: block(m.group(0)), s2, flags=re.S)
    if s2 != s: open(f, 'w').write(s2)
