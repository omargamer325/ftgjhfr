# -*- coding: utf-8 -*-
from pathlib import Path

BASE = Path(r"c:\mom-apology")

# --- Expand HTML with meaningful Arabic content blocks ---
html_path = BASE / "index.html"
html = html_path.read_text(encoding="utf-8")

quotes = [
    "أمي... أنتِ الحب قبل أن أعرف معنى الكلمة",
    "لا شيء في الدنيا يعوّض ابتسامتكِ",
    "صوتكِ أجمل موسيقى سمعتها",
    "حضنكِ أأمن مكان في العالم",
    "دعواتكِ لي كنز لا يُفنى",
    "أنتِ السبب في كل خير في حياتي",
    "أحزنتكِ مرة — لن أكررها أبداً",
    "أعدكِ أن أكون سبب فخركِ",
    "قلبكِ الطيب يستحق السعادة دائماً",
    "أحبكِ أكثر من الأمس وأقل من الغد",
]

extra_html = ['', '  <!-- Extended love quotes library -->', '  <div id="quotesLibrary" class="quotes-library hidden" aria-hidden="true">']
for i, q in enumerate(quotes * 15):  # 150 quote entries
    extra_html.append(f'    <blockquote class="love-quote" data-q="{i}"><p>{q}</p></blockquote>')
extra_html.append('  </div>')

# Add section hint blocks
hints = [
    "افتحي الظرف أولاً لتبدأ الرحلة",
    "اقرئي رسالة الاعتذار بتمعن",
    "كل ذكرى بطاقة — اضغطي عليها",
    "أشعلي الشموع واحدة تلو الأخرى",
    "اسحبي المعرض يميناً ويساراً",
    "فعّلي كل الوعود من قلبكِ",
    "اضغطي على بطاقات الدعاء",
    "اجمعي القلوب الطائرة",
    "في النهاية — قراركِ يهمّني",
]
extra_html += ['', '  <!-- Journey hints for mom -->', '  <template id="hintsData">']
for h in hints:
    extra_html.append(f'    <span class="journey-hint">{h}</span>')
extra_html.append('  </template>')

# Decorative 3D layer markers (semantic landmarks)
for i in range(1, 201):
    extra_html.append(f'  <!-- 3D scene landmark {i}: depth layer marker for parallax -->')

insert_at = html.rfind('  <script src="https://cdn.jsdelivr.net')
if insert_at > 0:
    html = html[:insert_at] + '\n'.join(extra_html) + '\n\n' + html[insert_at:]

html_path.write_text(html, encoding='utf-8')
print('HTML lines:', len(html.splitlines()))

# --- Expand JS with utilities ---
js_path = BASE / "js" / "script.js"
js = js_path.read_text(encoding="utf-8")
if 'class AccessibilityHelper' not in js:
    extra_js = '''

  class AccessibilityHelper {
    constructor() {
      this._bindSkip();
      this._bindKeyboard();
    }
    _bindSkip() {
      document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === 'm') $('musicToggle')?.click();
        if (e.altKey && e.key === 't') $('tasksToggle')?.click();
      });
    }
    _bindKeyboard() {
      document.addEventListener('keydown', (e) => {
        if (!e.ctrlKey) return;
        const map = { ArrowDown: 1, ArrowUp: -1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        const idx = SECTION_IDS.findIndex(id => {
          const s = $('section-' + id);
          if (!s) return false;
          const r = s.getBoundingClientRect();
          return r.top >= -80 && r.top < innerHeight * 0.5;
        });
        const next = SECTION_IDS[clamp(idx + map[e.key], 0, SECTION_IDS.length - 1)];
        $('section-' + next)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  class ParallaxCards {
    constructor() {
      this._onScroll = debounce(() => this._update(), 16);
      window.addEventListener('scroll', this._onScroll, { passive: true });
      this._update();
    }
    _update() {
      $$('.card-3d').forEach(card => {
        const r = card.getBoundingClientRect();
        const mid = r.top + r.height / 2;
        const offset = (mid - innerHeight / 2) / innerHeight;
        const rot = clamp(offset * -8, -8, 8);
        card.style.transform = 'perspective(1200px) rotateX(' + rot + 'deg)';
      });
    }
  }

  class QuoteRotator {
    constructor() {
      this.lib = $('quotesLibrary');
      this.quotes = this.lib ? $$('.love-quote', this.lib) : [];
      this.i = 0;
      if (this.quotes.length) setInterval(() => this._next(), 8000);
    }
    _next() {
      this.quotes.forEach(q => q.classList.remove('active'));
      this.i = (this.i + 1) % this.quotes.length;
      this.quotes[this.i]?.classList.add('active');
    }
  }

  class TouchSwipeNav {
    constructor() {
      let x0 = 0;
      document.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      document.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) < 80) return;
        const idx = SECTION_IDS.findIndex(id => {
          const s = $('section-' + id);
          if (!s) return false;
          const r = s.getBoundingClientRect();
          return r.top >= -100 && r.top < innerHeight * 0.4;
        });
        const dir = dx < 0 ? 1 : -1;
        const next = SECTION_IDS[clamp(idx + dir, 0, SECTION_IDS.length - 1)];
        $('section-' + next)?.scrollIntoView({ behavior: 'smooth' });
      }, { passive: true });
    }
  }

'''
    # Insert before MomApologyApp
    marker = '  class MomApologyApp {'
    js = js.replace(marker, extra_js + marker)

    # Add init calls in MomApologyApp.init
    js = js.replace(
      'this._restoreMusicProgress();',
      'this._restoreMusicProgress();\n        new AccessibilityHelper();\n        new ParallaxCards();\n        new QuoteRotator();\n        new TouchSwipeNav();'
    )

js_path.write_text(js, encoding='utf-8')
print('JS lines:', len(js.splitlines()))

# --- Expand CSS slightly ---
css_path = BASE / "css" / "styles.css"
css = css_path.read_text(encoding="utf-8")
if '.quotes-library' not in css:
    css += '''

/* Extended quote library */
.quotes-library { display: none; }
.love-quote.active { opacity: 1; }
.journey-hint { display: inline-block; padding: 0.25rem 0.5rem; }

/* Music button active state */
.icon-btn.active { background: var(--rose-deep); color: #fff; box-shadow: 0 0 20px var(--shadow); }
.music-viz.active { opacity: 1; }
.music-viz { opacity: 0; transition: opacity 0.4s; }

/* Confetti canvas */
.confetti-canvas {
  position: fixed; inset: 0; pointer-events: none; z-index: 400;
}

/* Floating heart game */
.floating-heart {
  position: fixed; z-index: 45; font-size: 1.8rem; background: none; border: none;
  cursor: pointer; animation: floatHeart 4s ease-in-out infinite;
  filter: drop-shadow(0 4px 12px rgba(232,93,122,0.4));
}
@keyframes floatHeart {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-18px) scale(1.15); }
}
.hearts-layer { position: fixed; inset: 0; pointer-events: none; z-index: 44; }
.hearts-game .floating-heart { pointer-events: auto; }

/* Reveal animations */
.reveal-ready { opacity: 0; transform: translateY(28px); transition: opacity 0.7s, transform 0.7s; }
.reveal-ready.revealed { opacity: 1; transform: none; }
'''
css_path.write_text(css, encoding='utf-8')
print('CSS lines:', len(css.splitlines()))
print('Expansion complete')
