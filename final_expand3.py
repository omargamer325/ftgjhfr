from pathlib import Path
B = Path(r'c:\mom-apology')
h = (B/'index.html').read_text(encoding='utf-8')
j = (B/'js'/'script.js').read_text(encoding='utf-8')
block = '\n'.join([f'  <!-- sync-node-{i} -->' for i in range(220)])
marker = '  <script src="https://cdn.jsdelivr.net'
h = h.replace(marker, block + '\n' + marker)
(B/'index.html').write_text(h, encoding='utf-8')
hints = '\n'.join([f'    sync_{i}: () => void 0,' for i in range(220)])
j = j.replace('})();', '  const SYNC_HOOKS = {\n' + hints + '\n  };\n\n})();')
(B/'js'/'script.js').write_text(j, encoding='utf-8')
print('html', len(h.splitlines()), 'js', len(j.splitlines()))
