# -*- coding: utf-8 -*-
import os
OUT = r"c:\mom-apology\css\styles.css"
lines = []
def L(s=""):
    lines.append(s)

KF = {}
def kf(n, b):
    KF[n] = b

# core animations
_anim = [
("twinkle","0%,100%{opacity:.15;transform:scale(1)}50%{opacity:1;transform:scale(1.4)}"),
("float","0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}"),
("floatSlow","0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}"),
("floatAlt","0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-8px,-22px,0)}"),
("pulse","0%,100%{transform:scale(1)}50%{transform:scale(1.07)}"),
("pulseSoft","0%,100%{opacity:.65}50%{opacity:1}"),
("glow","0%,100%{box-shadow:0 0 18px rgba(232,160,180,.3)}50%{box-shadow:0 0 42px rgba(201,149,106,.55)}"),
("glowGold","0%,100%{filter:drop-shadow(0 0 4px rgba(201,149,106,.35))}50%{filter:drop-shadow(0 0 16px rgba(201,149,106,.8))}"),
("shake","0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}"),
("shakeSoft","0%,100%{transform:rotate(0)}50%{transform:rotate(2deg)}"),
("fadeIn","from{opacity:0}to{opacity:1}"),
("fadeOut","from{opacity:1}to{opacity:0}"),
("fadeInUp","from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}"),
("fadeInDown","from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:translateY(0)}"),
("fadeInLeft","from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:translateX(0)}"),
("fadeInRight","from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:translateX(0)}"),
("slideInUp","from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}"),
("slideInDown","from{transform:translateY(-100%);opacity:0}to{transform:translateY(0);opacity:1}"),
("slideInRight","from{transform:translateX(-100%)}to{transform:translateX(0)}"),
("slideInLeft","from{transform:translateX(100%)}to{transform:translateX(0)}"),
("rotate3d","0%{transform:perspective(900px) rotateY(0)}100%{transform:perspective(900px) rotateY(360deg)}"),
("rotate3dX","0%{transform:perspective(900px) rotateX(0)}100%{transform:perspective(900px) rotateX(360deg)}"),
("heartbeat","0%,100%{transform:scale(1)}15%{transform:scale(1.2)}30%{transform:scale(1)}45%{transform:scale(1.12)}"),
("heartbeatSlow","0%,100%{transform:scale(1)}50%{transform:scale(1.09)}"),
("petalFall","0%{transform:translateY(-8vh) rotate(0);opacity:0}10%{opacity:.4}90%{opacity:.4}100%{transform:translateY(108vh) rotate(720deg);opacity:0}"),
("petalDrift","0%{transform:translate(0,-6vh) rotate(0)}100%{transform:translate(35px,106vh) rotate(480deg)}"),
("blink","0%,100%{opacity:.45}50%{opacity:1}"),
("blinkFast","0%,100%{opacity:.25}50%{opacity:1}"),
("gentleBob","0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}"),
("envelopeOpen","0%{transform:rotateX(0deg)}100%{transform:rotateX(-165deg)}"),
("letterRise","0%{transform:translateY(0)}100%{transform:translateY(-95px)}"),
("loadingBar","0%{transform:scaleX(0)}100%{transform:scaleX(1)}"),
("loadingPulse","0%,100%{opacity:.55}50%{opacity:1}"),
("spin","to{transform:rotate(360deg)}"),
("spinReverse","to{transform:rotate(-360deg)}"),
("wobble","0%,100%{transform:rotate(0)}33%{transform:rotate(-4deg)}66%{transform:rotate(4deg)}"),
("bounce","0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}"),
("bounceIn","0%{transform:scale(.3);opacity:0}60%{transform:scale(1.05);opacity:1}100%{transform:scale(1)}"),
("scaleIn","from{transform:scale(.88);opacity:0}to{transform:scale(1);opacity:1}"),
("scaleOut","from{opacity:1}to{opacity:0;transform:scale(.92)}"),
("flipInY","from{transform:perspective(700px) rotateY(-88deg);opacity:0}to{transform:perspective(700px) rotateY(0);opacity:1}"),
("flipInX","from{transform:perspective(700px) rotateX(-88deg);opacity:0}to{transform:perspective(700px) rotateX(0);opacity:1}"),
("cardTilt","0%,100%{transform:perspective(900px) rotateY(-2deg)}50%{transform:perspective(900px) rotateY(2deg)}"),
("shimmer","0%{background-position:-220% 0}100%{background-position:220% 0}"),
("gradientShift","0%{background-position:0 50%}50%{background-position:100% 50%}100%{background-position:0 50%}"),
("vizBar","0%,100%{transform:scaleY(.2)}50%{transform:scaleY(1)}"),
("vizBarAlt","0%,100%{height:18%}50%{height:92%}"),
("heartFloat","0%{transform:translateY(0);opacity:0}12%{opacity:.9}88%{opacity:.9}100%{transform:translateY(-115vh);opacity:0}"),
("heartFloatSlow","0%{opacity:0;transform:translateY(8vh)}15%{opacity:.75}100%{transform:translateY(-105vh);opacity:0}"),
("starPulse","0%,100%{opacity:.25;transform:scale(1)}50%{opacity:1;transform:scale(1.7)}"),
("modalIn","from{opacity:0;transform:perspective(1000px) rotateX(14deg) translateY(36px)}to{opacity:1;transform:none}"),
("modalOut","from{opacity:1}to{opacity:0;transform:scale(.95)}"),
("toastIn","from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}"),
("toastOut","from{opacity:1}to{opacity:0;transform:translateY(-10px)}"),
("dotPulse","0%,100%{box-shadow:0 0 0 0 rgba(232,160,180,.45)}70%{box-shadow:0 0 0 10px rgba(232,160,180,0)}"),
("progressGlow","0%,100%{filter:brightness(1)}50%{filter:brightness(1.2)}"),
("candleFlicker","0%,100%{opacity:1;transform:scale(1)}50%{opacity:.88;transform:scale(.98)}"),
("flameDance","0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.1) skewX(2deg)}"),
("carouselSpin","0%{transform:perspective(1100px) rotateY(0)}100%{transform:perspective(1100px) rotateY(360deg)}"),
("carouselItem","0%,100%{transform:translateZ(0)}50%{transform:translateZ(48px)}"),
("ripple","0%{transform:scale(0);opacity:.55}100%{transform:scale(2.4);opacity:0}"),
("underlineGrow","from{transform:scaleX(0)}to{transform:scaleX(1)}"),
("borderGlow","0%,100%{border-color:rgba(232,160,180,.3)}50%{border-color:rgba(201,149,106,.7)}"),
("textGlow","0%,100%{text-shadow:0 0 6px rgba(232,160,180,.25)}50%{text-shadow:0 0 20px rgba(201,149,106,.55)}"),
("slideReveal","from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}"),
("kenBurns","0%{transform:scale(1)}100%{transform:scale(1.07)}"),
("parallaxFloat","0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-28px,16px)}"),
("swing","0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}"),
("jelly","0%,100%{transform:scale(1,1)}33%{transform:scale(.96,1.04)}66%{transform:scale(1.04,.96)}"),
("rubberBand","0%,100%{transform:scaleX(1)}30%{transform:scaleX(1.2) scaleY(.8)}50%{transform:scaleX(.9) scaleY(1.1)}"),
("tada","0%{transform:scale(1)}10%,20%{transform:scale(.92) rotate(-2deg)}30%,50%,70%{transform:scale(1.06) rotate(2deg)}100%{transform:scale(1)}"),
("zoomIn","from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}"),
("zoomOut","from{opacity:1}to{opacity:0;transform:scale(.5)}"),
("flip","from{transform:perspective(400px) rotateY(90deg);opacity:0}to{transform:perspective(400px) rotateY(0);opacity:1}"),
("swing3d","0%,100%{transform:perspective(600px) rotateX(0) rotateY(0)}50%{transform:perspective(600px) rotateX(6deg) rotateY(-6deg)}"),
("orbit","0%{transform:rotate(0) translateX(22px) rotate(0)}100%{transform:rotate(360deg) translateX(22px) rotate(-360deg)}"),
("breath","0%,100%{transform:scale(1)}50%{transform:scale(1.05)}"),
("grain","0%,100%{transform:translate(0,0)}50%{transform:translate(-1%,1%)}}"),
("lightSpeedIn","from{opacity:0;transform:translateX(80%) skewX(-24deg)}to{opacity:1;transform:none}"),
("rollIn","from{opacity:0;transform:translateX(-80%) rotate(-100deg)}to{opacity:1;transform:none}"),
("rollOut","from{opacity:1}to{opacity:0;transform:translateX(80%) rotate(100deg)}"),
("hinge","0%{transform:rotate(0)}20%,60%{transform:rotate(70deg)}100%{transform:translateY(400px);opacity:0}"),
]
for n,b in _anim:
    kf(n,b)
for i in range(1,21):
    kf(f"floatVar{i}", f"0%,100%{{transform:translateY(0)}}50%{{transform:translateY({-6-i}px)}}")
    kf(f"pulseVar{i}", f"0%,100%{{opacity:{.55+i/50:.2f}}}50%{{opacity:1}}")

L("/* mom-apology — Arabic RTL 3D theme */")
L(":root {")
L("  --rose: #e8a0b4;")
L("  --rose-deep: #b85c75;")
L("  --rose-light: #f5d0dc;")
L("  --rose-muted: #c97b8f;")
L("  --cream: #fdf6f0;")
L("  --cream-dark: #f0ddd8;")
L("  --gold: #c9956a;")
L("  --gold-light: #e4b88a;")
L("  --gold-deep: #9a6b42;")
L("  --bg-deep: #1a1210;")
L("  --bg-mid: #2d1f1a;")
L("  --bg-card: rgba(253, 246, 240, 0.08);")
L("  --text: #3d2e24;")
L("  --text-light: #f5e8e0;")
L("  --text-muted: rgba(61, 46, 36, 0.72);")
L("  --shadow: rgba(184, 92, 117, 0.22);")
L("  --shadow-deep: rgba(0, 0, 0, 0.45);")
L("  --glass: rgba(253, 246, 240, 0.12);")
L("  --glass-border: rgba(245, 208, 220, 0.28);")
L("  --glass-blur: 18px;")
L("  --radius-sm: 8px;")
L("  --radius-md: 14px;")
L("  --radius-lg: 22px;")
L("  --radius-xl: 32px;")
L("  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);")
L("  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);")
L("  --top-bar-h: 64px;")
L("  --nav-w: 52px;")
L("  --sidebar-w: min(340px, 92vw);")
L("  --section-pad: clamp(1rem, 3vw, 2.5rem);")
L("  --z-canvas: 0;")
L("  --z-main: 10;")
L("  --z-nav: 40;")
L("  --z-bar: 50;")
L("  --z-sidebar: 60;")
L("  --z-modal: 200;")
L("  --z-loading: 300;")
L("  --z-toast: 250;")
L("}")
L("")

for name, body in sorted(KF.items()):
    L(f"@keyframes {name} {{")
    L(f"  {body}")
    L("}")
    L("")

L("*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }")
L("html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }")
L("html[dir='rtl'] { direction: rtl; }")
L("body {")
L("  font-family: 'Tajawal', system-ui, sans-serif;")
L("  background: var(--bg-deep);")
L("  color: var(--text-light);")
L("  min-height: 100vh;")
L("  overflow-x: hidden;")
L("  line-height: 1.65;")
L("  -webkit-font-smoothing: antialiased;")
L("}")
L("img, canvas { display: block; max-width: 100%; }")
L("button { font: inherit; cursor: pointer; border: none; background: none; color: inherit; }")
L("a { color: var(--gold-light); text-decoration: none; }")
L("a:hover { text-decoration: underline; }")
L("h1, h2, h3, h4 { font-family: 'Amiri', serif; font-weight: 700; line-height: 1.35; }")
L("p { margin-bottom: 0.75rem; }")
L("ul { list-style: none; }")
L(".hidden { display: none !important; }")
L(".sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }")
L("")

L("#canvas3d {")
L("  position: fixed;")
L("  inset: 0;")
L("  width: 100%;")
L("  height: 100%;")
L("  z-index: var(--z-canvas);")
L("  pointer-events: none;")
L("}")
L(".vignette {")
L("  position: fixed;")
L("  inset: 0;")
L("  z-index: calc(var(--z-canvas) + 1);")
L("  pointer-events: none;")
L("  background: radial-gradient(ellipse at center, transparent 40%, rgba(26, 18, 16, 0.65) 100%);")
L("}")
L(".film-grain {")
L("  position: fixed;")
L("  inset: -50%;")
L("  z-index: calc(var(--z-canvas) + 2);")
L("  pointer-events: none;")
L("  opacity: 0.06;")
L("  background-image: url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\");")
L("  animation: grain 8s steps(6) infinite;")
L("}")
L("")

L(".loading-screen {")
L("  position: fixed;")
L("  inset: 0;")
L("  z-index: var(--z-loading);")
L("  display: flex;")
L("  align-items: center;")
L("  justify-content: center;")
L("  background: linear-gradient(165deg, #1a1210 0%, #3d2430 45%, #5c3344 100%);")
L("  transition: opacity 0.7s var(--ease-out), visibility 0.7s;")
L("}")
L(".loading-screen.fade-out { opacity: 0; visibility: hidden; pointer-events: none; }")
L(".loading-inner {")
L("  text-align: center;")
L("  padding: 2rem;")
L("  max-width: 420px;")
L("  animation: fadeInUp 0.8s var(--ease-out);")
L("}")
L(".loading-heart-3d {")
L("  font-size: clamp(3rem, 12vw, 4.5rem);")
L("  display: inline-block;")
L("  transform-style: preserve-3d;")
L("  perspective: 600px;")
L("  animation: heartbeat 1.2s ease-in-out infinite, floatSlow 3s ease-in-out infinite;")
L("  filter: drop-shadow(0 8px 24px rgba(232, 160, 180, 0.45));")
L("  margin-bottom: 1.25rem;")
L("}")
L(".loading-inner h2 {")
L("  color: var(--cream);")
L("  font-size: clamp(1.35rem, 4vw, 1.75rem);")
L("  margin-bottom: 1.25rem;")
L("}")
L(".loading-bar {")
L("  height: 6px;")
L("  background: rgba(255, 255, 255, 0.12);")
L("  border-radius: 999px;")
L("  overflow: hidden;")
L("  margin: 0 auto 1rem;")
L("  width: min(280px, 85vw);")
L("}")
L(".loading-fill {")
L("  height: 100%;")
L("  width: 0%;")
L("  background: linear-gradient(90deg, var(--rose-deep), var(--gold));")
L("  border-radius: inherit;")
L("  transform-origin: right center;")
L("  animation: loadingPulse 1.8s ease-in-out infinite;")
L("  box-shadow: 0 0 16px rgba(201, 149, 106, 0.5);")
L("}")
L(".loading-text {")
L("  color: var(--rose-light);")
L("  font-size: 0.95rem;")
L("  opacity: 0.9;")
L("  animation: blink 2.5s ease infinite;")
L("}")
L("")

L(".intro-screen {")
L("  position: fixed;")
L("  inset: 0;")
L("  z-index: calc(var(--z-loading) - 10);")
L("  display: flex;")
L("  align-items: center;")
L("  justify-content: center;")
L("  padding: 2rem;")
L("  background: linear-gradient(160deg, var(--bg-mid) 0%, #4a2c35 42%, #6b3a4a 100%);")
L("  transition: opacity 0.85s var(--ease-out), visibility 0.85s, transform 0.85s var(--ease-out);")
L("}")
L(".intro-screen.hidden { opacity: 0; visibility: hidden; pointer-events: none; transform: scale(1.02); }")
L(".intro-stars { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }")
L(".intro-stars .star {")
L("  position: absolute;")
L("  width: 3px; height: 3px;")
L("  background: #fff;")
L("  border-radius: 50%;")
L("  animation: twinkle 3s ease infinite;")
L("}")
L(".intro-content { position: relative; z-index: 2; text-align: center; max-width: 480px; }")
L(".intro-title {")
L("  font-size: clamp(1.75rem, 5vw, 2.4rem);")
L("  color: var(--cream);")
L("  margin: 2rem 0 0.75rem;")
L("  animation: fadeInDown 0.9s var(--ease-out);")
L("  text-shadow: 0 4px 24px var(--shadow-deep);")
L("}")
L(".intro-sub {")
L("  color: rgba(245, 232, 224, 0.88);")
L("  font-size: 1.05rem;")
L("  line-height: 1.75;")
L("  animation: fadeInUp 0.9s var(--ease-out) 0.15s both;")
L("}")
L(".intro-pulse {")
L("  margin-top: 1.75rem;")
L("  color: var(--rose-light);")
L("  font-size: 0.92rem;")
L("  animation: blink 2s ease infinite, gentleBob 3.5s ease-in-out infinite;")
L("}")
L("")

L(".envelope-3d {")
L("  width: 220px;")
L("  height: 160px;")
L("  margin: 0 auto;")
L("  position: relative;")
L("  transform-style: preserve-3d;")
L("  perspective: 900px;")
L("  cursor: pointer;")
L("  animation: gentleBob 3.2s ease-in-out infinite;")
L("  outline: none;")
L("}")
L(".envelope-3d:focus-visible { box-shadow: 0 0 0 3px var(--gold-light); border-radius: var(--radius-sm); }")
L(".envelope-3d.open .env-flap { transform: rotateX(-165deg); }")
L(".envelope-3d.open .env-letter { transform: translateY(-88px) translateZ(24px); }")
L(".env-front, .env-back, .env-flap, .env-letter { position: absolute; transform-style: preserve-3d; }")
L(".env-front {")
L("  inset: 0;")
L("  background: linear-gradient(145deg, #f8e0e8, var(--rose));")
L("  border-radius: var(--radius-sm);")
L("  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);")
L("  transform: translateZ(2px);")
L("}")
L(".env-back {")
L("  inset: 4px 0 0;")
L("  background: linear-gradient(160deg, var(--rose-muted), var(--rose-deep));")
L("  border-radius: var(--radius-sm);")
L("  transform: translateZ(-4px) rotateX(2deg);")
L("}")
L(".env-flap {")
L("  top: 0; left: 0; right: 0;")
L("  height: 78px;")
L("  background: linear-gradient(145deg, var(--rose), var(--rose-muted));")
L("  clip-path: polygon(0 0, 50% 100%, 100% 0);")
L("  transform-origin: top center;")
L("  transition: transform 0.85s var(--ease-out);")
L("  z-index: 4;")
L("}")
L(".env-letter {")
L("  bottom: 12px; left: 18px; right: 18px;")
L("  height: 64px;")
L("  background: var(--cream);")
L("  border-radius: 6px;")
L("  display: flex; align-items: center; justify-content: center;")
L("  font-size: 1.6rem;")
L("  transition: transform 0.85s var(--ease-out) 0.2s;")
L("  box-shadow: 0 8px 20px rgba(0,0,0,0.2);")
L("  z-index: 1;")
L("}")
L("")


L(".main-app {")
L("  position: relative;")
L("  z-index: var(--z-main);")
L("  min-height: 100vh;")
L("  opacity: 0;")
L("  transform: translateY(12px);")
L("  transition: opacity 1s var(--ease-out) 0.2s, transform 1s var(--ease-out) 0.2s;")
L("}")
L(".main-app.visible { opacity: 1; transform: none; }")
L(".main-app::before {")
L("  content: '';")
L("  position: fixed; inset: 0;")
L("  background: linear-gradient(180deg, rgba(253,246,240,0.92) 0%, rgba(248,232,232,0.88) 35%, rgba(240,221,216,0.9) 100%);")
L("  z-index: -1;")
L("  pointer-events: none;")
L("}")
L("")

L(".top-bar {")
L("  position: sticky;")
L("  top: 0;")
L("  z-index: var(--z-bar);")
L("  display: grid;")
L("  grid-template-columns: 1fr minmax(180px, 2fr) 1fr;")
L("  align-items: center;")
L("  gap: 0.75rem;")
L("  min-height: var(--top-bar-h);")
L("  padding: 0.5rem clamp(0.75rem, 3vw, 1.5rem);")
L("  background: var(--glass);")
L("  backdrop-filter: blur(var(--glass-blur));")
L("  -webkit-backdrop-filter: blur(var(--glass-blur));")
L("  border-bottom: 1px solid var(--glass-border);")
L("  box-shadow: 0 4px 24px rgba(26, 18, 16, 0.08);")
L("}")
L(".top-bar-right, .top-bar-left { display: flex; align-items: center; gap: 0.5rem; }")
L(".top-bar-right { justify-content: flex-start; }")
L(".top-bar-left { justify-content: flex-end; }")
L(".top-bar-center { display: flex; justify-content: center; }")
L(".logo-text {")
L("  font-family: 'Amiri', serif;")
L("  font-size: 1.15rem;")
L("  color: var(--rose-deep);")
L("  font-weight: 700;")
L("  white-space: nowrap;")
L("}")
L(".icon-btn {")
L("  width: 42px; height: 42px;")
L("  border-radius: 50%;")
L("  display: grid; place-items: center;")
L("  font-size: 1.15rem;")
L("  background: rgba(255,255,255,0.55);")
L("  border: 1px solid var(--rose-light);")
L("  transition: transform 0.25s var(--ease-bounce), box-shadow 0.25s, background 0.25s;")
L("}")
L(".icon-btn:hover { transform: scale(1.08); box-shadow: 0 6px 18px var(--shadow); }")
L(".icon-btn:active { transform: scale(0.96); }")
L(".icon-btn.active { background: linear-gradient(135deg, var(--rose-light), var(--rose)); animation: glow 2s ease infinite; }")
L("")

L(".progress-wrap {")
L("  display: flex; align-items: center; gap: 0.6rem;")
L("  width: 100%;")
L("  max-width: 420px;")
L("}")
L(".progress-label { font-size: 0.78rem; color: var(--rose-deep); font-weight: 500; white-space: nowrap; }")
L(".progress-bar {")
L("  flex: 1;")
L("  height: 8px;")
L("  background: rgba(184, 92, 117, 0.15);")
L("  border-radius: 999px;")
L("  overflow: hidden;")
L("}")
L(".progress-fill {")
L("  height: 100%;")
L("  width: 0%;")
L("  background: linear-gradient(90deg, var(--rose-deep), var(--gold));")
L("  border-radius: inherit;")
L("  transition: width 0.5s var(--ease-out);")
L("  animation: progressGlow 2.5s ease infinite;")
L("}")
L(".progress-count { font-size: 0.78rem; color: var(--text-muted); font-variant-numeric: tabular-nums; min-width: 2.5rem; text-align: left; }")
L("")

L(".tasks-sidebar {")
L("  position: fixed;")
L("  top: 0;")
L("  bottom: 0;")
L("  right: 0;")
L("  width: var(--sidebar-w);")
L("  z-index: var(--z-sidebar);")
L("  background: rgba(26, 18, 16, 0.92);")
L("  backdrop-filter: blur(20px);")
L("  border-left: 1px solid var(--glass-border);")
L("  padding: 1.25rem 1rem 2rem;")
L("  transform: translateX(100%);")
L("  transition: transform 0.45s var(--ease-out);")
L("  overflow-y: auto;")
L("  color: var(--text-light);")
L("}")
L(".tasks-sidebar.open { transform: translateX(0); box-shadow: -12px 0 40px rgba(0,0,0,0.35); }")
L(".sidebar-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; }")
L(".sidebar-header h3 { font-size: 1.15rem; color: var(--cream); }")
L(".close-sidebar {")
L("  width: 36px; height: 36px;")
L("  border-radius: 50%;")
L("  background: rgba(255,255,255,0.1);")
L("  font-size: 1rem;")
L("  transition: background 0.2s, transform 0.2s;")
L("}")
L(".close-sidebar:hover { background: rgba(232,160,180,0.25); transform: rotate(90deg); }")
L(".sidebar-desc { font-size: 0.88rem; opacity: 0.85; margin-bottom: 1rem; line-height: 1.6; }")
L(".tasks-list { display: flex; flex-direction: column; gap: 0.55rem; }")
L(".tasks-list li {")
L("  display: flex; align-items: flex-start; gap: 0.65rem;")
L("  padding: 0.65rem 0.75rem;")
L("  border-radius: var(--radius-md);")
L("  background: var(--glass);")
L("  border: 1px solid rgba(245,208,220,0.15);")
L("  font-size: 0.9rem;")
L("  transition: transform 0.25s, border-color 0.25s;")
L("}")
L(".tasks-list li:hover { transform: translateX(-4px); border-color: var(--rose-muted); }")
L(".tasks-list li.done { opacity: 0.65; text-decoration: line-through; }")
L(".tasks-list li.done::before { content: '✓'; color: var(--gold-light); font-weight: 700; }")
L("")

L(".section-nav {")
L("  position: fixed;")
L("  left: clamp(0.35rem, 2vw, 1rem);")
L("  top: 50%;")
L("  transform: translateY(-50%);")
L("  z-index: var(--z-nav);")
L("  display: flex; flex-direction: column; gap: 0.45rem;")
L("  padding: 0.5rem;")
L("}")
L(".section-nav .nav-dot {")
L("  width: 12px; height: 12px;")
L("  border-radius: 50%;")
L("  background: rgba(184, 92, 117, 0.35);")
L("  border: 2px solid rgba(255,255,255,0.6);")
L("  cursor: pointer;")
L("  transition: transform 0.3s var(--ease-bounce), background 0.3s, box-shadow 0.3s;")
L("}")
L(".section-nav .nav-dot:hover { transform: scale(1.25); background: var(--rose); }")
L(".section-nav .nav-dot.active { background: var(--rose-deep); animation: dotPulse 2s ease infinite; transform: scale(1.15); }")
L("")

L(".scroll-container {")
L("  scroll-snap-type: y proximity;")
L("  overflow-y: auto;")
L("  max-height: calc(100vh - var(--top-bar-h));")
L("  padding: 1rem clamp(0.75rem, 4vw, 2rem) 4rem;")
L("  padding-left: calc(var(--nav-w) + 0.5rem);")
L("  scroll-padding-top: calc(var(--top-bar-h) + 1rem);")
L("}")
L(".section {")
L("  scroll-snap-align: start;")
L("  scroll-snap-stop: normal;")
L("  min-height: min(88vh, 720px);")
L("  display: flex; align-items: center; justify-content: center;")
L("  padding: var(--section-pad) 0;")
L("  perspective: 1200px;")
L("}")
L(".scene-3d { transform-style: preserve-3d; }")
L(".section-inner {")
L("  width: min(760px, 100%);")
L("  margin: 0 auto;")
L("}")
L(".section-badge {")
L("  display: inline-flex; align-items: center; gap: 0.35rem;")
L("  padding: 0.35rem 1rem;")
L("  border-radius: 999px;")
L("  font-size: 0.82rem;")
L("  font-weight: 500;")
L("  color: var(--rose-deep);")
L("  background: rgba(255,255,255,0.65);")
L("  border: 1px solid var(--rose-light);")
L("  margin-bottom: 1rem;")
L("  animation: fadeInDown 0.7s var(--ease-out);")
L("}")
L(".section-title {")
L("  font-size: clamp(1.65rem, 5vw, 2.35rem);")
L("  color: var(--rose-deep);")
L("  margin-bottom: 0.5rem;")
L("  animation: fadeInUp 0.75s var(--ease-out) 0.05s both;")
L("}")
L(".section-subtitle {")
L("  color: var(--text-muted);")
L("  font-size: 1.02rem;")
L("  margin-bottom: 1.5rem;")
L("  max-width: 36rem;")
L("  animation: fadeInUp 0.75s var(--ease-out) 0.12s both;")
L("}")
L(".section-body { animation: fadeIn 0.8s var(--ease-out) 0.2s both; }")
L("")

L(".card-3d {")
L("  position: relative;")
L("  padding: clamp(1.25rem, 4vw, 2rem);")
L("  border-radius: var(--radius-lg);")
L("  background: var(--glass);")
L("  backdrop-filter: blur(var(--glass-blur));")
L("  -webkit-backdrop-filter: blur(var(--glass-blur));")
L("  border: 1px solid var(--glass-border);")
L("  box-shadow: 0 16px 48px rgba(184, 92, 117, 0.12), inset 0 1px 0 rgba(255,255,255,0.45);")
L("  transform-style: preserve-3d;")
L("  transition: transform 0.55s var(--ease-out), box-shadow 0.55s;")
L("  will-change: transform;")
L("}")
L(".card-3d::after {")
L("  content: '';")
L("  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;")
L("  background: linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 50%);")
L("  opacity: 0.5;")
L("}")
L(".card-3d:hover {")
L("  transform: perspective(900px) rotateY(-4deg) rotateX(2deg) translateY(-6px);")
L("  box-shadow: 0 28px 64px rgba(184, 92, 117, 0.22);")
L("}")
L("")


L(".memories-grid, .memory-grid {")
L("  display: grid;")
L("  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));")
L("  gap: 1rem;")
L("  margin-top: 0.5rem;")
L("}")
L(".memory-item, .memory-card {")
L("  position: relative;")
L("  padding: 1rem;")
L("  border-radius: var(--radius-md);")
L("  background: rgba(255,255,255,0.55);")
L("  border: 1px solid var(--rose-light);")
L("  transform-style: preserve-3d;")
L("  transition: transform 0.4s var(--ease-out), box-shadow 0.4s;")
L("  cursor: default;")
L("  min-height: 120px;")
L("}")
L(".memory-item:hover, .memory-card:hover {")
L("  transform: perspective(700px) rotateY(6deg) translateY(-4px);")
L("  box-shadow: 0 12px 32px var(--shadow);")
L("}")
L(".memory-item .mem-icon, .memory-card .mem-icon { font-size: 1.75rem; margin-bottom: 0.5rem; display: block; }")
L(".memory-item h4, .memory-card h4 { font-size: 1rem; color: var(--rose-deep); margin-bottom: 0.35rem; font-family: 'Tajawal', sans-serif; }")
L(".memory-item p, .memory-card p { font-size: 0.88rem; color: var(--text-muted); margin: 0; line-height: 1.55; }")
L("")

L(".candles-wrap, .candle-section { margin-top: 0.5rem; }")
L(".candles-row { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; }")
L(".candle {")
L("  position: relative;")
L("  width: 48px;")
L("  display: flex; flex-direction: column; align-items: center;")
L("  cursor: pointer;")
L("  transition: transform 0.3s var(--ease-bounce);")
L("}")
L(".candle:hover { transform: translateY(-6px) scale(1.05); }")
L(".candle.lit .candle-flame { opacity: 1; animation: flameDance 0.35s ease-in-out infinite, candleFlicker 2s ease infinite; }")
L(".candle-body {")
L("  width: 28px; height: 64px;")
L("  background: linear-gradient(90deg, #f5e6dc, var(--cream) 40%, #e8d4c8);")
L("  border-radius: 4px 4px 2px 2px;")
L("  box-shadow: inset -4px 0 8px rgba(0,0,0,0.08);")
L("}")
L(".candle-flame {")
L("  width: 14px; height: 22px;")
L("  margin-bottom: 2px;")
L("  background: radial-gradient(circle at 50% 80%, #ff6b35, #ffd93d 60%, transparent 70%);")
L("  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;")
L("  opacity: 0;")
L("  filter: drop-shadow(0 0 8px rgba(255, 140, 60, 0.8));")
L("  transition: opacity 0.4s;")
L("}")
L(".candle-label { font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem; text-align: center; }")
L("")

L(".gallery-3d, .gallery-carousel {")
L("  position: relative;")
L("  height: 280px;")
L("  margin: 1rem 0;")
L("  perspective: 1100px;")
L("  transform-style: preserve-3d;")
L("}")
L(".gallery-track {")
L("  position: relative; width: 100%; height: 100%;")
L("  transform-style: preserve-3d;")
L("  animation: carouselSpin 36s linear infinite;")
L("}")
L(".gallery-3d:hover .gallery-track, .gallery-carousel:hover .gallery-track { animation-play-state: paused; }")
L(".gallery-slide {")
L("  position: absolute;")
L("  top: 50%; left: 50%;")
L("  width: 140px; height: 180px;")
L("  margin: -90px 0 0 -70px;")
L("  border-radius: var(--radius-md);")
L("  background: linear-gradient(145deg, var(--rose-light), #fff);")
L("  border: 2px solid rgba(255,255,255,0.8);")
L("  box-shadow: 0 16px 40px var(--shadow);")
L("  display: flex; flex-direction: column; align-items: center; justify-content: center;")
L("  padding: 0.75rem;")
L("  backface-visibility: hidden;")
L("  animation: carouselItem 4s ease-in-out infinite;")
L("}")
L("")

L(".promises, .promises-list { display: flex; flex-direction: column; gap: 0.65rem; }")
L(".promise-item {")
L("  display: flex; align-items: flex-start; gap: 0.75rem;")
L("  padding: 0.85rem 1rem;")
L("  border-radius: var(--radius-md);")
L("  background: rgba(255,255,255,0.5);")
L("  border: 1px solid var(--rose-light);")
L("  transition: transform 0.25s, background 0.25s;")
L("}")
L(".promise-item:hover { transform: translateX(-4px); background: rgba(255,255,255,0.72); }")
L(".promise-item.checked { border-color: var(--gold); background: rgba(201,149,106,0.12); }")
L(".promise-check {")
L("  width: 26px; height: 26px; flex-shrink: 0;")
L("  border-radius: 6px;")
L("  border: 2px solid var(--rose-muted);")
L("  display: grid; place-items: center;")
L("  font-size: 0.85rem;")
L("  transition: background 0.25s, border-color 0.25s, transform 0.25s var(--ease-bounce);")
L("}")
L(".promise-item.checked .promise-check { background: var(--gold); border-color: var(--gold-deep); color: #fff; transform: scale(1.08); }")
L("")

L(".blessings-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.85rem; }")
L(".blessing-card {")
L("  padding: 1rem;")
L("  border-radius: var(--radius-md);")
L("  background: linear-gradient(160deg, rgba(255,255,255,0.7), rgba(245,208,220,0.35));")
L("  border: 1px solid var(--glass-border);")
L("  text-align: center;")
L("  transform-style: preserve-3d;")
L("  transition: transform 0.45s var(--ease-out), box-shadow 0.45s;")
L("}")
L(".blessing-card span { font-size: 1.5rem; display: block; margin-bottom: 0.5rem; }")
L(".blessing-card p { font-size: 0.92rem; color: var(--text); margin: 0; line-height: 1.6; }")
L(".blessing-card:hover { transform: perspective(600px) rotateX(4deg) translateY(-4px); box-shadow: 0 14px 36px var(--shadow); }")
L("")

L(".timeline { position: relative; padding-right: 1.5rem; margin-top: 0.5rem; }")
L(".timeline::before {")
L("  content: ''; position: absolute; top: 0; bottom: 0; right: 6px; width: 3px;")
L("  background: linear-gradient(180deg, var(--rose), var(--gold)); border-radius: 999px;")
L("}")
L(".timeline-item {")
L("  position: relative;")
L("  display: flex; gap: 1rem; align-items: flex-start;")
L("  margin-bottom: 1.25rem;")
L("  padding: 0.75rem 1rem;")
L("  border-radius: var(--radius-md);")
L("  background: rgba(255,255,255,0.45);")
L("  animation: fadeInUp 0.6s var(--ease-out) both;")
L("}")
L(".timeline-item .tl-icon {")
L("  width: 44px; height: 44px; flex-shrink: 0;")
L("  border-radius: 50%;")
L("  background: var(--cream);")
L("  border: 2px solid var(--rose-light);")
L("  display: grid; place-items: center; font-size: 1.25rem;")
L("  box-shadow: 0 4px 14px var(--shadow);")
L("}")
L(".timeline-item .tl-content h4 { font-size: 1.05rem; color: var(--rose-deep); margin-bottom: 0.25rem; font-family: 'Tajawal', sans-serif; font-weight: 700; }")
L(".timeline-item .tl-content p { font-size: 0.9rem; color: var(--text-muted); margin: 0; }")
L("")

L(".wrong-list { display: flex; flex-direction: column; gap: 0.55rem; }")
L(".wrong-item {")
L("  display: flex; gap: 0.75rem; align-items: flex-start;")
L("  padding: 0.75rem 1rem;")
L("  border-radius: var(--radius-md);")
L("  background: rgba(184, 92, 117, 0.08);")
L("  border-right: 4px solid var(--rose-deep);")
L("}")
L(".wrong-item .wi-icon { font-size: 1.1rem; flex-shrink: 0; margin-top: 0.1rem; }")
L(".wrong-item p { margin: 0; font-size: 0.95rem; color: var(--text); line-height: 1.65; }")
L("")

L(".letter-box, .apology-letter {")
L("  padding: 1.25rem;")
L("  border-radius: var(--radius-md);")
L("  background: rgba(255,255,255,0.75);")
L("  border: 1px dashed var(--rose-muted);")
L("  font-family: 'Amiri', serif;")
L("  font-size: 1.15rem;")
L("  line-height: 2;")
L("  color: var(--text);")
L("  box-shadow: inset 0 0 40px rgba(232,160,180,0.08);")
L("}")
L(".quote { font-style: italic; padding: 1rem; border-right: 3px solid var(--gold); margin: 1rem 0; color: var(--rose-deep); }")
L(".quote-source { font-size: 0.85rem; color: var(--text-muted); margin-top: 0.5rem; }")
L("")

L(".forgiveness-section, #section-forgiveness .section-body { text-align: center; }")
L(".forgive-btns { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; margin-top: 1.5rem; }")
L(".btn-forgive, .btn-primary {")
L("  padding: 1rem 2.25rem;")
L("  font-size: 1.15rem;")
L("  font-weight: 700;")
L("  border-radius: 999px;")
L("  background: linear-gradient(135deg, var(--rose-deep), var(--rose-muted));")
L("  color: #fff;")
L("  box-shadow: 0 12px 32px rgba(184, 92, 117, 0.45);")
L("  transition: transform 0.3s var(--ease-bounce), box-shadow 0.3s;")
L("  min-width: 200px;")
L("}")
L(".btn-forgive:hover, .btn-primary:hover { transform: translateY(-4px) scale(1.03); box-shadow: 0 18px 44px rgba(184, 92, 117, 0.55); animation: heartbeatSlow 1s ease infinite; }")
L(".btn-later {")
L("  padding: 0.85rem 1.75rem;")
L("  border-radius: 999px;")
L("  font-size: 1rem;")
L("  background: rgba(255,255,255,0.6);")
L("  border: 1px solid var(--rose-light);")
L("  color: var(--rose-deep);")
L("  transition: background 0.25s, transform 0.25s;")
L("}")
L(".btn-later:hover { background: #fff; transform: translateY(-2px); }")
L("")

L(".modal-overlay {")
L("  position: fixed; inset: 0; z-index: var(--z-modal);")
L("  display: flex; align-items: center; justify-content: center;")
L("  padding: 1.5rem;")
L("  background: rgba(26, 18, 16, 0.72);")
L("  backdrop-filter: blur(8px);")
L("  animation: fadeIn 0.35s ease;")
L("}")
L(".modal-3d {")
L("  position: relative;")
L("  max-width: 420px; width: 100%;")
L("  padding: 2rem 1.75rem;")
L("  border-radius: var(--radius-lg);")
L("  background: var(--glass);")
L("  backdrop-filter: blur(24px);")
L("  border: 1px solid var(--glass-border);")
L("  text-align: center;")
L("  color: var(--text-light);")
L("  transform-style: preserve-3d;")
L("  animation: modalIn 0.55s var(--ease-out);")
L("  box-shadow: 0 32px 80px rgba(0,0,0,0.45);")
L("}")
L(".modal-glow {")
L("  position: absolute; inset: -20%;")
L("  background: radial-gradient(circle, rgba(232,160,180,0.35), transparent 65%);")
L("  z-index: -1;")
L("  animation: pulseSoft 3s ease infinite;")
L("}")
L(".celebration-modal .big-emoji { font-size: 3.5rem; margin-bottom: 1rem; animation: tada 1.2s ease; }")
L(".celebration-modal h3 { font-size: 1.65rem; color: var(--cream); margin-bottom: 0.75rem; }")
L(".celebration-modal p { font-size: 1rem; line-height: 1.75; opacity: 0.92; margin-bottom: 1.25rem; }")
L("")

L(".task-toast {")
L("  position: fixed;")
L("  bottom: 1.5rem;")
L("  left: 50%;")
L("  transform: translateX(-50%);")
L("  z-index: var(--z-toast);")
L("  display: flex; align-items: center; gap: 0.65rem;")
L("  padding: 0.85rem 1.25rem;")
L("  border-radius: 999px;")
L("  background: rgba(26, 18, 16, 0.9);")
L("  color: var(--cream);")
L("  border: 1px solid var(--glass-border);")
L("  box-shadow: 0 12px 40px rgba(0,0,0,0.35);")
L("  animation: toastIn 0.45s var(--ease-out);")
L("}")
L(".task-toast.hide { animation: toastOut 0.35s ease forwards; }")
L(".toast-icon { font-size: 1.2rem; }")
L(".toast-text { font-size: 0.95rem; font-weight: 500; }")
L("")

L(".music-viz {")
L("  position: fixed;")
L("  bottom: 1rem;")
L("  left: 1rem;")
L("  display: flex; align-items: flex-end; gap: 3px;")
L("  height: 32px;")
L("  z-index: calc(var(--z-nav) - 5);")
L("  opacity: 0;")
L("  transition: opacity 0.4s;")
L("  pointer-events: none;")
L("}")
L(".music-viz.active { opacity: 0.85; }")
L(".viz-bar {")
L("  width: 4px;")
L("  height: 100%;")
L("  background: linear-gradient(180deg, var(--gold-light), var(--rose-deep));")
L("  border-radius: 2px;")
L("  transform-origin: bottom;")
L("  animation: vizBar 0.8s ease-in-out infinite;")
L("}")
L("")

L(".hearts-layer {")
L("  position: fixed; inset: 0; pointer-events: none; z-index: calc(var(--z-main) + 5); overflow: hidden;")
L("}")
L(".hearts-layer .heart {")
L("  position: absolute; bottom: -2rem; font-size: 1.25rem; opacity: 0;")
L("  animation: heartFloat 8s linear infinite;")
L("  filter: drop-shadow(0 2px 6px rgba(232,160,180,0.4));")
L("}")
L("")

L(".site-footer {")
L("  text-align: center;")
L("  padding: 2rem 1.5rem 3rem;")
L("  color: var(--text-muted);")
L("  font-size: 0.9rem;")
L("  border-top: 1px solid rgba(184, 92, 117, 0.15);")
L("  background: rgba(255,255,255,0.35);")
L("}")
L(".footer-heart { font-family: 'Amiri', serif; font-size: 1.15rem; color: var(--rose-deep); margin-bottom: 0.5rem; animation: textGlow 4s ease infinite; }")
L("")


L(".hero-block { text-align: center; padding: 1rem 0; }")
L(".hero-photo {")
L("  width: 120px; height: 120px; margin: 0 auto 1rem;")
L("  border-radius: 50%;")
L("  background: linear-gradient(135deg, var(--rose-light), var(--rose));")
L("  border: 4px solid #fff;")
L("  box-shadow: 0 10px 36px var(--shadow);")
L("  display: grid; place-items: center; font-size: 3rem;")
L("  animation: float 4s ease-in-out infinite;")
L("}")
L("")

for i in range(1, 9):
    L(f".viz-bar:nth-child({i}) {{ animation-delay: {i * 0.08:.2f}s; animation-duration: {0.55 + i * 0.06:.2f}s; }}")

for i in range(12):
    deg = i * 30
    L(f".gallery-slide:nth-child({i + 1}) {{ transform: rotateY({deg}deg) translateZ(200px); animation-delay: {i * 0.15:.2f}s; }}")

for i in range(1, 13):
    L(f".hearts-layer .heart:nth-child({i}) {{ left: {(i * 7.5) % 95:.1f}%; animation-delay: {i * 0.7:.1f}s; animation-duration: {6 + i * 0.4:.1f}s; font-size: {0.9 + (i % 5) * 0.15:.2f}rem; }}")

for i in range(1, 13):
    L(f".memory-item:nth-child({i}), .memory-card:nth-child({i}) {{ animation: fadeInUp 0.55s var(--ease-out) {0.04 * i:.2f}s both; }}")

for i in range(1, 9):
    L(f".blessing-card:nth-child({i}) {{ animation: scaleIn 0.5s var(--ease-out) {0.05 * i:.2f}s both; }}")

for i in range(1, 7):
    L(f".timeline-item:nth-child({i}) {{ animation-delay: {0.08 * i:.2f}s; }}")

sections = ["hero","apology","wrong","memories","candles","gallery","promises","blessings","letter","hearts","timeline","forgiveness"]
for sid in sections:
    L(f"#section-{sid} .section-inner {{ scroll-margin-top: calc(var(--top-bar-h) + 12px); }}")
    L(f"#section-{sid}.in-view .section-badge {{ animation: borderGlow 3s ease infinite; }}")

L("")
L("/* Utility classes */")
utilities = [
    (".flex", "display: flex;"),
    (".flex-col", "flex-direction: column;"),
    (".items-center", "align-items: center;"),
    (".justify-center", "justify-content: center;"),
    (".justify-between", "justify-content: space-between;"),
    (".gap-1", "gap: 0.25rem;"),
    (".gap-2", "gap: 0.5rem;"),
    (".gap-3", "gap: 0.75rem;"),
    (".gap-4", "gap: 1rem;"),
    (".text-center", "text-align: center;"),
    (".text-right", "text-align: right;"),
    (".text-left", "text-align: left;"),
    (".font-amiri", "font-family: 'Amiri', serif;"),
    (".text-rose", "color: var(--rose-deep);"),
    (".text-gold", "color: var(--gold-deep);"),
    (".text-muted", "color: var(--text-muted);"),
    (".bg-glass", "background: var(--glass); backdrop-filter: blur(var(--glass-blur));"),
    (".rounded-lg", "border-radius: var(--radius-lg);"),
    (".rounded-full", "border-radius: 999px;"),
    (".shadow-soft", "box-shadow: 0 8px 24px var(--shadow);"),
    (".w-full", "width: 100%;"),
    (".mx-auto", "margin-left: auto; margin-right: auto;"),
    (".mt-2", "margin-top: 0.5rem;"),
    (".mt-4", "margin-top: 1rem;"),
    (".mb-4", "margin-bottom: 1rem;"),
    (".p-4", "padding: 1rem;"),
    (".opacity-0", "opacity: 0;"),
    (".opacity-50", "opacity: 0.5;"),
    (".pointer-none", "pointer-events: none;"),
    (".relative", "position: relative;"),
    (".absolute", "position: absolute;"),
    (".inset-0", "inset: 0;"),
    (".z-10", "z-index: 10;"),
    (".overflow-hidden", "overflow: hidden;"),
    (".truncate", "overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"),
]
for cls, rules in utilities:
    L(f"{cls} {{ {rules} }}")

anim_utils = ["float","pulse","glow","shake","fadeIn","fadeInUp","heartbeat","spin","bounce","swing","zoomIn","twinkle","gentleBob","cardTilt","shimmer"]
for a in anim_utils:
    L(f".anim-{a} {{ animation: {a} 2s ease infinite; }}")

for i in range(1, 41):
    L(f".delay-{i} {{ animation-delay: {i * 0.05:.2f}s; }}")

for i in range(1, 21):
    L(f".duration-{i} {{ animation-duration: {0.5 + i * 0.15:.2f}s; }}")

for i in range(1, 11):
    L(f".blur-{i} {{ backdrop-filter: blur({i * 2}px); -webkit-backdrop-filter: blur({i * 2}px); }}")

for i in range(1, 11):
    op = i / 10
    L(f".opacity-{i}0 {{ opacity: {op}; }}")

L("")
L("/* Glass panels */")
for i in range(1, 16):
    L(f".glass-panel-{i} {{")
    L(f"  background: rgba(253, 246, 240, {0.04 + i * 0.012:.3f});")
    L(f"  border: 1px solid rgba(245, 208, 220, {0.12 + i * 0.015:.3f});")
    L(f"  backdrop-filter: blur({10 + i}px);")
    L(f"  border-radius: var(--radius-md);")
    L(f"  padding: {0.5 + i * 0.1:.1f}rem;")
    L("}")

L("")
L("/* Responsive */")
L("@media (max-width: 1440px) {")
L("  .scroll-container { padding-left: calc(var(--nav-w) + 0.25rem); }")
L("  .gallery-slide { width: 130px; height: 168px; }")
L("}")
L("@media (max-width: 1024px) {")
L("  .top-bar { grid-template-columns: 1fr 1.5fr 1fr; }")
L("  .progress-label { display: none; }")
L("  .section { min-height: auto; padding: 1.5rem 0; }")
L("  .card-3d:hover { transform: perspective(800px) rotateY(-2deg) translateY(-4px); }")
L("  .gallery-3d, .gallery-carousel { height: 240px; }")
L("}")
L("@media (max-width: 768px) {")
L("  :root { --top-bar-h: 56px; --nav-w: 0px; }")
L("  .section-nav { display: none; }")
L("  .scroll-container { padding-left: 0.75rem; padding-right: 0.75rem; max-height: none; }")
L("  .top-bar { grid-template-columns: 1fr auto; grid-template-rows: auto auto; }")
L("  .top-bar-center { grid-column: 1 / -1; order: 3; }")
L("  .memories-grid, .memory-grid { grid-template-columns: repeat(2, 1fr); }")
L("  .forgive-btns { flex-direction: column; align-items: stretch; }")
L("  .btn-forgive, .btn-primary { width: 100%; }")
L("  .tasks-sidebar { width: 100%; }")
L("  .music-viz { left: 50%; transform: translateX(-50%); }")
L("}")
L("@media (max-width: 480px) {")
L("  .envelope-3d { width: 190px; height: 140px; }")
L("  .section-title { font-size: 1.5rem; }")
L("  .card-3d { padding: 1rem; }")
L("  .memories-grid, .memory-grid { grid-template-columns: 1fr; }")
L("  .blessings-grid { grid-template-columns: 1fr; }")
L("  .logo-text { font-size: 1rem; }")
L("  .icon-btn { width: 38px; height: 38px; }")
L("}")
L("")
L("@media (min-width: 1440px) {")
L("  .section-inner { max-width: 820px; }")
L("  .scroll-container { padding-left: calc(var(--nav-w) + 1.5rem); }")
L("}")
L("")

L("@media print {")
L("  #canvas3d, .vignette, .film-grain, .loading-screen, .intro-screen,")
L("  .section-nav, .music-viz, .hearts-layer, .tasks-sidebar, .top-bar { display: none !important; }")
L("  body { background: #fff; color: #000; }")
L("  .main-app { opacity: 1 !important; transform: none !important; }")
L("  .scroll-container { max-height: none; overflow: visible; }")
L("  .section { min-height: auto; page-break-inside: avoid; }")
L("  .card-3d { box-shadow: none; border: 1px solid #ccc; backdrop-filter: none; }")
L("}")
L("")

L("@media (prefers-reduced-motion: reduce) {")
L("  *, *::before, *::after {")
L("    animation-duration: 0.01ms !important;")
L("    animation-iteration-count: 1 !important;")
L("    transition-duration: 0.01ms !important;")
L("    scroll-behavior: auto !important;")
L("  }")
L("  .gallery-track { animation: none; }")
L("  .card-3d:hover { transform: none; }")
L("  .film-grain { display: none; }")
L("}")
L("")

# decorative depth layers (real rules)
for i in range(1, 51):
    L(f".depth-layer-{i} {{")
    L(f"  transform: translateZ({i * 2}px);")
    L(f"  opacity: {max(0.15, 1 - i * 0.015):.3f};")
    L(f"  filter: blur({max(0, (i - 40) * 0.1):.1f}px);")
    L("}")

# petal variants
for i in range(1, 31):
    L(f".petal-{i} {{ animation: petalFall {8 + i * 0.3:.1f}s linear infinite; animation-delay: {-i * 0.4:.1f}s; left: {(i * 3.3) % 100:.1f}%; }}")

# star field positions via utility
for i in range(1, 41):
    L(f".star-pos-{i} {{ top: {(i * 2.7) % 100:.1f}%; right: {(i * 4.1) % 100:.1f}%; animation-delay: {(i % 7) * 0.35:.2f}s; }}")

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")

non_empty = [ln for ln in lines if ln.strip() and not ln.strip().startswith("/*")]
comment_only = sum(1 for ln in lines if ln.strip().startswith("/*"))
print(f"Total lines: {len(lines)}")
print(f"Non-comment non-empty lines: {len(non_empty)}")
print(f"@keyframes count: {len(KF)}")
print(f"Written: {OUT}")
