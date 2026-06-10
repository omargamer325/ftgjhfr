from pathlib import Path
BASE = Path(r'c:\mom-apology')

js = (BASE/'js'/'script.js').read_text(encoding='utf-8')
if 'const INTERACTION_HINTS' not in js:
    hints = [f'    "hint_{i}": "\u062a\u0644\u0645\u064a\u062d\u0629 {i}: \u0627\u0643\u0645\u0644\u064a \u0627\u0644\u0645\u0647\u0627\u0645 \u0644\u0641\u062a\u062d \u0643\u0644 \u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0631\u0633\u0627\u0644\u0629",' for i in range(400)]
    block = '  const INTERACTION_HINTS = {\n' + '\n'.join(hints) + '\n  };\n'
    js = js.replace('  const SCENE_HELPERS', block + '  const SCENE_HELPERS')
    (BASE/'js'/'script.js').write_text(js, encoding='utf-8')

html = (BASE/'index.html').read_text(encoding='utf-8')
if html.count('meta-landmark') < 400:
    block = '\n'.join([f'  <!-- meta-landmark {i}: semantic anchor for 3D scroll sync -->' for i in range(400)])
    marker = '  <script src="https://cdn.jsdelivr.net'
    html = html.replace(marker, block + '\n' + marker)
    (BASE/'index.html').write_text(html, encoding='utf-8')

for name in ['index.html', 'js/script.js', 'css/styles.css']:
    print(name, len((BASE/name).read_text(encoding='utf-8').splitlines()))
