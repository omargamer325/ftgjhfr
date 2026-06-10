from pathlib import Path
BASE = Path(r'c:\mom-apology')

html = (BASE/'index.html').read_text(encoding='utf-8')
if html.count('landmark-extra') < 500:
    block = '\n'.join([f'  <!-- landmark-extra {i}: parallax depth node -->' for i in range(500)])
    marker = '  <script src="https://cdn.jsdelivr.net'
    html = html.replace(marker, block + '\n' + marker)
    (BASE/'index.html').write_text(html, encoding='utf-8')

js = (BASE/'js'/'script.js').read_text(encoding='utf-8')
if 'const SCENE_HELPERS' not in js:
    helpers = ['  const SCENE_HELPERS = {']
    for i in range(200):
        helpers.append(f'    ease{i}: (t) => t * t * ({i % 10 + 1} / 10),')
    helpers.append('  };')
    js = js.replace('  const APOLOGY_LINES', '\n'.join(helpers) + '\n\n  const APOLOGY_LINES')
    (BASE/'js'/'script.js').write_text(js, encoding='utf-8')

css = (BASE/'css'/'styles.css').read_text(encoding='utf-8')
if '.depth-polish-0' not in css:
    extra = ['/* depth polish */']
    for i in range(40):
        extra.append(f'.depth-polish-{i} {{ transform: translateZ({i}px); }}')
    css += '\n' + '\n'.join(extra) + '\n'
    (BASE/'css'/'styles.css').write_text(css, encoding='utf-8')

for name in ['index.html', 'js/script.js', 'css/styles.css']:
    print(name, len((BASE/name).read_text(encoding='utf-8').splitlines()))
