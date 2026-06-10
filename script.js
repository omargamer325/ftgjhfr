/** Mom Apology 3D Experience - script.js */
(function () {
  'use strict';

  const STORAGE_KEY = 'momApologyProgress_v2';
  const SECTION_IDS = ['hero','apology','wrong','memories','candles','gallery','promises','blessings','letter','hearts','timeline','forgiveness'];
  const SECTION_LABELS = {hero:'البداية',apology:'الاعتذار',wrong:'الاعتراف',memories:'الذكريات',candles:'الشموع',gallery:'المعرض',promises:'الوعود',blessings:'الدعاء',letter:'الرسالة',hearts:'القلوب',timeline:'الخط الزمني',forgiveness:'المسامحة'};
  function $(id){return document.getElementById(id);}
  function $$(sel,root){return Array.from((root||document).querySelectorAll(sel));}
  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
  function lerp(a,b,t){return a+(b-a)*t;}
  function rand(min,max){return min+Math.random()*(max-min);}
  function debounce(fn,ms){let t;return function(...args){clearTimeout(t);t=setTimeout(()=>fn.apply(this,args),ms);};}

  const MELODY_NOTE_TABLE = [
    {f:220.00,d:0.45,v:0.14,g:0.28},
    {f:261.63,d:0.55,v:0.16,g:0.37},
    {f:329.63,d:0.65,v:0.18,g:0.46},
    {f:440.00,d:0.75,v:0.20,g:0.55},
    {f:392.00,d:0.85,v:0.22,g:0.64},
    {f:329.63,d:0.95,v:0.24,g:0.28},
    {f:261.63,d:0.45,v:0.26,g:0.37},
    {f:220.00,d:0.55,v:0.28,g:0.46},
    {f:293.66,d:0.65,v:0.14,g:0.55},
    {f:349.23,d:0.75,v:0.16,g:0.64},
    {f:440.00,d:0.85,v:0.18,g:0.28},
    {f:392.00,d:0.95,v:0.20,g:0.37},
    {f:349.23,d:0.45,v:0.22,g:0.46},
    {f:293.66,d:0.55,v:0.24,g:0.55},
    {f:261.63,d:0.65,v:0.26,g:0.64},
    {f:329.63,d:0.75,v:0.28,g:0.28},
    {f:220.00,d:0.85,v:0.14,g:0.37},
    {f:261.63,d:0.95,v:0.16,g:0.46},
    {f:329.63,d:0.45,v:0.18,g:0.55},
    {f:440.00,d:0.55,v:0.20,g:0.64},
    {f:392.00,d:0.65,v:0.22,g:0.28},
    {f:329.63,d:0.75,v:0.24,g:0.37},
    {f:261.63,d:0.85,v:0.26,g:0.46},
    {f:220.00,d:0.95,v:0.28,g:0.55},
    {f:293.66,d:0.45,v:0.14,g:0.64},
    {f:349.23,d:0.55,v:0.16,g:0.28},
    {f:440.00,d:0.65,v:0.18,g:0.37},
    {f:392.00,d:0.75,v:0.20,g:0.46},
    {f:349.23,d:0.85,v:0.22,g:0.55},
    {f:293.66,d:0.95,v:0.24,g:0.64},
    {f:261.63,d:0.45,v:0.26,g:0.28},
    {f:329.63,d:0.55,v:0.28,g:0.37},
    {f:220.00,d:0.65,v:0.14,g:0.46},
    {f:261.63,d:0.75,v:0.16,g:0.55},
    {f:329.63,d:0.85,v:0.18,g:0.64},
    {f:440.00,d:0.95,v:0.20,g:0.28},
    {f:392.00,d:0.45,v:0.22,g:0.37},
    {f:329.63,d:0.55,v:0.24,g:0.46},
    {f:261.63,d:0.65,v:0.26,g:0.55},
    {f:220.00,d:0.75,v:0.28,g:0.64},
    {f:293.66,d:0.85,v:0.14,g:0.28},
    {f:349.23,d:0.95,v:0.16,g:0.37},
    {f:440.00,d:0.45,v:0.18,g:0.46},
    {f:392.00,d:0.55,v:0.20,g:0.55},
    {f:349.23,d:0.65,v:0.22,g:0.64},
    {f:293.66,d:0.75,v:0.24,g:0.28},
    {f:261.63,d:0.85,v:0.26,g:0.37},
    {f:329.63,d:0.95,v:0.28,g:0.46},
    {f:220.00,d:0.45,v:0.14,g:0.55},
    {f:261.63,d:0.55,v:0.16,g:0.64},
    {f:329.63,d:0.65,v:0.18,g:0.28},
    {f:440.00,d:0.75,v:0.20,g:0.37},
    {f:392.00,d:0.85,v:0.22,g:0.46},
    {f:329.63,d:0.95,v:0.24,g:0.55},
    {f:261.63,d:0.45,v:0.26,g:0.64},
    {f:220.00,d:0.55,v:0.28,g:0.28},
    {f:293.66,d:0.65,v:0.14,g:0.37},
    {f:349.23,d:0.75,v:0.16,g:0.46},
    {f:440.00,d:0.85,v:0.18,g:0.55},
    {f:392.00,d:0.95,v:0.20,g:0.64},
    {f:349.23,d:0.45,v:0.22,g:0.28},
    {f:293.66,d:0.55,v:0.24,g:0.37},
    {f:261.63,d:0.65,v:0.26,g:0.46},
    {f:329.63,d:0.75,v:0.28,g:0.55},
    {f:220.00,d:0.85,v:0.14,g:0.64},
    {f:261.63,d:0.95,v:0.16,g:0.28},
    {f:329.63,d:0.45,v:0.18,g:0.37},
    {f:440.00,d:0.55,v:0.20,g:0.46},
    {f:392.00,d:0.65,v:0.22,g:0.55},
    {f:329.63,d:0.75,v:0.24,g:0.64},
    {f:261.63,d:0.85,v:0.26,g:0.28},
    {f:220.00,d:0.95,v:0.28,g:0.37},
    {f:293.66,d:0.45,v:0.14,g:0.46},
    {f:349.23,d:0.55,v:0.16,g:0.55},
    {f:440.00,d:0.65,v:0.18,g:0.64},
    {f:392.00,d:0.75,v:0.20,g:0.28},
    {f:349.23,d:0.85,v:0.22,g:0.37},
    {f:293.66,d:0.95,v:0.24,g:0.46},
    {f:261.63,d:0.45,v:0.26,g:0.55},
    {f:329.63,d:0.55,v:0.28,g:0.64},
    {f:220.00,d:0.65,v:0.14,g:0.28},
    {f:261.63,d:0.75,v:0.16,g:0.37},
    {f:329.63,d:0.85,v:0.18,g:0.46},
    {f:440.00,d:0.95,v:0.20,g:0.55},
    {f:392.00,d:0.45,v:0.22,g:0.64},
    {f:329.63,d:0.55,v:0.24,g:0.28},
    {f:261.63,d:0.65,v:0.26,g:0.37},
    {f:220.00,d:0.75,v:0.28,g:0.46},
    {f:293.66,d:0.85,v:0.14,g:0.55},
    {f:349.23,d:0.95,v:0.16,g:0.64},
    {f:440.00,d:0.45,v:0.18,g:0.28},
    {f:392.00,d:0.55,v:0.20,g:0.37},
    {f:349.23,d:0.65,v:0.22,g:0.46},
    {f:293.66,d:0.75,v:0.24,g:0.55},
    {f:261.63,d:0.85,v:0.26,g:0.64},
    {f:329.63,d:0.95,v:0.28,g:0.28},
    {f:220.00,d:0.45,v:0.14,g:0.37},
    {f:261.63,d:0.55,v:0.16,g:0.46},
    {f:329.63,d:0.65,v:0.18,g:0.55},
    {f:440.00,d:0.75,v:0.20,g:0.64},
    {f:392.00,d:0.85,v:0.22,g:0.28},
    {f:329.63,d:0.95,v:0.24,g:0.37},
    {f:261.63,d:0.45,v:0.26,g:0.46},
    {f:220.00,d:0.55,v:0.28,g:0.55},
    {f:293.66,d:0.65,v:0.14,g:0.64},
    {f:349.23,d:0.75,v:0.16,g:0.28},
    {f:440.00,d:0.85,v:0.18,g:0.37},
    {f:392.00,d:0.95,v:0.20,g:0.46},
    {f:349.23,d:0.45,v:0.22,g:0.55},
    {f:293.66,d:0.55,v:0.24,g:0.64},
    {f:261.63,d:0.65,v:0.26,g:0.28},
    {f:329.63,d:0.75,v:0.28,g:0.37},
    {f:220.00,d:0.85,v:0.14,g:0.46},
    {f:261.63,d:0.95,v:0.16,g:0.55},
    {f:329.63,d:0.45,v:0.18,g:0.64},
    {f:440.00,d:0.55,v:0.20,g:0.28},
    {f:392.00,d:0.65,v:0.22,g:0.37},
    {f:329.63,d:0.75,v:0.24,g:0.46},
    {f:261.63,d:0.85,v:0.26,g:0.55},
    {f:220.00,d:0.95,v:0.28,g:0.64},
    {f:293.66,d:0.45,v:0.14,g:0.28},
    {f:349.23,d:0.55,v:0.16,g:0.37},
    {f:440.00,d:0.65,v:0.18,g:0.46},
    {f:392.00,d:0.75,v:0.20,g:0.55},
    {f:349.23,d:0.85,v:0.22,g:0.64},
    {f:293.66,d:0.95,v:0.24,g:0.28},
    {f:261.63,d:0.45,v:0.26,g:0.37},
    {f:329.63,d:0.55,v:0.28,g:0.46},
    {f:220.00,d:0.65,v:0.14,g:0.55},
    {f:261.63,d:0.75,v:0.16,g:0.64},
    {f:329.63,d:0.85,v:0.18,g:0.28},
    {f:440.00,d:0.95,v:0.20,g:0.37},
    {f:392.00,d:0.45,v:0.22,g:0.46},
    {f:329.63,d:0.55,v:0.24,g:0.55},
    {f:261.63,d:0.65,v:0.26,g:0.64},
    {f:220.00,d:0.75,v:0.28,g:0.28},
    {f:293.66,d:0.85,v:0.14,g:0.37},
    {f:349.23,d:0.95,v:0.16,g:0.46},
    {f:440.00,d:0.45,v:0.18,g:0.55},
    {f:392.00,d:0.55,v:0.20,g:0.64},
    {f:349.23,d:0.65,v:0.22,g:0.28},
    {f:293.66,d:0.75,v:0.24,g:0.37},
    {f:261.63,d:0.85,v:0.26,g:0.46},
    {f:329.63,d:0.95,v:0.28,g:0.55},
    {f:220.00,d:0.45,v:0.14,g:0.64},
    {f:261.63,d:0.55,v:0.16,g:0.28},
    {f:329.63,d:0.65,v:0.18,g:0.37},
    {f:440.00,d:0.75,v:0.20,g:0.46},
    {f:392.00,d:0.85,v:0.22,g:0.55},
    {f:329.63,d:0.95,v:0.24,g:0.64},
    {f:261.63,d:0.45,v:0.26,g:0.28},
    {f:220.00,d:0.55,v:0.28,g:0.37},
    {f:293.66,d:0.65,v:0.14,g:0.46},
    {f:349.23,d:0.75,v:0.16,g:0.55},
    {f:440.00,d:0.85,v:0.18,g:0.64},
    {f:392.00,d:0.95,v:0.20,g:0.28},
    {f:349.23,d:0.45,v:0.22,g:0.37},
    {f:293.66,d:0.55,v:0.24,g:0.46},
    {f:261.63,d:0.65,v:0.26,g:0.55},
    {f:329.63,d:0.75,v:0.28,g:0.64},
  ];

  class SadMusicEngine {
    constructor() {
      this.ctx = null; this.master = null; this.reverb = null; this.reverbGain = null; this.dryGain = null;
      this.playing = false; this.idx = 0; this.timer = null; this.musicSeconds = 0; this.onSecond = null;
      this.audio = $('bgMusic'); this.mode = 'audio';
      if (this.audio) {
        this.audio.volume = 0.72;
        this.audio.addEventListener('timeupdate', () => {
          if (!this.playing || !this.audio) return;
          const s = Math.floor(this.audio.currentTime);
          if (s > this.musicSeconds) { this.musicSeconds = s; if (this.onSecond) this.onSecond(s); }
        });
      }
      setInterval(() => {
        if (this.playing && this.mode === 'synth') {
          this.musicSeconds++;
          if (this.onSecond) this.onSecond(this.musicSeconds);
        }
      }, 1000);
    }
    async init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.7;
      this.reverbGain = this.ctx.createGain();
      this.reverbGain.gain.value = 0.45;
      this.reverb = await this._buildReverb(2.7, 2.5);
      this.dryGain.connect(this.master);
      this.reverb.connect(this.reverbGain);
      this.reverbGain.connect(this.master);
      this.master.connect(this.ctx.destination);
    }
    async _buildReverb(duration, decay) {
      const rate = this.ctx.sampleRate, len = Math.floor(rate * duration);
      const buf = this.ctx.createBuffer(2, len, rate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      const cv = this.ctx.createConvolver();
      cv.buffer = buf;
      return cv;
    }
    _tone(freq, time, dur, vel) {
      const ctx = this.ctx, g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(vel, time + 0.02);
      g.gain.exponentialRampToValueAtTime(vel * 0.4, time + dur * 0.5);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, time);
      o.connect(g);
      g.connect(this.dryGain);
      g.connect(this.reverb);
      o.start(time);
      o.stop(time + dur + 0.05);
    }
    _schedule() {
      if (!this.playing || !this.ctx || this.mode !== 'synth') return;
      const now = this.ctx.currentTime;
      let t = now + 0.05;
      for (let k = 0; k < 5; k++) {
        const note = MELODY_NOTE_TABLE[this.idx % MELODY_NOTE_TABLE.length];
        this._tone(note.f, t, note.d * 1.2, note.v * 1.4);
        t += note.d + note.g + 0.15;
        this.idx++;
      }
      this.timer = setTimeout(() => this._schedule(), Math.max(120, (t - now) * 1000 - 80));
    }
    async _startAudio() {
      if (!this.audio) return false;
      this.audio.volume = 0.72;
      this.audio.loop = true;
      await this.audio.play();
      this.mode = 'audio';
      this.playing = true;
      return true;
    }
    async _startSynth() {
      await this.init();
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.mode = 'synth';
      this.playing = true;
      this._schedule();
    }
    async start() {
      if (this.playing) return;
      try {
        await this._startAudio();
        const lbl = $('musicLabel');
        if (lbl) lbl.textContent = '🎵 الموسيقى تعمل';
        return;
      } catch (_) {}
      await this._startSynth();
      const lbl = $('musicLabel');
      if (lbl) lbl.textContent = '🎵 موسيقى حزينة';
    }
    stop() {
      this.playing = false;
      if (this.timer) clearTimeout(this.timer);
      if (this.audio) { this.audio.pause(); try { this.audio.currentTime = 0; } catch (_) {} }
      const lbl = $('musicLabel');
      if (lbl) lbl.textContent = '🎵 موسيقى متوقفة';
    }
    toggle() {
      if (this.playing) this.stop();
      else this.start();
      return this.playing;
    }
    getLevels() {
      const t = performance.now() / 1000, out = [];
      for (let i = 0; i < 8; i++) out.push(0.25 + Math.abs(Math.sin(t * 1.1 + i * 0.6)) * 0.65 * (this.playing ? 1 : 0.08));
      return out;
    }
  }

  class VoiceReader {
    constructor() {
      this.synth = window.speechSynthesis;
      this._loadVoices();
      if (this.synth) this.synth.onvoiceschanged = () => this._loadVoices();
    }
    _loadVoices() {
      if (!this.synth) return;
      this.voices = this.synth.getVoices();
      this.arVoice = this.voices.find(v => v.lang.startsWith('ar')) ||
        this.voices.find(v => /arab/i.test(v.name)) ||
        this.voices[0];
    }
    speak(text) {
      if (!this.synth || !text) return false;
      this.stop();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-SA';
      u.rate = 0.78;
      u.pitch = 1;
      u.volume = 1;
      if (this.arVoice) u.voice = this.arVoice;
      this.synth.speak(u);
      return true;
    }
    stop() {
      if (this.synth) this.synth.cancel();
    }
    isSupported() { return !!this.synth; }
  }

  class JoyCelebrationSound {
    constructor() { this.ctx = null; this.master = null; }
    async init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
    }
    _cheer(start, peak) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoG = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(260, start);
      osc.frequency.exponentialRampToValueAtTime(peak, start + 1.0);
      osc.frequency.exponentialRampToValueAtTime(peak * 0.85, start + 1.35);
      lfo.type = 'sine';
      lfo.frequency.value = 6.5;
      lfoG.gain.value = 35;
      lfo.connect(lfoG);
      lfoG.connect(osc.frequency);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.28, start + 0.06);
      gain.gain.setValueAtTime(0.26, start + 0.85);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.4);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(start);
      osc.stop(start + 1.45);
      lfo.start(start);
      lfo.stop(start + 1.45);
    }
    _chime(start, freqs) {
      freqs.forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        const s = start + i * 0.09;
        g.gain.setValueAtTime(0.001, s);
        g.gain.exponentialRampToValueAtTime(0.4, s + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, s + 0.55);
        o.connect(g);
        g.connect(this.master);
        o.start(s);
        o.stop(s + 0.6);
      });
    }
    _shoutText() {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance('هيييييي! شكراً يا أمي! سامحتيني!');
      u.lang = 'ar-SA';
      u.rate = 1.15;
      u.pitch = 1.35;
      u.volume = 1;
      const voices = speechSynthesis.getVoices();
      const ar = voices.find(v => v.lang.startsWith('ar'));
      if (ar) u.voice = ar;
      setTimeout(() => speechSynthesis.speak(u), 200);
    }
    async play() {
      await this.init();
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      const t = this.ctx.currentTime;
      this._cheer(t, 1050);
      this._chime(t + 0.1, [523.25, 659.25, 783.99, 1046.5]);
      this._cheer(t + 1.0, 1200);
      this._chime(t + 1.15, [587.33, 739.99, 880, 1174.66]);
      this._chime(t + 1.6, [1046.5, 1318.5, 1568]);
      this._shoutText();
    }
  }

  const JoyParticles = {
    burst() {
      const layer = document.createElement('div');
      layer.className = 'joy-particles-layer';
      document.body.appendChild(layer);
      const words = ['هيييي!', '🎉', '💕', 'ياااي!', '🥳', '💐', '❤️', 'سامحتيني!'];
      for (let i = 0; i < 24; i++) {
        const el = document.createElement('span');
        el.className = 'joy-particle';
        el.textContent = words[i % words.length];
        el.style.left = rand(5, 92) + '%';
        el.style.top = rand(20, 80) + '%';
        el.style.animationDuration = rand(1.2, 2.4) + 's';
        el.style.animationDelay = rand(0, 0.6) + 's';
        el.style.fontSize = rand(1.2, 2.2) + 'rem';
        layer.appendChild(el);
      }
      setTimeout(() => layer.remove(), 3200);
    }
  };

  const InteractionFX = {
    ripple(el, ev) {
      if (!el) return;
      const r = document.createElement('span');
      r.className = 'click-ripple';
      const rect = el.getBoundingClientRect();
      const x = (ev?.clientX ?? rect.left + rect.width / 2) - rect.left;
      const y = (ev?.clientY ?? rect.top + rect.height / 2) - rect.top;
      r.style.left = x + 'px';
      r.style.top = y + 'px';
      el.style.position = el.style.position || 'relative';
      el.style.overflow = 'hidden';
      el.appendChild(r);
      setTimeout(() => r.remove(), 650);
    },
    pop(el) {
      if (!el) return;
      el.classList.add('fx-pop');
      setTimeout(() => el.classList.remove('fx-pop'), 400);
    }
  };

  class ThreeBackground {
    constructor(canvas){this.canvas=canvas;this.renderer=null;this.scene=null;this.camera=null;this.clock=null;this.mouse={x:0,y:0};this.hearts=[];this.petals=[];this.stars=[];this.particles=null;this.raf=0;this._resize=debounce(()=>this.resize(),100);}
    init(){if(!window.THREE||!this.canvas)return false;const THREE=window.THREE;this.clock=new THREE.Clock();this.scene=new THREE.Scene();this.camera=new THREE.PerspectiveCamera(55,1,0.1,200);this.camera.position.set(0,0,18);this.renderer=new THREE.WebGLRenderer({canvas:this.canvas,alpha:true,antialias:true});this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));this.resize();const amb=new THREE.AmbientLight(0xffe8f0,0.62);this.scene.add(amb);const dir=new THREE.DirectionalLight(0xffc4d6,0.82);dir.position.set(5,6,8);this.scene.add(dir);const pt=new THREE.PointLight(0xe8a0b4,1.1,45);pt.position.set(-6,-2,6);this.scene.add(pt);this._makeHearts(THREE);this._makePetals(THREE);this._makeStars(THREE);this._makeParticles(THREE);window.addEventListener('resize',this._resize);window.addEventListener('mousemove',ev=>{this.mouse.x=(ev.clientX/innerWidth)*2-1;this.mouse.y=-(ev.clientY/innerHeight)*2+1;});this._tick();return true;}
    _heartShape(THREE){const s=new THREE.Shape();s.moveTo(0,0.35);s.bezierCurveTo(0,0.35,-0.35,0,-0.35,-0.15);s.bezierCurveTo(-0.35,-0.45,0,-0.55,0,-0.7);s.bezierCurveTo(0,-0.55,0.35,-0.45,0.35,-0.15);s.bezierCurveTo(0.35,0,0,0.35,0,0.35);return s;}
    _makeHearts(THREE){const shape=this._heartShape(THREE);const geo=new THREE.ExtrudeGeometry(shape,{depth:0.14,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2,steps:1});geo.center();const colors=[0xe85d7a,0xf2a0b4,0xc94d68,0xffb3c7,0xd45672];
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.32});const m=new THREE.Mesh(geo,mat);m.position.set(3.90,-7.60,-3.25);m.rotation.set(-0.55,0.47,0.35);m.scale.setScalar(0.72);m.userData={ph:0.55,sp:0.64,rs:0.09};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.40});const m=new THREE.Mesh(geo,mat);m.position.set(-7.88,0.09,-5.73);m.rotation.set(-0.60,0.30,0.09);m.scale.setScalar(0.34);m.userData={ph:3.70,sp:0.95,rs:0.08};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xc94d68,metalness:0.12,roughness:0.48,transparent:true,opacity:0.48});const m=new THREE.Mesh(geo,mat);m.position.set(8.56,3.17,-2.60);m.rotation.set(-0.69,0.91,-0.33);m.scale.setScalar(0.27);m.userData={ph:0.61,sp:0.98,rs:0.30};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xffb3c7,metalness:0.12,roughness:0.48,transparent:true,opacity:0.56});const m=new THREE.Mesh(geo,mat);m.position.set(8.60,3.68,-0.64);m.rotation.set(0.95,-0.24,0.10);m.scale.setScalar(0.68);m.userData={ph:3.88,sp:0.99,rs:0.29};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xd45672,metalness:0.12,roughness:0.48,transparent:true,opacity:0.64});const m=new THREE.Mesh(geo,mat);m.position.set(5.73,-7.27,-3.72);m.rotation.set(-0.42,-0.84,-0.53);m.scale.setScalar(0.28);m.userData={ph:1.75,sp:0.81,rs:0.21};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.72});const m=new THREE.Mesh(geo,mat);m.position.set(-3.63,-4.65,-3.33);m.rotation.set(0.87,0.30,0.22);m.scale.setScalar(0.32);m.userData={ph:4.58,sp:0.43,rs:0.22};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.80});const m=new THREE.Mesh(geo,mat);m.position.set(13.71,2.24,-0.43);m.rotation.set(0.37,0.69,0.55);m.scale.setScalar(0.35);m.userData={ph:0.20,sp:0.55,rs:0.18};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xc94d68,metalness:0.12,roughness:0.48,transparent:true,opacity:0.32});const m=new THREE.Mesh(geo,mat);m.position.set(-8.09,7.09,2.76);m.rotation.set(-0.37,0.31,-0.21);m.scale.setScalar(0.73);m.userData={ph:2.88,sp:0.51,rs:0.17};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xffb3c7,metalness:0.12,roughness:0.48,transparent:true,opacity:0.40});const m=new THREE.Mesh(geo,mat);m.position.set(1.72,-3.80,-0.15);m.rotation.set(0.80,-0.20,-0.56);m.scale.setScalar(0.78);m.userData={ph:3.20,sp:0.37,rs:0.10};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xd45672,metalness:0.12,roughness:0.48,transparent:true,opacity:0.48});const m=new THREE.Mesh(geo,mat);m.position.set(-10.93,2.04,1.92);m.rotation.set(-0.16,-0.87,-0.24);m.scale.setScalar(0.78);m.userData={ph:3.32,sp:1.08,rs:0.40};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.56});const m=new THREE.Mesh(geo,mat);m.position.set(-13.68,3.53,0.82);m.rotation.set(0.07,-0.47,0.28);m.scale.setScalar(0.28);m.userData={ph:2.73,sp:0.66,rs:0.43};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.64});const m=new THREE.Mesh(geo,mat);m.position.set(10.52,-3.79,-0.99);m.rotation.set(-0.64,0.83,0.74);m.scale.setScalar(0.39);m.userData={ph:4.01,sp:0.79,rs:0.14};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xc94d68,metalness:0.12,roughness:0.48,transparent:true,opacity:0.72});const m=new THREE.Mesh(geo,mat);m.position.set(7.35,0.63,1.79);m.rotation.set(0.06,-1.00,-0.35);m.scale.setScalar(0.23);m.userData={ph:5.83,sp:1.00,rs:0.39};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xffb3c7,metalness:0.12,roughness:0.48,transparent:true,opacity:0.80});const m=new THREE.Mesh(geo,mat);m.position.set(-5.39,-7.07,2.78);m.rotation.set(0.89,-0.83,-0.03);m.scale.setScalar(0.26);m.userData={ph:4.78,sp:0.91,rs:0.13};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xd45672,metalness:0.12,roughness:0.48,transparent:true,opacity:0.32});const m=new THREE.Mesh(geo,mat);m.position.set(-0.69,0.80,-3.35);m.rotation.set(0.74,-0.15,-0.58);m.scale.setScalar(0.52);m.userData={ph:4.58,sp:0.46,rs:0.20};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.40});const m=new THREE.Mesh(geo,mat);m.position.set(13.86,2.40,-1.62);m.rotation.set(0.04,-0.76,-0.55);m.scale.setScalar(0.41);m.userData={ph:3.69,sp:0.48,rs:0.16};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.48});const m=new THREE.Mesh(geo,mat);m.position.set(-12.01,2.10,-3.71);m.rotation.set(0.81,0.72,-0.86);m.scale.setScalar(0.35);m.userData={ph:4.20,sp:0.47,rs:0.13};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xc94d68,metalness:0.12,roughness:0.48,transparent:true,opacity:0.56});const m=new THREE.Mesh(geo,mat);m.position.set(12.19,1.14,-1.27);m.rotation.set(0.57,0.61,-0.62);m.scale.setScalar(0.27);m.userData={ph:2.71,sp:0.64,rs:0.25};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xffb3c7,metalness:0.12,roughness:0.48,transparent:true,opacity:0.64});const m=new THREE.Mesh(geo,mat);m.position.set(6.41,2.77,3.84);m.rotation.set(-0.80,-0.19,-0.32);m.scale.setScalar(0.70);m.userData={ph:1.56,sp:0.45,rs:0.25};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xd45672,metalness:0.12,roughness:0.48,transparent:true,opacity:0.72});const m=new THREE.Mesh(geo,mat);m.position.set(-2.19,-3.54,-3.50);m.rotation.set(0.85,-0.11,0.72);m.scale.setScalar(0.53);m.userData={ph:0.32,sp:1.10,rs:0.39};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.80});const m=new THREE.Mesh(geo,mat);m.position.set(13.13,6.82,2.49);m.rotation.set(-0.67,-0.03,-0.57);m.scale.setScalar(0.44);m.userData={ph:0.37,sp:0.60,rs:0.44};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.32});const m=new THREE.Mesh(geo,mat);m.position.set(-6.57,4.55,-1.45);m.rotation.set(-0.15,0.91,0.99);m.scale.setScalar(0.53);m.userData={ph:4.51,sp:0.42,rs:0.19};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xc94d68,metalness:0.12,roughness:0.48,transparent:true,opacity:0.40});const m=new THREE.Mesh(geo,mat);m.position.set(13.12,1.27,-0.58);m.rotation.set(0.50,-0.89,0.17);m.scale.setScalar(0.50);m.userData={ph:5.36,sp:0.43,rs:0.44};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xffb3c7,metalness:0.12,roughness:0.48,transparent:true,opacity:0.48});const m=new THREE.Mesh(geo,mat);m.position.set(-11.76,-5.03,-0.05);m.rotation.set(0.35,-0.53,-0.76);m.scale.setScalar(0.72);m.userData={ph:1.55,sp:0.78,rs:0.31};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xd45672,metalness:0.12,roughness:0.48,transparent:true,opacity:0.56});const m=new THREE.Mesh(geo,mat);m.position.set(-2.26,1.34,-0.77);m.rotation.set(0.87,-0.59,0.43);m.scale.setScalar(0.35);m.userData={ph:2.49,sp:0.84,rs:0.19};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.64});const m=new THREE.Mesh(geo,mat);m.position.set(-5.15,4.03,-5.27);m.rotation.set(-0.08,1.00,0.99);m.scale.setScalar(0.26);m.userData={ph:1.34,sp:0.51,rs:0.43};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.72});const m=new THREE.Mesh(geo,mat);m.position.set(10.66,6.07,-2.30);m.rotation.set(-0.68,0.67,0.41);m.scale.setScalar(0.56);m.userData={ph:6.20,sp:0.82,rs:0.08};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xc94d68,metalness:0.12,roughness:0.48,transparent:true,opacity:0.80});const m=new THREE.Mesh(geo,mat);m.position.set(8.88,-3.21,0.63);m.rotation.set(0.88,-0.73,-0.77);m.scale.setScalar(0.28);m.userData={ph:3.47,sp:0.52,rs:0.30};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xffb3c7,metalness:0.12,roughness:0.48,transparent:true,opacity:0.32});const m=new THREE.Mesh(geo,mat);m.position.set(6.09,-4.74,0.34);m.rotation.set(-0.47,-0.02,0.81);m.scale.setScalar(0.69);m.userData={ph:0.58,sp:0.64,rs:0.18};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xd45672,metalness:0.12,roughness:0.48,transparent:true,opacity:0.40});const m=new THREE.Mesh(geo,mat);m.position.set(-13.90,4.34,0.37);m.rotation.set(-0.48,0.48,0.10);m.scale.setScalar(0.46);m.userData={ph:0.06,sp:0.36,rs:0.41};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xe85d7a,metalness:0.12,roughness:0.48,transparent:true,opacity:0.48});const m=new THREE.Mesh(geo,mat);m.position.set(11.31,0.73,2.35);m.rotation.set(0.17,-0.70,-0.75);m.scale.setScalar(0.39);m.userData={ph:5.65,sp:0.94,rs:0.40};this.scene.add(m);this.hearts.push(m);}
    {const mat=new THREE.MeshStandardMaterial({color:0xf2a0b4,metalness:0.12,roughness:0.48,transparent:true,opacity:0.56});const m=new THREE.Mesh(geo,mat);m.position.set(11.17,-4.64,-3.50);m.rotation.set(-0.79,0.56,0.77);m.scale.setScalar(0.45);m.userData={ph:3.90,sp:0.42,rs:0.42};this.scene.add(m);this.hearts.push(m);}
    }
    _makePetals(THREE){
    {const g=new THREE.PlaneGeometry(0.38,0.51);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.59});const p=new THREE.Mesh(g,m);p.position.set(12.21,-9.50,-0.63);p.userData={fall:0.47,sw:5.85,sp:1.15};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.46);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.34});const p=new THREE.Mesh(g,m);p.position.set(9.20,-7.84,0.72);p.userData={fall:0.97,sw:1.40,sp:1.17};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.27,0.28);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.59});const p=new THREE.Mesh(g,m);p.position.set(-8.72,-9.53,-6.07);p.userData={fall:0.46,sw:5.43,sp:1.36};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.22,0.40);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.40});const p=new THREE.Mesh(g,m);p.position.set(15.40,0.72,1.39);p.userData={fall:0.26,sw:6.09,sp:0.37};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.41,0.27);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.27});const p=new THREE.Mesh(g,m);p.position.set(-2.09,4.57,-4.86);p.userData={fall:0.73,sw:3.21,sp:0.63};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.30,0.27);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.55});const p=new THREE.Mesh(g,m);p.position.set(-15.95,8.51,-2.62);p.userData={fall:0.83,sw:4.66,sp:0.99};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.24,0.20);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.53});const p=new THREE.Mesh(g,m);p.position.set(-5.43,-3.72,0.48);p.userData={fall:0.83,sw:1.89,sp:0.54};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.25,0.32);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.36});const p=new THREE.Mesh(g,m);p.position.set(-11.93,-1.59,1.40);p.userData={fall:0.79,sw:5.67,sp:0.92};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.22,0.37);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.22});const p=new THREE.Mesh(g,m);p.position.set(-6.82,-1.40,-2.20);p.userData={fall:0.77,sw:2.92,sp:0.70};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.20,0.34);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.63});const p=new THREE.Mesh(g,m);p.position.set(9.47,-6.61,-7.15);p.userData={fall:0.64,sw:3.97,sp:0.57};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.37,0.44);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.53});const p=new THREE.Mesh(g,m);p.position.set(-8.81,-6.02,-7.76);p.userData={fall:0.38,sw:2.98,sp:1.21};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.16,0.32);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.51});const p=new THREE.Mesh(g,m);p.position.set(-9.78,3.93,-3.06);p.userData={fall:0.38,sw:4.12,sp:0.16};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.35,0.44);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.27});const p=new THREE.Mesh(g,m);p.position.set(-2.40,-6.48,1.58);p.userData={fall:0.64,sw:0.32,sp:0.46};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.34);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.59});const p=new THREE.Mesh(g,m);p.position.set(5.36,9.76,-2.05);p.userData={fall:1.05,sw:5.60,sp:0.92};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.34,0.35);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.60});const p=new THREE.Mesh(g,m);p.position.set(1.53,7.94,-0.56);p.userData={fall:0.60,sw:1.63,sp:0.46};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.32,0.44);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.46});const p=new THREE.Mesh(g,m);p.position.set(4.06,-4.51,-7.23);p.userData={fall:0.42,sw:1.71,sp:0.55};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.29,0.23);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.33});const p=new THREE.Mesh(g,m);p.position.set(6.21,4.13,-7.36);p.userData={fall:0.54,sw:3.41,sp:0.67};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.20,0.32);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.64});const p=new THREE.Mesh(g,m);p.position.set(2.69,3.91,0.57);p.userData={fall:0.88,sw:2.39,sp:0.16};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.24,0.44);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.61});const p=new THREE.Mesh(g,m);p.position.set(14.51,-1.62,-0.52);p.userData={fall:0.67,sw:3.79,sp:0.43};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.20,0.33);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.23});const p=new THREE.Mesh(g,m);p.position.set(-5.24,3.58,-3.96);p.userData={fall:0.31,sw:2.94,sp:0.31};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.31,0.19);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.40});const p=new THREE.Mesh(g,m);p.position.set(2.06,-9.46,-1.57);p.userData={fall:0.28,sw:2.90,sp:0.21};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.25,0.25);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.37});const p=new THREE.Mesh(g,m);p.position.set(8.36,-2.42,-0.48);p.userData={fall:0.94,sw:1.58,sp:0.25};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.15,0.36);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.68});const p=new THREE.Mesh(g,m);p.position.set(-4.80,3.00,-0.19);p.userData={fall:0.77,sw:4.74,sp:1.34};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.20,0.19);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.29});const p=new THREE.Mesh(g,m);p.position.set(-11.96,3.39,-2.36);p.userData={fall:0.36,sw:4.39,sp:1.11};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.19,0.39);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.56});const p=new THREE.Mesh(g,m);p.position.set(-12.33,6.39,1.65);p.userData={fall:0.25,sw:0.16,sp:0.54};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.33,0.51);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.40});const p=new THREE.Mesh(g,m);p.position.set(6.88,-8.48,-1.09);p.userData={fall:0.75,sw:0.64,sp:1.12};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.38);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.28});const p=new THREE.Mesh(g,m);p.position.set(15.48,5.65,-4.53);p.userData={fall:0.56,sw:2.33,sp:0.78};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.24,0.47);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.60});const p=new THREE.Mesh(g,m);p.position.set(-12.62,9.22,-1.64);p.userData={fall:0.94,sw:4.44,sp:0.69};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.35,0.51);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.34});const p=new THREE.Mesh(g,m);p.position.set(9.86,0.76,-3.17);p.userData={fall:0.56,sw:4.59,sp:0.49};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.46);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.26});const p=new THREE.Mesh(g,m);p.position.set(12.21,-5.12,-3.35);p.userData={fall:0.73,sw:2.38,sp:0.19};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.24);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.32});const p=new THREE.Mesh(g,m);p.position.set(9.53,-3.19,0.80);p.userData={fall:0.82,sw:1.73,sp:0.16};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.41,0.21);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.55});const p=new THREE.Mesh(g,m);p.position.set(-0.37,5.16,-1.09);p.userData={fall:0.76,sw:3.08,sp:1.14};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.17,0.26);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.54});const p=new THREE.Mesh(g,m);p.position.set(-6.20,1.63,-3.27);p.userData={fall:0.65,sw:2.67,sp:1.08};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.23,0.42);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.34});const p=new THREE.Mesh(g,m);p.position.set(-7.96,-7.59,-6.07);p.userData={fall:0.26,sw:3.37,sp:1.10};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.19,0.25);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.44});const p=new THREE.Mesh(g,m);p.position.set(7.19,9.53,-2.75);p.userData={fall:0.42,sw:0.63,sp:0.39};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.20,0.24);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.23});const p=new THREE.Mesh(g,m);p.position.set(1.09,-4.51,1.74);p.userData={fall:0.68,sw:4.38,sp:0.31};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.35);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.62});const p=new THREE.Mesh(g,m);p.position.set(2.37,-0.61,-3.60);p.userData={fall:0.33,sw:0.32,sp:1.33};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.27,0.46);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.40});const p=new THREE.Mesh(g,m);p.position.set(-13.63,2.59,-7.46);p.userData={fall:0.29,sw:3.53,sp:0.53};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.42,0.22);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.57});const p=new THREE.Mesh(g,m);p.position.set(3.40,5.81,-5.74);p.userData={fall:0.65,sw:2.83,sp:0.70};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.38,0.52);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.36});const p=new THREE.Mesh(g,m);p.position.set(3.87,2.19,-0.60);p.userData={fall:1.05,sw:1.30,sp:0.41};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.32,0.23);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.30});const p=new THREE.Mesh(g,m);p.position.set(-13.60,-9.95,-3.49);p.userData={fall:0.71,sw:1.83,sp:0.44};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.34,0.42);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.43});const p=new THREE.Mesh(g,m);p.position.set(6.00,8.48,-0.12);p.userData={fall:0.74,sw:4.15,sp:1.32};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.26,0.37);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.52});const p=new THREE.Mesh(g,m);p.position.set(13.07,6.53,-7.29);p.userData={fall:0.31,sw:1.93,sp:1.09};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.30,0.28);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.28});const p=new THREE.Mesh(g,m);p.position.set(6.04,3.99,1.43);p.userData={fall:0.63,sw:3.10,sp:0.25};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.15,0.33);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.37});const p=new THREE.Mesh(g,m);p.position.set(-7.99,-8.17,1.62);p.userData={fall:0.94,sw:3.61,sp:1.34};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.42,0.41);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.34});const p=new THREE.Mesh(g,m);p.position.set(-14.71,5.13,-3.29);p.userData={fall:0.77,sw:5.75,sp:0.38};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.30,0.40);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.45});const p=new THREE.Mesh(g,m);p.position.set(-13.08,-3.04,-4.67);p.userData={fall:0.79,sw:5.39,sp:0.56};this.scene.add(p);this.petals.push(p);}
    {const g=new THREE.PlaneGeometry(0.33,0.28);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:0.65});const p=new THREE.Mesh(g,m);p.position.set(10.03,1.00,-3.45);p.userData={fall:0.45,sw:2.03,sp:1.36};this.scene.add(p);this.petals.push(p);}
    }
    _makeStars(THREE){const geo=new THREE.OctahedronGeometry(0.11,0);
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.44});const s=new THREE.Mesh(geo,mat);s.position.set(0.58,11.71,-6.45);s.userData={tw:1.92,ph:2.60};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.27});const s=new THREE.Mesh(geo,mat);s.position.set(-5.53,6.15,-6.87);s.userData={tw:2.53,ph:1.28};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.56});const s=new THREE.Mesh(geo,mat);s.position.set(17.11,-1.49,-5.92);s.userData={tw:0.74,ph:6.11};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.61});const s=new THREE.Mesh(geo,mat);s.position.set(-10.43,-8.20,-7.84);s.userData={tw:1.95,ph:0.59};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.91});const s=new THREE.Mesh(geo,mat);s.position.set(16.52,-0.93,-13.47);s.userData={tw:2.73,ph:3.13};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.69});const s=new THREE.Mesh(geo,mat);s.position.set(0.35,-5.44,-4.15);s.userData={tw:3.14,ph:1.53};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.56});const s=new THREE.Mesh(geo,mat);s.position.set(-4.66,10.12,-8.39);s.userData={tw:2.86,ph:5.43};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.34});const s=new THREE.Mesh(geo,mat);s.position.set(11.60,-2.04,-2.85);s.userData={tw:1.82,ph:5.15};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.35});const s=new THREE.Mesh(geo,mat);s.position.set(-8.06,2.09,-2.01);s.userData={tw:1.77,ph:0.93};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.55});const s=new THREE.Mesh(geo,mat);s.position.set(-6.20,1.25,-7.94);s.userData={tw:1.67,ph:2.02};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.27});const s=new THREE.Mesh(geo,mat);s.position.set(7.90,1.72,-11.96);s.userData={tw:2.57,ph:0.27};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.72});const s=new THREE.Mesh(geo,mat);s.position.set(8.21,7.47,-9.98);s.userData={tw:2.26,ph:5.15};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.90});const s=new THREE.Mesh(geo,mat);s.position.set(-0.19,-11.11,-8.47);s.userData={tw:2.05,ph:5.46};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.82});const s=new THREE.Mesh(geo,mat);s.position.set(-2.39,0.62,-9.06);s.userData={tw:2.42,ph:2.57};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.64});const s=new THREE.Mesh(geo,mat);s.position.set(-13.83,-0.73,-2.40);s.userData={tw:1.35,ph:4.35};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.64});const s=new THREE.Mesh(geo,mat);s.position.set(14.07,8.46,-3.83);s.userData={tw:1.46,ph:1.99};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.69});const s=new THREE.Mesh(geo,mat);s.position.set(10.38,8.94,-14.53);s.userData={tw:0.59,ph:3.96};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.86});const s=new THREE.Mesh(geo,mat);s.position.set(19.90,5.92,-9.36);s.userData={tw:0.68,ph:3.98};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.82});const s=new THREE.Mesh(geo,mat);s.position.set(-2.25,4.66,-3.26);s.userData={tw:0.53,ph:5.00};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.35});const s=new THREE.Mesh(geo,mat);s.position.set(-5.01,-8.51,-8.09);s.userData={tw:1.98,ph:4.98};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.26});const s=new THREE.Mesh(geo,mat);s.position.set(-16.84,8.90,-6.94);s.userData={tw:1.07,ph:5.73};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.23});const s=new THREE.Mesh(geo,mat);s.position.set(-1.55,-5.90,-11.68);s.userData={tw:0.43,ph:5.05};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.84});const s=new THREE.Mesh(geo,mat);s.position.set(7.10,-8.21,-9.26);s.userData={tw:1.37,ph:3.69};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.63});const s=new THREE.Mesh(geo,mat);s.position.set(-3.03,-6.00,-4.01);s.userData={tw:0.96,ph:2.42};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.51});const s=new THREE.Mesh(geo,mat);s.position.set(-10.51,1.73,-7.53);s.userData={tw:3.18,ph:1.85};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.90});const s=new THREE.Mesh(geo,mat);s.position.set(6.33,-5.41,-7.64);s.userData={tw:2.32,ph:4.68};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.16});const s=new THREE.Mesh(geo,mat);s.position.set(4.26,-0.08,-3.25);s.userData={tw:1.20,ph:5.02};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.61});const s=new THREE.Mesh(geo,mat);s.position.set(-5.91,3.28,-6.93);s.userData={tw:2.30,ph:4.53};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.65});const s=new THREE.Mesh(geo,mat);s.position.set(13.53,3.08,-3.26);s.userData={tw:2.21,ph:1.94};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.47});const s=new THREE.Mesh(geo,mat);s.position.set(3.18,5.58,-13.83);s.userData={tw:1.23,ph:4.69};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.26});const s=new THREE.Mesh(geo,mat);s.position.set(-14.71,0.95,-2.37);s.userData={tw:1.89,ph:5.74};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.78});const s=new THREE.Mesh(geo,mat);s.position.set(-9.72,7.79,-8.74);s.userData={tw:2.66,ph:4.69};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.39});const s=new THREE.Mesh(geo,mat);s.position.set(-15.39,11.11,-13.17);s.userData={tw:3.11,ph:5.40};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.70});const s=new THREE.Mesh(geo,mat);s.position.set(19.20,11.21,-4.54);s.userData={tw:1.42,ph:4.97};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.13});const s=new THREE.Mesh(geo,mat);s.position.set(1.46,-1.09,-6.25);s.userData={tw:2.28,ph:3.67};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.78});const s=new THREE.Mesh(geo,mat);s.position.set(17.61,-9.40,-11.96);s.userData={tw:0.47,ph:5.55};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.57});const s=new THREE.Mesh(geo,mat);s.position.set(16.61,-6.69,-14.18);s.userData={tw:2.71,ph:5.71};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.36});const s=new THREE.Mesh(geo,mat);s.position.set(-3.67,-8.65,-2.70);s.userData={tw:1.25,ph:3.09};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.20});const s=new THREE.Mesh(geo,mat);s.position.set(15.49,-8.74,-9.10);s.userData={tw:2.28,ph:4.67};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.88});const s=new THREE.Mesh(geo,mat);s.position.set(-3.23,5.81,-12.99);s.userData={tw:1.56,ph:0.62};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.51});const s=new THREE.Mesh(geo,mat);s.position.set(-3.68,10.84,-14.57);s.userData={tw:1.44,ph:2.78};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.88});const s=new THREE.Mesh(geo,mat);s.position.set(14.22,-9.62,-6.09);s.userData={tw:1.92,ph:6.14};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.41});const s=new THREE.Mesh(geo,mat);s.position.set(-4.07,-7.44,-13.41);s.userData={tw:2.77,ph:2.86};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.65});const s=new THREE.Mesh(geo,mat);s.position.set(5.67,2.33,-14.72);s.userData={tw:2.60,ph:1.53};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.22});const s=new THREE.Mesh(geo,mat);s.position.set(2.58,-10.35,-5.05);s.userData={tw:0.98,ph:1.36};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.82});const s=new THREE.Mesh(geo,mat);s.position.set(-6.86,-8.46,-3.29);s.userData={tw:0.41,ph:5.39};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.24});const s=new THREE.Mesh(geo,mat);s.position.set(-14.80,-5.98,-12.73);s.userData={tw:2.25,ph:0.16};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.13});const s=new THREE.Mesh(geo,mat);s.position.set(11.60,-6.29,-10.79);s.userData={tw:0.89,ph:0.33};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.71});const s=new THREE.Mesh(geo,mat);s.position.set(1.04,5.90,-8.81);s.userData={tw:2.58,ph:3.22};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.21});const s=new THREE.Mesh(geo,mat);s.position.set(0.15,10.69,-14.44);s.userData={tw:2.59,ph:5.44};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.54});const s=new THREE.Mesh(geo,mat);s.position.set(-1.68,11.14,-14.21);s.userData={tw:1.74,ph:2.52};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.67});const s=new THREE.Mesh(geo,mat);s.position.set(-0.39,9.83,-14.04);s.userData={tw:0.63,ph:3.82};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.17});const s=new THREE.Mesh(geo,mat);s.position.set(-9.00,3.19,-7.87);s.userData={tw:1.31,ph:6.25};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.54});const s=new THREE.Mesh(geo,mat);s.position.set(-1.85,2.53,-13.71);s.userData={tw:2.36,ph:5.36};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.64});const s=new THREE.Mesh(geo,mat);s.position.set(10.76,5.30,-12.20);s.userData={tw:1.66,ph:1.43};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.39});const s=new THREE.Mesh(geo,mat);s.position.set(-1.86,-2.02,-13.76);s.userData={tw:1.59,ph:4.18};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.42});const s=new THREE.Mesh(geo,mat);s.position.set(-13.89,10.15,-14.13);s.userData={tw:2.73,ph:0.59};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.20});const s=new THREE.Mesh(geo,mat);s.position.set(9.55,7.48,-7.77);s.userData={tw:2.04,ph:3.53};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.38});const s=new THREE.Mesh(geo,mat);s.position.set(-15.11,-3.51,-6.35);s.userData={tw:2.50,ph:5.45};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.70});const s=new THREE.Mesh(geo,mat);s.position.set(18.74,2.41,-10.43);s.userData={tw:2.02,ph:1.34};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.65});const s=new THREE.Mesh(geo,mat);s.position.set(-11.03,-9.40,-4.01);s.userData={tw:1.43,ph:4.79};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.58});const s=new THREE.Mesh(geo,mat);s.position.set(12.29,8.28,-2.33);s.userData={tw:2.69,ph:3.85};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.63});const s=new THREE.Mesh(geo,mat);s.position.set(-18.95,10.30,-4.22);s.userData={tw:1.15,ph:1.13};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.68});const s=new THREE.Mesh(geo,mat);s.position.set(-7.64,-3.84,-14.92);s.userData={tw:2.84,ph:3.56};this.scene.add(s);this.stars.push(s);}
    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.44});const s=new THREE.Mesh(geo,mat);s.position.set(-14.33,3.20,-14.60);s.userData={tw:2.49,ph:1.35};this.scene.add(s);this.stars.push(s);}
    }
    _makeParticles(THREE){const n=950,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-0.5)*42;pos[i*3+1]=(Math.random()-0.5)*26;pos[i*3+2]=(Math.random()-0.5)*22-5;}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:0xffd6e8,size:0.075,transparent:true,opacity:0.52,depthWrite:false});this.particles=new THREE.Points(geo,mat);this.scene.add(this.particles);}
    resize(){if(!this.renderer||!this.camera)return;const w=innerWidth,h=innerHeight;this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.renderer.setSize(w,h,false);}
    _tick(){const THREE=window.THREE;this.raf=requestAnimationFrame(()=>this._tick());const t=this.clock.getElapsedTime();const px=this.mouse.x*0.75,py=this.mouse.y*0.45;this.camera.position.x=lerp(this.camera.position.x,px,0.038);this.camera.position.y=lerp(this.camera.position.y,py,0.038);this.camera.lookAt(0,0,0);this.hearts.forEach(m=>{const u=m.userData;m.position.y+=Math.sin(t*u.sp+u.ph)*0.0032;m.rotation.y+=u.rs*0.01;m.rotation.z+=u.rs*0.006;});this.petals.forEach(p=>{const u=p.userData;p.position.y-=u.fall*0.011;p.position.x+=Math.sin(t+u.sw)*0.0038;p.rotation.z+=u.sp*0.009;if(p.position.y<-12)p.position.y=12;});this.stars.forEach(s=>{const u=s.userData;s.material.opacity=0.22+Math.abs(Math.sin(t*u.tw+u.ph))*0.68;});if(this.particles){this.particles.rotation.y=t*0.018;this.particles.rotation.x=Math.sin(t*0.09)*0.04;}this.renderer.render(this.scene,this.camera);}
    destroy(){cancelAnimationFrame(this.raf);window.removeEventListener('resize',this._resize);}
  }

  const TASK_DEFS = [{"id": "open_envelope", "title": "افتحي الظرف", "desc": "اضغطي على الظرف في البداية"}, {"id": "read_apology", "title": "اقرئي الاعتذار", "desc": "شاهدي رسالة الاعتذار"}, {"id": "view_hero", "title": "البداية", "desc": "تصفحي قسم الترحيب"}, {"id": "view_wrong", "title": "الاعتراف", "desc": "اقرئي قائمة الأخطاء"}, {"id": "discover_memories", "title": "12 ذكرى", "desc": "افتحي 12 بطاقة ذكرى"}, {"id": "light_candles", "title": "5 شموع", "desc": "أشعلي خمس شموع"}, {"id": "view_gallery", "title": "المعرض 3D", "desc": "تصفحي كل شرائح المعرض"}, {"id": "complete_promises", "title": "5 وعود", "desc": "فعّلي جميع الوعود"}, {"id": "click_blessings", "title": "الدعوات", "desc": "اضغطي على كل بطاقات الدعاء"}, {"id": "type_letter", "title": "الرسالة", "desc": "أكملي ظهور الرسالة"}, {"id": "collect_hearts", "title": "10 قلوب", "desc": "اجمعي عشرة قلوب"}, {"id": "view_timeline", "title": "الخط الزمني", "desc": "راجعي كل المحطات"}, {"id": "scroll_sections", "title": "كل الأقسام", "desc": "زوري جميع الأقسام"}, {"id": "listen_music", "title": "الموسيقى", "desc": "استمعي 30 ثانية"}, {"id": "toggle_music", "title": "زر الموسيقى", "desc": "شغّلي أو أوقفي الموسيقى"}, {"id": "open_tasks", "title": "قائمة المهام", "desc": "افتحي الشريط الجانبي"}, {"id": "reach_forgiveness", "title": "قسم المسامحة", "desc": "انتقلي إلى قسم المسامحة"}, {"id": "forgive_button", "title": "المسامحة", "desc": "اضغطي زر «سامحيني»"}, {"id": "read_blessings", "title": "اقرأ الدعاء", "desc": "بقي في قسم الدعاء"}, {"id": "all_complete", "title": "اكتمال الرحلة", "desc": "أكملي المهام العشرين"}];

  class ProgressStore {
    constructor(){this.data=this._load();}
    _default(){return{tasks:{},candlesLit:{},memoriesOpen:{},promisesDone:{},blessingsClicked:{},heartsCollected:0,gallerySeen:{},sectionsVisited:{},letterDone:false,apologyRead:false,musicSeconds:0,envelopeOpen:false,forgiven:false,tasksPanelOpened:false,timelineSeen:{},blessingsRead:false};}
    _load(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return this._default();return Object.assign(this._default(),JSON.parse(raw));}catch(err){return this._default();}}
    save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(this.data));}
    completeTask(id){if(!this.data.tasks[id]){this.data.tasks[id]=true;this.save();return true;}return false;}
    countDone(){return TASK_DEFS.filter(t=>this.data.tasks[t.id]).length;}
  }

  class TaskManager {
    constructor(store,ui){this.store=store;this.ui=ui;}
    complete(id){const def=TASK_DEFS.find(t=>t.id===id);if(!def)return;if(this.store.completeTask(id)){this.ui.toast(def.title);this.ui.updateProgress();this.ui.renderTasks();if(this.store.countDone()>=TASK_DEFS.length)this.ui.showCelebration();else this._checkAll();}}
    _checkAll(){const done=TASK_DEFS.filter(t=>t.id!=='all_complete').every(t=>this.store.data.tasks[t.id]);if(done&&!this.store.data.tasks.all_complete)this.complete('all_complete');}
    isDone(id){return!!this.store.data.tasks[id];}
    markSection(id){if(!this.store.data.sectionsVisited[id]){this.store.data.sectionsVisited[id]=true;this.store.save();}const all=SECTION_IDS.every(s=>this.store.data.sectionsVisited[s]);if(all)this.complete('scroll_sections');}
  }

  class ToastUI{constructor(){this.el=$('taskToast');this.text=$('toastText');this.timer=null;}show(msg){if(!this.el)return;if(this.text)this.text.textContent=msg||'مهمة مكتملة!';this.el.classList.remove('hidden');clearTimeout(this.timer);this.timer=setTimeout(()=>this.el.classList.add('hidden'),3200);}}
  class ProgressUI{constructor(store){this.store=store;this.fill=$('progressFill');this.count=$('progressCount');}update(){const done=this.store.countDone(),total=TASK_DEFS.length,pct=Math.round(done/total*100);if(this.fill)this.fill.style.width=pct+'%';if(this.count)this.count.textContent=done+'/'+total;}}
  class TasksSidebarUI{constructor(store){this.store=store;this.sidebar=$('tasksSidebar');this.list=$('tasksList');}render(){if(!this.list)return;this.list.innerHTML='';TASK_DEFS.forEach((t,i)=>{const li=document.createElement('li');li.className='task-item'+(this.store.data.tasks[t.id]?' done':'');li.innerHTML='<span class="task-num">'+(i+1)+'</span><div class="task-body"><strong>'+t.title+'</strong><p>'+t.desc+'</p></div><span class="task-check">'+(this.store.data.tasks[t.id]?'✓':'○')+'</span>';this.list.appendChild(li);});}toggle(open){if(this.sidebar)this.sidebar.classList.toggle('open',open);}}
  class SectionNavUI{constructor(){this.nav=$('sectionNav');this.dots=[];}build(){if(!this.nav)return;this.nav.innerHTML='';SECTION_IDS.forEach(id=>{const b=document.createElement('button');b.type='button';b.className='nav-dot';b.title=SECTION_LABELS[id]||id;b.dataset.section=id;b.addEventListener('click',()=>{const s=$('section-'+id);if(s)s.scrollIntoView({behavior:'smooth',block:'start'});});this.nav.appendChild(b);this.dots.push(b);});}setActive(id){this.dots.forEach(d=>d.classList.toggle('active',d.dataset.section===id));}}
  class ConfettiSystem{constructor(){this.canvas=document.createElement('canvas');this.canvas.className='confetti-canvas';this.ctx=this.canvas.getContext('2d');this.pieces=[];this.running=false;document.body.appendChild(this.canvas);}resize(){this.canvas.width=innerWidth;this.canvas.height=innerHeight;}burst(n){this.resize();const colors=['#e85d7a','#f5c6d6','#c9956a','#fff0f5','#ffb3c7','#ffd700'];for(let i=0;i<n;i++)this.pieces.push({x:Math.random()*this.canvas.width,y:-20-Math.random()*180,vx:rand(-3,3),vy:rand(2,7),rot:rand(0,6.28),vr:rand(-0.2,0.2),size:rand(6,14),color:colors[i%colors.length],shape:i%3});if(!this.running){this.running=true;this._loop();}}_loop(){const ctx=this.ctx;ctx.clearRect(0,0,this.canvas.width,this.canvas.height);this.pieces.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.05;p.rot+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;if(p.shape===0)ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);else if(p.shape===1){ctx.beginPath();ctx.arc(0,0,p.size/2,0,Math.PI*2);ctx.fill();}else{ctx.beginPath();ctx.moveTo(0,-p.size);ctx.lineTo(p.size,p.size);ctx.lineTo(-p.size,p.size);ctx.closePath();ctx.fill();}ctx.restore();});this.pieces=this.pieces.filter(p=>p.y<this.canvas.height+40);if(this.pieces.length)requestAnimationFrame(()=>this._loop());else this.running=false;}}
  class CelebrationUI{
    constructor(confetti, joySound){
      this.modal=$('celebrationModal');
      this.confetti=confetti;
      this.joy=joySound;
      const c=$('closeCelebration');
      if(c)c.addEventListener('click',()=>this.hide());
    }
    show(){
      if(!this.modal)return;
      this.modal.classList.remove('hidden');
      this.modal.classList.add('joy-burst');
      document.body.classList.add('celebration-active');
      JoyParticles.burst();
      this.confetti.burst(320);
      setTimeout(()=>this.confetti.burst(180),350);
      setTimeout(()=>this.confetti.burst(120),750);
      if(this.joy)this.joy.play().catch(()=>{});
    }
    hide(){
      if(this.modal){
        this.modal.classList.add('hidden');
        this.modal.classList.remove('joy-burst');
        document.body.classList.remove('celebration-active');
      }
    }
  }
  class LoadingScreen{constructor(){this.screen=$('loadingScreen');this.fill=$('loadingFill');this.text=$('loadingText');this.p=0;}run(cb){const msgs=['من قلبي إليكِ يا أمي','نجهّز الذكريات...','نضيء الشموع...','نحضّر الرسالة...','كل شيء من أجلكِ...'];const step=()=>{this.p=Math.min(100,this.p+rand(4,11));if(this.fill)this.fill.style.width=this.p+'%';if(this.text)this.text.textContent=msgs[Math.min(msgs.length-1,Math.floor(this.p/22))];if(this.p>=100)setTimeout(()=>{if(this.screen)this.screen.classList.add('hidden');cb();},450);else setTimeout(step,rand(120,280));};step();}}
  class IntroEnvelope{constructor(tasks,store,onOpen){this.tasks=tasks;this.store=store;this.onOpen=onOpen;this.screen=$('introScreen');this.env=$('envelope3d');this.stars=$('introStars');this._stars();this._bind();} _stars(){if(!this.stars)return;for(let i=0;i<55;i++){const s=document.createElement('span');s.className='intro-star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=Math.random()*3+'s';this.stars.appendChild(s);}}_open(){if(this.env)this.env.classList.add('open');this.store.data.envelopeOpen=true;this.store.save();if(this.onOpen)this.onOpen();setTimeout(()=>{if(this.screen)this.screen.classList.add('hidden');const app=$('mainApp');if(app)app.classList.add('visible');this.tasks.complete('open_envelope');},1100);}_bind(){const h=()=>this._open();if(this.env){this.env.addEventListener('click',h);this.env.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();h();}});}if(this.store.data.envelopeOpen){if(this.screen)this.screen.classList.add('hidden');const app=$('mainApp');if(app)app.classList.add('visible');}}}

  const INTERACTION_HINTS = {
    "hint_0": "تلميحة 0: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_1": "تلميحة 1: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_2": "تلميحة 2: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_3": "تلميحة 3: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_4": "تلميحة 4: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_5": "تلميحة 5: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_6": "تلميحة 6: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_7": "تلميحة 7: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_8": "تلميحة 8: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_9": "تلميحة 9: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_10": "تلميحة 10: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_11": "تلميحة 11: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_12": "تلميحة 12: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_13": "تلميحة 13: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_14": "تلميحة 14: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_15": "تلميحة 15: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_16": "تلميحة 16: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_17": "تلميحة 17: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_18": "تلميحة 18: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_19": "تلميحة 19: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_20": "تلميحة 20: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_21": "تلميحة 21: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_22": "تلميحة 22: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_23": "تلميحة 23: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_24": "تلميحة 24: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_25": "تلميحة 25: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_26": "تلميحة 26: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_27": "تلميحة 27: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_28": "تلميحة 28: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_29": "تلميحة 29: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_30": "تلميحة 30: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_31": "تلميحة 31: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_32": "تلميحة 32: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_33": "تلميحة 33: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_34": "تلميحة 34: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_35": "تلميحة 35: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_36": "تلميحة 36: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_37": "تلميحة 37: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_38": "تلميحة 38: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_39": "تلميحة 39: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_40": "تلميحة 40: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_41": "تلميحة 41: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_42": "تلميحة 42: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_43": "تلميحة 43: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_44": "تلميحة 44: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_45": "تلميحة 45: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_46": "تلميحة 46: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_47": "تلميحة 47: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_48": "تلميحة 48: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_49": "تلميحة 49: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_50": "تلميحة 50: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_51": "تلميحة 51: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_52": "تلميحة 52: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_53": "تلميحة 53: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_54": "تلميحة 54: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_55": "تلميحة 55: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_56": "تلميحة 56: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_57": "تلميحة 57: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_58": "تلميحة 58: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_59": "تلميحة 59: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_60": "تلميحة 60: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_61": "تلميحة 61: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_62": "تلميحة 62: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_63": "تلميحة 63: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_64": "تلميحة 64: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_65": "تلميحة 65: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_66": "تلميحة 66: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_67": "تلميحة 67: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_68": "تلميحة 68: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_69": "تلميحة 69: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_70": "تلميحة 70: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_71": "تلميحة 71: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_72": "تلميحة 72: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_73": "تلميحة 73: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_74": "تلميحة 74: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_75": "تلميحة 75: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_76": "تلميحة 76: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_77": "تلميحة 77: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_78": "تلميحة 78: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_79": "تلميحة 79: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_80": "تلميحة 80: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_81": "تلميحة 81: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_82": "تلميحة 82: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_83": "تلميحة 83: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_84": "تلميحة 84: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_85": "تلميحة 85: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_86": "تلميحة 86: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_87": "تلميحة 87: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_88": "تلميحة 88: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_89": "تلميحة 89: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_90": "تلميحة 90: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_91": "تلميحة 91: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_92": "تلميحة 92: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_93": "تلميحة 93: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_94": "تلميحة 94: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_95": "تلميحة 95: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_96": "تلميحة 96: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_97": "تلميحة 97: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_98": "تلميحة 98: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_99": "تلميحة 99: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_100": "تلميحة 100: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_101": "تلميحة 101: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_102": "تلميحة 102: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_103": "تلميحة 103: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_104": "تلميحة 104: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_105": "تلميحة 105: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_106": "تلميحة 106: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_107": "تلميحة 107: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_108": "تلميحة 108: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_109": "تلميحة 109: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_110": "تلميحة 110: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_111": "تلميحة 111: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_112": "تلميحة 112: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_113": "تلميحة 113: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_114": "تلميحة 114: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_115": "تلميحة 115: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_116": "تلميحة 116: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_117": "تلميحة 117: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_118": "تلميحة 118: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_119": "تلميحة 119: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_120": "تلميحة 120: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_121": "تلميحة 121: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_122": "تلميحة 122: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_123": "تلميحة 123: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_124": "تلميحة 124: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_125": "تلميحة 125: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_126": "تلميحة 126: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_127": "تلميحة 127: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_128": "تلميحة 128: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_129": "تلميحة 129: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_130": "تلميحة 130: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_131": "تلميحة 131: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_132": "تلميحة 132: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_133": "تلميحة 133: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_134": "تلميحة 134: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_135": "تلميحة 135: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_136": "تلميحة 136: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_137": "تلميحة 137: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_138": "تلميحة 138: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_139": "تلميحة 139: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_140": "تلميحة 140: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_141": "تلميحة 141: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_142": "تلميحة 142: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_143": "تلميحة 143: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_144": "تلميحة 144: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_145": "تلميحة 145: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_146": "تلميحة 146: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_147": "تلميحة 147: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_148": "تلميحة 148: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_149": "تلميحة 149: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_150": "تلميحة 150: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_151": "تلميحة 151: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_152": "تلميحة 152: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_153": "تلميحة 153: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_154": "تلميحة 154: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_155": "تلميحة 155: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_156": "تلميحة 156: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_157": "تلميحة 157: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_158": "تلميحة 158: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_159": "تلميحة 159: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_160": "تلميحة 160: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_161": "تلميحة 161: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_162": "تلميحة 162: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_163": "تلميحة 163: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_164": "تلميحة 164: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_165": "تلميحة 165: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_166": "تلميحة 166: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_167": "تلميحة 167: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_168": "تلميحة 168: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_169": "تلميحة 169: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_170": "تلميحة 170: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_171": "تلميحة 171: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_172": "تلميحة 172: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_173": "تلميحة 173: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_174": "تلميحة 174: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_175": "تلميحة 175: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_176": "تلميحة 176: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_177": "تلميحة 177: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_178": "تلميحة 178: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_179": "تلميحة 179: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_180": "تلميحة 180: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_181": "تلميحة 181: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_182": "تلميحة 182: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_183": "تلميحة 183: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_184": "تلميحة 184: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_185": "تلميحة 185: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_186": "تلميحة 186: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_187": "تلميحة 187: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_188": "تلميحة 188: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_189": "تلميحة 189: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_190": "تلميحة 190: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_191": "تلميحة 191: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_192": "تلميحة 192: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_193": "تلميحة 193: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_194": "تلميحة 194: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_195": "تلميحة 195: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_196": "تلميحة 196: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_197": "تلميحة 197: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_198": "تلميحة 198: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_199": "تلميحة 199: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_200": "تلميحة 200: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_201": "تلميحة 201: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_202": "تلميحة 202: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_203": "تلميحة 203: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_204": "تلميحة 204: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_205": "تلميحة 205: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_206": "تلميحة 206: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_207": "تلميحة 207: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_208": "تلميحة 208: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_209": "تلميحة 209: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_210": "تلميحة 210: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_211": "تلميحة 211: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_212": "تلميحة 212: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_213": "تلميحة 213: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_214": "تلميحة 214: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_215": "تلميحة 215: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_216": "تلميحة 216: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_217": "تلميحة 217: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_218": "تلميحة 218: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_219": "تلميحة 219: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_220": "تلميحة 220: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_221": "تلميحة 221: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_222": "تلميحة 222: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_223": "تلميحة 223: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_224": "تلميحة 224: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_225": "تلميحة 225: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_226": "تلميحة 226: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_227": "تلميحة 227: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_228": "تلميحة 228: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_229": "تلميحة 229: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_230": "تلميحة 230: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_231": "تلميحة 231: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_232": "تلميحة 232: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_233": "تلميحة 233: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_234": "تلميحة 234: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_235": "تلميحة 235: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_236": "تلميحة 236: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_237": "تلميحة 237: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_238": "تلميحة 238: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_239": "تلميحة 239: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_240": "تلميحة 240: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_241": "تلميحة 241: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_242": "تلميحة 242: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_243": "تلميحة 243: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_244": "تلميحة 244: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_245": "تلميحة 245: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_246": "تلميحة 246: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_247": "تلميحة 247: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_248": "تلميحة 248: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_249": "تلميحة 249: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_250": "تلميحة 250: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_251": "تلميحة 251: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_252": "تلميحة 252: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_253": "تلميحة 253: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_254": "تلميحة 254: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_255": "تلميحة 255: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_256": "تلميحة 256: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_257": "تلميحة 257: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_258": "تلميحة 258: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_259": "تلميحة 259: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_260": "تلميحة 260: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_261": "تلميحة 261: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_262": "تلميحة 262: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_263": "تلميحة 263: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_264": "تلميحة 264: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_265": "تلميحة 265: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_266": "تلميحة 266: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_267": "تلميحة 267: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_268": "تلميحة 268: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_269": "تلميحة 269: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_270": "تلميحة 270: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_271": "تلميحة 271: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_272": "تلميحة 272: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_273": "تلميحة 273: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_274": "تلميحة 274: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_275": "تلميحة 275: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_276": "تلميحة 276: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_277": "تلميحة 277: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_278": "تلميحة 278: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_279": "تلميحة 279: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_280": "تلميحة 280: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_281": "تلميحة 281: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_282": "تلميحة 282: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_283": "تلميحة 283: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_284": "تلميحة 284: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_285": "تلميحة 285: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_286": "تلميحة 286: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_287": "تلميحة 287: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_288": "تلميحة 288: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_289": "تلميحة 289: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_290": "تلميحة 290: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_291": "تلميحة 291: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_292": "تلميحة 292: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_293": "تلميحة 293: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_294": "تلميحة 294: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_295": "تلميحة 295: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_296": "تلميحة 296: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_297": "تلميحة 297: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_298": "تلميحة 298: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_299": "تلميحة 299: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_300": "تلميحة 300: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_301": "تلميحة 301: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_302": "تلميحة 302: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_303": "تلميحة 303: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_304": "تلميحة 304: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_305": "تلميحة 305: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_306": "تلميحة 306: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_307": "تلميحة 307: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_308": "تلميحة 308: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_309": "تلميحة 309: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_310": "تلميحة 310: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_311": "تلميحة 311: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_312": "تلميحة 312: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_313": "تلميحة 313: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_314": "تلميحة 314: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_315": "تلميحة 315: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_316": "تلميحة 316: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_317": "تلميحة 317: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_318": "تلميحة 318: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_319": "تلميحة 319: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_320": "تلميحة 320: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_321": "تلميحة 321: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_322": "تلميحة 322: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_323": "تلميحة 323: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_324": "تلميحة 324: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_325": "تلميحة 325: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_326": "تلميحة 326: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_327": "تلميحة 327: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_328": "تلميحة 328: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_329": "تلميحة 329: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_330": "تلميحة 330: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_331": "تلميحة 331: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_332": "تلميحة 332: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_333": "تلميحة 333: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_334": "تلميحة 334: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_335": "تلميحة 335: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_336": "تلميحة 336: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_337": "تلميحة 337: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_338": "تلميحة 338: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_339": "تلميحة 339: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_340": "تلميحة 340: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_341": "تلميحة 341: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_342": "تلميحة 342: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_343": "تلميحة 343: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_344": "تلميحة 344: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_345": "تلميحة 345: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_346": "تلميحة 346: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_347": "تلميحة 347: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_348": "تلميحة 348: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_349": "تلميحة 349: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_350": "تلميحة 350: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_351": "تلميحة 351: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_352": "تلميحة 352: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_353": "تلميحة 353: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_354": "تلميحة 354: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_355": "تلميحة 355: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_356": "تلميحة 356: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_357": "تلميحة 357: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_358": "تلميحة 358: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_359": "تلميحة 359: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_360": "تلميحة 360: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_361": "تلميحة 361: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_362": "تلميحة 362: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_363": "تلميحة 363: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_364": "تلميحة 364: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_365": "تلميحة 365: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_366": "تلميحة 366: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_367": "تلميحة 367: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_368": "تلميحة 368: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_369": "تلميحة 369: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_370": "تلميحة 370: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_371": "تلميحة 371: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_372": "تلميحة 372: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_373": "تلميحة 373: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_374": "تلميحة 374: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_375": "تلميحة 375: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_376": "تلميحة 376: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_377": "تلميحة 377: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_378": "تلميحة 378: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_379": "تلميحة 379: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_380": "تلميحة 380: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_381": "تلميحة 381: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_382": "تلميحة 382: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_383": "تلميحة 383: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_384": "تلميحة 384: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_385": "تلميحة 385: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_386": "تلميحة 386: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_387": "تلميحة 387: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_388": "تلميحة 388: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_389": "تلميحة 389: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_390": "تلميحة 390: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_391": "تلميحة 391: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_392": "تلميحة 392: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_393": "تلميحة 393: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_394": "تلميحة 394: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_395": "تلميحة 395: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_396": "تلميحة 396: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_397": "تلميحة 397: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_398": "تلميحة 398: اكملي المهام لفتح كل أسرار الرسالة",
    "hint_399": "تلميحة 399: اكملي المهام لفتح كل أسرار الرسالة",
  };
  const SCENE_HELPERS = {
    ease0: (t) => t * t * (1 / 10),
    ease1: (t) => t * t * (2 / 10),
    ease2: (t) => t * t * (3 / 10),
    ease3: (t) => t * t * (4 / 10),
    ease4: (t) => t * t * (5 / 10),
    ease5: (t) => t * t * (6 / 10),
    ease6: (t) => t * t * (7 / 10),
    ease7: (t) => t * t * (8 / 10),
    ease8: (t) => t * t * (9 / 10),
    ease9: (t) => t * t * (10 / 10),
    ease10: (t) => t * t * (1 / 10),
    ease11: (t) => t * t * (2 / 10),
    ease12: (t) => t * t * (3 / 10),
    ease13: (t) => t * t * (4 / 10),
    ease14: (t) => t * t * (5 / 10),
    ease15: (t) => t * t * (6 / 10),
    ease16: (t) => t * t * (7 / 10),
    ease17: (t) => t * t * (8 / 10),
    ease18: (t) => t * t * (9 / 10),
    ease19: (t) => t * t * (10 / 10),
    ease20: (t) => t * t * (1 / 10),
    ease21: (t) => t * t * (2 / 10),
    ease22: (t) => t * t * (3 / 10),
    ease23: (t) => t * t * (4 / 10),
    ease24: (t) => t * t * (5 / 10),
    ease25: (t) => t * t * (6 / 10),
    ease26: (t) => t * t * (7 / 10),
    ease27: (t) => t * t * (8 / 10),
    ease28: (t) => t * t * (9 / 10),
    ease29: (t) => t * t * (10 / 10),
    ease30: (t) => t * t * (1 / 10),
    ease31: (t) => t * t * (2 / 10),
    ease32: (t) => t * t * (3 / 10),
    ease33: (t) => t * t * (4 / 10),
    ease34: (t) => t * t * (5 / 10),
    ease35: (t) => t * t * (6 / 10),
    ease36: (t) => t * t * (7 / 10),
    ease37: (t) => t * t * (8 / 10),
    ease38: (t) => t * t * (9 / 10),
    ease39: (t) => t * t * (10 / 10),
    ease40: (t) => t * t * (1 / 10),
    ease41: (t) => t * t * (2 / 10),
    ease42: (t) => t * t * (3 / 10),
    ease43: (t) => t * t * (4 / 10),
    ease44: (t) => t * t * (5 / 10),
    ease45: (t) => t * t * (6 / 10),
    ease46: (t) => t * t * (7 / 10),
    ease47: (t) => t * t * (8 / 10),
    ease48: (t) => t * t * (9 / 10),
    ease49: (t) => t * t * (10 / 10),
    ease50: (t) => t * t * (1 / 10),
    ease51: (t) => t * t * (2 / 10),
    ease52: (t) => t * t * (3 / 10),
    ease53: (t) => t * t * (4 / 10),
    ease54: (t) => t * t * (5 / 10),
    ease55: (t) => t * t * (6 / 10),
    ease56: (t) => t * t * (7 / 10),
    ease57: (t) => t * t * (8 / 10),
    ease58: (t) => t * t * (9 / 10),
    ease59: (t) => t * t * (10 / 10),
    ease60: (t) => t * t * (1 / 10),
    ease61: (t) => t * t * (2 / 10),
    ease62: (t) => t * t * (3 / 10),
    ease63: (t) => t * t * (4 / 10),
    ease64: (t) => t * t * (5 / 10),
    ease65: (t) => t * t * (6 / 10),
    ease66: (t) => t * t * (7 / 10),
    ease67: (t) => t * t * (8 / 10),
    ease68: (t) => t * t * (9 / 10),
    ease69: (t) => t * t * (10 / 10),
    ease70: (t) => t * t * (1 / 10),
    ease71: (t) => t * t * (2 / 10),
    ease72: (t) => t * t * (3 / 10),
    ease73: (t) => t * t * (4 / 10),
    ease74: (t) => t * t * (5 / 10),
    ease75: (t) => t * t * (6 / 10),
    ease76: (t) => t * t * (7 / 10),
    ease77: (t) => t * t * (8 / 10),
    ease78: (t) => t * t * (9 / 10),
    ease79: (t) => t * t * (10 / 10),
    ease80: (t) => t * t * (1 / 10),
    ease81: (t) => t * t * (2 / 10),
    ease82: (t) => t * t * (3 / 10),
    ease83: (t) => t * t * (4 / 10),
    ease84: (t) => t * t * (5 / 10),
    ease85: (t) => t * t * (6 / 10),
    ease86: (t) => t * t * (7 / 10),
    ease87: (t) => t * t * (8 / 10),
    ease88: (t) => t * t * (9 / 10),
    ease89: (t) => t * t * (10 / 10),
    ease90: (t) => t * t * (1 / 10),
    ease91: (t) => t * t * (2 / 10),
    ease92: (t) => t * t * (3 / 10),
    ease93: (t) => t * t * (4 / 10),
    ease94: (t) => t * t * (5 / 10),
    ease95: (t) => t * t * (6 / 10),
    ease96: (t) => t * t * (7 / 10),
    ease97: (t) => t * t * (8 / 10),
    ease98: (t) => t * t * (9 / 10),
    ease99: (t) => t * t * (10 / 10),
    ease100: (t) => t * t * (1 / 10),
    ease101: (t) => t * t * (2 / 10),
    ease102: (t) => t * t * (3 / 10),
    ease103: (t) => t * t * (4 / 10),
    ease104: (t) => t * t * (5 / 10),
    ease105: (t) => t * t * (6 / 10),
    ease106: (t) => t * t * (7 / 10),
    ease107: (t) => t * t * (8 / 10),
    ease108: (t) => t * t * (9 / 10),
    ease109: (t) => t * t * (10 / 10),
    ease110: (t) => t * t * (1 / 10),
    ease111: (t) => t * t * (2 / 10),
    ease112: (t) => t * t * (3 / 10),
    ease113: (t) => t * t * (4 / 10),
    ease114: (t) => t * t * (5 / 10),
    ease115: (t) => t * t * (6 / 10),
    ease116: (t) => t * t * (7 / 10),
    ease117: (t) => t * t * (8 / 10),
    ease118: (t) => t * t * (9 / 10),
    ease119: (t) => t * t * (10 / 10),
    ease120: (t) => t * t * (1 / 10),
    ease121: (t) => t * t * (2 / 10),
    ease122: (t) => t * t * (3 / 10),
    ease123: (t) => t * t * (4 / 10),
    ease124: (t) => t * t * (5 / 10),
    ease125: (t) => t * t * (6 / 10),
    ease126: (t) => t * t * (7 / 10),
    ease127: (t) => t * t * (8 / 10),
    ease128: (t) => t * t * (9 / 10),
    ease129: (t) => t * t * (10 / 10),
    ease130: (t) => t * t * (1 / 10),
    ease131: (t) => t * t * (2 / 10),
    ease132: (t) => t * t * (3 / 10),
    ease133: (t) => t * t * (4 / 10),
    ease134: (t) => t * t * (5 / 10),
    ease135: (t) => t * t * (6 / 10),
    ease136: (t) => t * t * (7 / 10),
    ease137: (t) => t * t * (8 / 10),
    ease138: (t) => t * t * (9 / 10),
    ease139: (t) => t * t * (10 / 10),
    ease140: (t) => t * t * (1 / 10),
    ease141: (t) => t * t * (2 / 10),
    ease142: (t) => t * t * (3 / 10),
    ease143: (t) => t * t * (4 / 10),
    ease144: (t) => t * t * (5 / 10),
    ease145: (t) => t * t * (6 / 10),
    ease146: (t) => t * t * (7 / 10),
    ease147: (t) => t * t * (8 / 10),
    ease148: (t) => t * t * (9 / 10),
    ease149: (t) => t * t * (10 / 10),
    ease150: (t) => t * t * (1 / 10),
    ease151: (t) => t * t * (2 / 10),
    ease152: (t) => t * t * (3 / 10),
    ease153: (t) => t * t * (4 / 10),
    ease154: (t) => t * t * (5 / 10),
    ease155: (t) => t * t * (6 / 10),
    ease156: (t) => t * t * (7 / 10),
    ease157: (t) => t * t * (8 / 10),
    ease158: (t) => t * t * (9 / 10),
    ease159: (t) => t * t * (10 / 10),
    ease160: (t) => t * t * (1 / 10),
    ease161: (t) => t * t * (2 / 10),
    ease162: (t) => t * t * (3 / 10),
    ease163: (t) => t * t * (4 / 10),
    ease164: (t) => t * t * (5 / 10),
    ease165: (t) => t * t * (6 / 10),
    ease166: (t) => t * t * (7 / 10),
    ease167: (t) => t * t * (8 / 10),
    ease168: (t) => t * t * (9 / 10),
    ease169: (t) => t * t * (10 / 10),
    ease170: (t) => t * t * (1 / 10),
    ease171: (t) => t * t * (2 / 10),
    ease172: (t) => t * t * (3 / 10),
    ease173: (t) => t * t * (4 / 10),
    ease174: (t) => t * t * (5 / 10),
    ease175: (t) => t * t * (6 / 10),
    ease176: (t) => t * t * (7 / 10),
    ease177: (t) => t * t * (8 / 10),
    ease178: (t) => t * t * (9 / 10),
    ease179: (t) => t * t * (10 / 10),
    ease180: (t) => t * t * (1 / 10),
    ease181: (t) => t * t * (2 / 10),
    ease182: (t) => t * t * (3 / 10),
    ease183: (t) => t * t * (4 / 10),
    ease184: (t) => t * t * (5 / 10),
    ease185: (t) => t * t * (6 / 10),
    ease186: (t) => t * t * (7 / 10),
    ease187: (t) => t * t * (8 / 10),
    ease188: (t) => t * t * (9 / 10),
    ease189: (t) => t * t * (10 / 10),
    ease190: (t) => t * t * (1 / 10),
    ease191: (t) => t * t * (2 / 10),
    ease192: (t) => t * t * (3 / 10),
    ease193: (t) => t * t * (4 / 10),
    ease194: (t) => t * t * (5 / 10),
    ease195: (t) => t * t * (6 / 10),
    ease196: (t) => t * t * (7 / 10),
    ease197: (t) => t * t * (8 / 10),
    ease198: (t) => t * t * (9 / 10),
    ease199: (t) => t * t * (10 / 10),
  };

  const APOLOGY_LINES = [
    'أمي الحبيبة، أعلم أنني أزعجتكِ وأحزنتكِ.',
    'أنا آسف من أعماق قلبي — لم يكن قصدي أن أؤذيكِ أبداً.',
    'أنتِ أغلى ما في حياتي، وأحبكِ أكثر من أي شيء.',
    'أرجوكِ تقبلي اعتذاري وامنحيني فرصة أُثبت أنني تغيّرت.',
    '«الجنة تحت أقدام الأمهات» — وأنتِ جنتي على الأرض.'
  ];

  const WRONG_ITEMS_DATA = [
    { icon: '💔', text: 'أعلم أن كلامي آلمكِ — آسف من قلبي' },
    { icon: '🙏', text: 'لم أُقدّر صبركِ عليّ كما يستحق' },
    { icon: '😢', text: 'أحزنتكِ وأنا لا أستطيع تحمّل ذلك' },
    { icon: '🌙', text: 'تجاهلت نصيحتكِ وندمتُ كثيراً' },
    { icon: '💬', text: 'لم أكن لطيفاً في كلامي معكِ' },
    { icon: '😔', text: 'أخطأتُ ولا أبحث عن أعذار' },
    { icon: '❤️', text: 'أرى الآن كم أنتِ ثمينة في حياتي' },
    { icon: '⏳', text: 'أتمنى لو أستطيع إرجاع الوقت' }
  ];

  const MEMORIES_STATIC = [
    { icon: '🍲', title: 'طعامكِ الدافئ', text: 'أينما كنت، طعم بيتكِ يذكرني بحبكِ' },
    { icon: '🤲', title: 'دعواتكِ', text: 'دعواتكِ في الليل قبل النوم كانت درعي' },
    { icon: '💬', title: 'نصائحكِ', text: 'نصائحكِ التي أدركتُ لاحقاً أنها ذهب' },
    { icon: '🫂', title: 'عناقكِ', text: 'عناقكِ يمحو كل تعب في الدنيا' },
    { icon: '🌙', title: 'سهركِ', text: 'سهرتِ من أجلي وأنا لا أستحق' },
    { icon: '☀️', title: 'صباحكِ', text: 'صوتكِ صباحاً كان أجمل بداية لليوم' },
    { icon: '🧵', title: 'اهتمامكِ', text: 'كل تفصيلة صغيرة لم تنسيها عني' },
    { icon: '💊', title: 'قلقكِ', text: 'قلقكِ عليّ كان من أعمق أنواع الحب' },
    { icon: '📞', title: 'اتصالاتكِ', text: 'اتصالكِ البسيط يغيّر يومي كله' },
    { icon: '🎂', title: 'أعيادكِ', text: 'حفلاتكِ لي ولو بدون مناسبة' },
    { icon: '🌧️', title: 'حضنكِ', text: 'حضنكِ في أصعب اللحظات كان ملجأي' },
    { icon: '📖', title: 'قصصكِ', text: 'قصصكِ قبل النوم صنعت طفولتي' }
  ];

  const GALLERY_DATA = [
    { emoji: '🏠', title: 'البيت', caption: 'بيتكِ كان ولا يزال ملاذي الآمن' },
    { emoji: '🍲', title: 'المطبخ', caption: 'رائحة طعامكِ تفتح باب الذكريات' },
    { emoji: '🌙', title: 'الليل', caption: 'دعواتكِ قبل النوم كانت درعي' },
    { emoji: '☀️', title: 'الصباح', caption: 'صوتكِ أول ما أسمعه في يومي' },
    { emoji: '🎓', title: 'النجاح', caption: 'فرحتِ بي أكثر مما فرحتُ بنفسي' },
    { emoji: '💐', title: 'الحب', caption: 'حبكِ لا يُقارن بأي شيء في الدنيا' },
    { emoji: '🤲', title: 'الدعاء', caption: 'دعواتكِ أثمن من كل الذهب' },
    { emoji: '❤️', title: 'اليوم', caption: 'أريد أن أصالحكِ وأُثبت حبي' }
  ];

  const PROMISES_DATA = [
    'سأستمع لكِ أكثر ولن أقاطعكِ',
    'سأكون لطيفاً في كلامي معكِ دائماً',
    'سأقدّر كل ما تفعلينه ولا أتجاهله',
    'سأكون ابناً/ابنةً تفتخرين بها — بإذن الله',
    'لن أكرر الخطأ الذي أزعجكِ — أعدكِ'
  ];

  const BLESSINGS_DATA = [
    'اللهم بارك لأمي في عمرها وصحتها',
    'اللهم اجعلها سعيدة كل يوم',
    'اللهم احفظها وارضَ عنها',
    'اللهم أدخلها الجنة بغير حساب',
    'اللهم اجعلني براً بها في حياتها',
    'اللهم اغفر لها ولوالديّ',
    'اللهم ارزقها السكينة في قلبها',
    'اللهم لا تحرمني من برها'
  ];

  const LETTER_TEXT = `أمي الغالية،

هذه رسالة من قلب مليء بالندم والحب.
أعلم أنني أخطأت، وأعلم أنكِ تستحقين الأفضل.
أرجوكِ من كل قلبي أن تسامحيني.

أنتِ أول حب في حياتي، وأنتِ آخر من أريد أن أحزنه.
سأعمل جاهداً لأكون أفضل — من أجلكِ.

أحبكِ يا أمي — إلى الأبد 💐`;

  const TIMELINE_DATA = [
    { icon: '👶', title: 'يوم ولادتي', desc: 'أول يوم رأيتكِ فيه — بدأ حبي لكِ' },
    { icon: '🎒', title: 'أول يوم مدرسة', desc: 'بكيتِ وأنا بكيت — لأنكِ بكيتِ' },
    { icon: '🎓', title: 'تخرجي', desc: 'فرحتِ بي أكثر مما فرحتُ بنفسي' },
    { icon: '💼', title: 'أول عمل', desc: 'دعوتِ لي وقلتِ فخورين فيك' },
    { icon: '🏠', title: 'كل يوم', desc: 'بيتكِ كان ولا يزال ملاذي' },
    { icon: '❤️', title: 'اليوم', desc: 'أريد أن أصالحكِ وأُثبت حبي' }
  ];

  class SectionContentBuilder {
    constructor(app) { this.app = app; }
    mount(id, html) { const el = $('body-' + id); if (el) el.innerHTML = html; }
    buildAll() {
      this.buildHero();
      this.buildApology();
      this.buildWrong();
      this.buildMemories();
      this.buildCandles();
      this.buildGallery();
      this.buildPromises();
      this.buildBlessings();
      this.buildLetter();
      this.buildHearts();
      this.buildTimeline();
      this.buildForgiveness();
    }
    buildHero() {
      this.mount('hero', '<div class="hero-block"><div class="hero-avatar">👩‍👧</div><p class="hero-text">مرحباً يا أمي الغالية، هذه رحلة من الاعتذار والحب والذكريات.</p><button type="button" class="btn-soft" id="heroGo">ابدئي الرحلة ↓</button></div>');
      const btn = $('heroGo');
      if (btn) btn.addEventListener('click', () => {
        const s = $('section-apology');
        if (s) s.scrollIntoView({ behavior: 'smooth' });
        this.app.tasks.complete('view_hero');
      });
    }
    buildApology() {
      this.mount('apology',
        '<div class="speech-bar">' +
        '<button type="button" class="btn-speak" id="speakApology">🔊 استمعي للاعتذار بصوت واضح</button>' +
        '<button type="button" class="btn-speak-alt" id="showAllApology">📖 اعرضي النص كاملاً</button>' +
        '</div>' +
        '<div class="apology-box clear-text-box"><div id="apologyOut"></div><span class="typing-cursor" id="apologyCur">|</span></div>');
      $('speakApology')?.addEventListener('click', () => {
        const text = APOLOGY_LINES.join(' ');
        if (this.app.voice.speak(text)) this.app.toast.show('جاري قراءة الاعتذار...');
        else this.app.toast.show('الصوت غير متاح — اقرئي النص على الشاشة');
      });
      $('showAllApology')?.addEventListener('click', () => {
        const box = $('apologyOut');
        const cur = $('apologyCur');
        if (box) box.innerHTML = APOLOGY_LINES.map(l => '<p class="clear-line">' + l + '</p>').join('');
        if (cur) cur.style.display = 'none';
        this.app.store.data.apologyRead = true;
        this.app.store.save();
        this.app.tasks.complete('read_apology');
      });
      this._typeApology();
    }
    _typeApology() {
      const box = $('apologyOut');
      const cur = $('apologyCur');
      const store = this.app.store;
      let li = 0, ch = 0;
      const step = () => {
        if (li >= APOLOGY_LINES.length) {
          if (cur) cur.style.display = 'none';
          store.data.apologyRead = true;
          store.save();
          this.app.tasks.complete('read_apology');
          return;
        }
        const line = APOLOGY_LINES[li];
        if (ch <= line.length) {
          box.innerHTML = APOLOGY_LINES.slice(0, li).map(l => '<p>' + l + '</p>').join('') + '<p>' + line.slice(0, ch) + '</p>';
          ch++;
          setTimeout(step, 75 + Math.random() * 55);
        } else { li++; ch = 0; setTimeout(step, 500); }
      };
      if (store.data.apologyRead) {
        box.innerHTML = APOLOGY_LINES.map(l => '<p>' + l + '</p>').join('');
        if (cur) cur.style.display = 'none';
        return;
      }
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { obs.disconnect(); step(); } });
      }, { threshold: 0.35 });
      const sec = $('section-apology');
      if (sec) obs.observe(sec);
    }
    buildWrong() {
      const html = '<ul class="wrong-list">' + WRONG_ITEMS_DATA.map((it, i) => '<li class="wrong-row" data-i="' + i + '"><span>' + it.icon + '</span><p>' + it.text + '</p></li>').join('') + '</ul>';
      this.mount('wrong', html);
      const sec = $('section-wrong');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { this.app.tasks.complete('view_wrong'); obs.disconnect(); } });
      }, { threshold: 0.4 });
      if (sec) obs.observe(sec);
    }
    buildMemories() {
      const cards = MEMORIES_STATIC.map((m, i) =>
        '<button type="button" class="memory-card" data-mem="' + i + '">' +
        '<span class="mem-done-badge hidden">✓</span>' +
        '<span class="mem-icon">' + m.icon + '</span><h4>' + m.title + '</h4>' +
        '<p class="mem-preview">' + m.text.slice(0, 28) + '...</p>' +
        '<p class="mem-full hidden">' + m.text + '</p></button>'
      ).join('');
      this.mount('memories',
        '<p class="interact-hint">👆 اضغطي على كل بطاقة لاكتشاف الذكرى</p>' +
        '<div class="memories-grid" id="memGrid">' + cards + '</div><p class="mem-counter" id="memCounter">0 / 12 ذكرى</p>');
      const grid = $('memGrid');
      const counter = $('memCounter');
      const store = this.app.store;
      const refresh = () => {
        const n = Object.keys(store.data.memoriesOpen).length;
        if (counter) counter.textContent = n + ' / 12 ذكرى';
        $$('.memory-card', grid).forEach(c => {
          const open = !!store.data.memoriesOpen[c.dataset.mem];
          c.classList.toggle('open', open);
          c.classList.toggle('discovered', open);
          c.querySelector('.mem-done-badge')?.classList.toggle('hidden', !open);
          if (open) {
            c.querySelector('.mem-preview')?.classList.add('hidden');
            c.querySelector('.mem-full')?.classList.remove('hidden');
          }
        });
        if (n >= 12) this.app.tasks.complete('discover_memories');
      };
      refresh();
      if (grid) {
        grid.addEventListener('click', (e) => {
          const card = e.target.closest('.memory-card');
          if (!card || card.classList.contains('open')) return;
          const id = card.dataset.mem;
          card.classList.add('open', 'just-opened');
          card.querySelector('.mem-preview')?.classList.add('hidden');
          card.querySelector('.mem-full')?.classList.remove('hidden');
          card.querySelector('.mem-done-badge')?.classList.remove('hidden');
          setTimeout(() => card.classList.remove('just-opened'), 600);
          if (!store.data.memoriesOpen[id]) {
            store.data.memoriesOpen[id] = true;
            store.save();
            refresh();
            InteractionFX.ripple(card, e);
            this.app.toast.show('🌹 ذكرى جديدة!');
          }
        });
      }
    }
    buildCandles() {
      const candles = [1, 2, 3, 4, 5].map(i => '<button type="button" class="candle" data-c="' + i + '" aria-label="شمعة ' + i + '"><span class="candle-body"></span><span class="candle-flame hidden"></span></button>').join('');
      this.mount('candles', '<div class="candles-row" id="candlesRow">' + candles + '</div><p class="candle-msg" id="candleMsg">اضغطي على الشموع لإشعالها</p>');
      const row = $('candlesRow');
      const msg = $('candleMsg');
      const store = this.app.store;
      const msgs = ['دعاء من القلب...', 'نور المحبة...', 'سكينة ودفء...', 'شكراً يا أمي...', 'أحبكِ للأبد...'];
      const lit = () => Object.keys(store.data.candlesLit).length;
      const sync = () => {
        $$('.candle', row).forEach(c => {
          const id = c.dataset.c;
          if (store.data.candlesLit[id]) { c.classList.add('lit'); c.querySelector('.candle-flame')?.classList.remove('hidden'); }
        });
        if (lit() >= 5) this.app.tasks.complete('light_candles');
      };
      sync();
      if (row) row.addEventListener('click', (e) => {
        const c = e.target.closest('.candle');
        if (!c || c.classList.contains('lit')) return;
        const id = c.dataset.c;
        c.classList.add('lit', 'just-lit');
        c.querySelector('.candle-flame')?.classList.remove('hidden');
        store.data.candlesLit[id] = true;
        store.save();
        if (msg) msg.textContent = msgs[lit() - 1] || '';
        sync();
        InteractionFX.ripple(c, e);
        InteractionFX.pop(c);
        this.app.toast.show('🕯️ شمعة مُضاءة!');
        setTimeout(() => c.classList.remove('just-lit'), 700);
      });
    }
    buildGallery() {
      const slides = GALLERY_DATA.map((g, i) => '<div class="gallery-slide' + (i === 0 ? ' active' : '') + '" data-g="' + i + '" style="--rot:' + (i * 28) + 'deg"><div class="slide-card"><span class="slide-emoji">' + g.emoji + '</span><h4>' + g.title + '</h4><p>' + g.caption + '</p></div></div>').join('');
      this.mount('gallery', '<div class="gallery-3d" id="gallery3d"><div class="gallery-track" id="galleryTrack">' + slides + '</div><div class="gallery-controls"><button type="button" id="galPrev">‹</button><button type="button" id="galNext">›</button></div><p class="gallery-index" id="galIndex">1 / ' + GALLERY_DATA.length + '</p></div>');
      const track = $('galleryTrack');
      const indexEl = $('galIndex');
      const store = this.app.store;
      let idx = 0;
      const render = () => {
        $$('.gallery-slide', track).forEach((s, i) => {
          s.classList.toggle('active', i === idx);
          s.style.transform = 'rotateY(' + ((i - idx) * 32) + 'deg) translateZ(140px)';
        });
        if (indexEl) indexEl.textContent = (idx + 1) + ' / ' + GALLERY_DATA.length;
        store.data.gallerySeen[idx] = true;
        store.save();
        if (Object.keys(store.data.gallerySeen).length >= GALLERY_DATA.length) this.app.tasks.complete('view_gallery');
      };
      render();
      $('galNext')?.addEventListener('click', () => { idx = (idx + 1) % GALLERY_DATA.length; render(); });
      $('galPrev')?.addEventListener('click', () => { idx = (idx - 1 + GALLERY_DATA.length) % GALLERY_DATA.length; render(); });
      let dragX = 0;
      track?.addEventListener('pointerdown', (e) => { dragX = e.clientX; track.setPointerCapture(e.pointerId); });
      track?.addEventListener('pointerup', (e) => {
        const dx = e.clientX - dragX;
        if (dx > 40) idx = (idx - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
        if (dx < -40) idx = (idx + 1) % GALLERY_DATA.length;
        render();
      });
    }
    buildPromises() {
      const items = PROMISES_DATA.map((p, i) =>
        '<button type="button" class="promise-btn" data-p="' + i + '" aria-pressed="false">' +
        '<span class="promise-check" aria-hidden="true"></span>' +
        '<span class="promise-text">' + p + '</span></button>'
      ).join('');
      this.mount('promises',
        '<p class="interact-hint">👆 اضغطي على كل وعد — ستظهر علامة ✓ خضراء</p>' +
        '<div class="promises-progress-wrap"><div class="promises-progress"><div class="promises-progress-fill" id="promisesProgress"></div></div>' +
        '<span class="promises-counter" id="promisesCounter">0 / 5</span></div>' +
        '<div class="promises-list" id="promisesBox">' + items + '</div>');
      const box = $('promisesBox');
      const store = this.app.store;
      const sync = () => {
        const done = Object.keys(store.data.promisesDone).length;
        $$('.promise-btn', box).forEach(b => {
          const isDone = !!store.data.promisesDone[b.dataset.p];
          b.classList.toggle('done', isDone);
          b.classList.toggle('checked', isDone);
          const chk = b.querySelector('.promise-check');
          if (chk) chk.textContent = isDone ? '✓' : '';
          b.setAttribute('aria-pressed', isDone ? 'true' : 'false');
        });
        const counter = $('promisesCounter');
        const bar = $('promisesProgress');
        if (counter) counter.textContent = done + ' / 5 وعود';
        if (bar) bar.style.width = Math.round((done / PROMISES_DATA.length) * 100) + '%';
        if (done >= PROMISES_DATA.length) this.app.tasks.complete('complete_promises');
      };
      sync();
      box?.addEventListener('click', (e) => {
        const b = e.target.closest('.promise-btn');
        if (!b) return;
        const id = b.dataset.p;
        const wasDone = !!store.data.promisesDone[id];
        if (wasDone) delete store.data.promisesDone[id];
        else store.data.promisesDone[id] = true;
        store.save();
        sync();
        b.classList.add(wasDone ? 'just-unchecked' : 'just-checked');
        setTimeout(() => b.classList.remove('just-checked', 'just-unchecked'), 500);
        if (!wasDone) {
          this.app.toast.show('✓ وعد مفعّل!');
          InteractionFX.ripple(b, e);
        }
      });
    }
    buildBlessings() {
      const cards = BLESSINGS_DATA.map((b, i) =>
        '<button type="button" class="blessing-btn" data-b="' + i + '">' +
        '<span class="blessing-check" aria-hidden="true"></span>' +
        '<span class="blessing-icon">🤲</span><p>' + b + '</p></button>'
      ).join('');
      this.mount('blessings',
        '<p class="interact-hint">👆 اضغطي على كل دعاء لتفعيله</p>' +
        '<div class="blessings-grid" id="blessGrid">' + cards + '</div>');
      const grid = $('blessGrid');
      const store = this.app.store;
      let readTimer = null;
      const sec = $('section-blessings');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            clearTimeout(readTimer);
            readTimer = setTimeout(() => { store.data.blessingsRead = true; store.save(); this.app.tasks.complete('read_blessings'); }, 4500);
          }
        });
      }, { threshold: 0.5 });
      if (sec) obs.observe(sec);
      const sync = () => {
        $$('.blessing-btn', grid).forEach(btn => {
          const on = !!store.data.blessingsClicked[btn.dataset.b];
          btn.classList.toggle('touched', on);
          btn.classList.toggle('checked', on);
          const chk = btn.querySelector('.blessing-check');
          if (chk) chk.textContent = on ? '✓' : '';
        });
        if (Object.keys(store.data.blessingsClicked).length >= BLESSINGS_DATA.length) this.app.tasks.complete('click_blessings');
      };
      grid?.addEventListener('click', (e) => {
        const b = e.target.closest('.blessing-btn');
        if (!b) return;
        const id = b.dataset.b;
        if (store.data.blessingsClicked[id]) return;
        store.data.blessingsClicked[id] = true;
        store.save();
        sync();
        b.classList.add('just-checked');
        setTimeout(() => b.classList.remove('just-checked'), 500);
        InteractionFX.ripple(b, e);
        this.app.toast.show('🤲 دعاء مفعّل');
      });
      sync();
    }
    buildLetter() {
      this.mount('letter',
        '<div class="speech-bar">' +
        '<button type="button" class="btn-speak" id="speakLetter">🔊 استمعي للرسالة بصوت واضح</button>' +
        '<button type="button" class="btn-speak-alt" id="showAllLetter">📖 اعرضي الرسالة كاملة</button>' +
        '</div>' +
        '<div class="letter-paper clear-text-box" id="letterPaper"><pre id="letterPre"></pre><span class="typing-cursor" id="letterCur">|</span></div>');
      $('speakLetter')?.addEventListener('click', () => {
        if (this.app.voice.speak(LETTER_TEXT)) this.app.toast.show('جاري قراءة الرسالة...');
        else this.app.toast.show('اقرئي النص على الشاشة');
      });
      $('showAllLetter')?.addEventListener('click', () => {
        const pre = $('letterPre');
        const cur = $('letterCur');
        if (pre) pre.textContent = LETTER_TEXT;
        if (cur) cur.style.display = 'none';
        this.app.store.data.letterDone = true;
        this.app.store.save();
        this.app.tasks.complete('type_letter');
      });
      const pre = $('letterPre');
      const cur = $('letterCur');
      const store = this.app.store;
      let i = 0;
      const step = () => {
        if (i >= LETTER_TEXT.length) {
          if (cur) cur.style.display = 'none';
          store.data.letterDone = true;
          store.save();
          this.app.tasks.complete('type_letter');
          return;
        }
        pre.textContent = LETTER_TEXT.slice(0, i);
        i++;
        setTimeout(step, 70 + Math.random() * 45);
      };
      if (store.data.letterDone) { pre.textContent = LETTER_TEXT; if (cur) cur.style.display = 'none'; return; }
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { obs.disconnect(); step(); } });
      }, { threshold: 0.35 });
      const sec = $('section-letter');
      if (sec) obs.observe(sec);
    }
    buildHearts() {
      this.mount('hearts', '<div class="hearts-game" id="heartsGame"><p>اضغطي على القلوب الطائرة 💕</p><div class="hearts-score" id="heartsScore">0 / 10</div></div>');
      const game = $('heartsGame');
      const scoreEl = $('heartsScore');
      const layer = $('heartsLayer');
      const store = this.app.store;
      const update = () => {
        if (scoreEl) scoreEl.textContent = store.data.heartsCollected + ' / 10';
        if (store.data.heartsCollected >= 10) this.app.tasks.complete('collect_hearts');
      };
      update();
      const spawn = () => {
        if (!layer || store.data.heartsCollected >= 10) return;
        const h = document.createElement('button');
        h.type = 'button';
        h.className = 'floating-heart';
        h.textContent = '💕';
        h.style.left = rand(5, 92) + '%';
        h.style.top = rand(10, 75) + '%';
        h.style.animationDuration = rand(3.5, 6.5) + 's';
        h.addEventListener('click', () => {
          h.remove();
          store.data.heartsCollected++;
          store.save();
          update();
        });
        layer.appendChild(h);
        setTimeout(() => h.remove(), 6500);
      };
      setInterval(spawn, 1100);
      const sec = $('section-hearts');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) spawn(); });
      }, { threshold: 0.2 });
      if (sec) obs.observe(sec);
    }
    buildTimeline() {
      const items = TIMELINE_DATA.map((t, i) => '<div class="timeline-node" data-t="' + i + '"><div class="tl-icon">' + t.icon + '</div><div class="tl-body"><h4>' + t.title + '</h4><p>' + t.desc + '</p></div></div>').join('');
      this.mount('timeline', '<div class="timeline-wrap" id="timelineWrap">' + items + '</div>');
      const wrap = $('timelineWrap');
      const store = this.app.store;
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            const id = en.target.dataset.t;
            store.data.timelineSeen[id] = true;
            store.save();
            if (Object.keys(store.data.timelineSeen).length >= TIMELINE_DATA.length) this.app.tasks.complete('view_timeline');
          }
        });
      }, { threshold: 0.55 });
      $$('.timeline-node', wrap).forEach(n => io.observe(n));
    }
    buildForgiveness() {
      this.mount('forgiveness',
        '<div class="forgive-box">' +
        '<h3>هل تسامحينني يا أمي؟</h3>' +
        '<p>قراركِ يعني لي الدنيا. أعدكِ أن أكون أفضل.</p>' +
        '<button type="button" class="btn-speak" id="speakForgive">🔊 استمعي لطلب المسامحة</button>' +
        '<div class="forgive-actions"><button type="button" class="btn-forgive" id="btnForgive">سامحيني 💐</button><button type="button" class="btn-later" id="btnLater">لاحقاً</button></div></div>');
      $('speakForgive')?.addEventListener('click', () => {
        const t = 'أمي الحبيبة، هل تسامحينني؟ أنا آسف من قلبي. أحبكِ وأريد أن أكون أفضل. أرجوكِ سامحيني.';
        this.app.voice.speak(t);
      });
      $('btnForgive')?.addEventListener('click', (e) => {
        const btn = $('btnForgive');
        InteractionFX.ripple(btn, e);
        InteractionFX.pop(btn);
        this.app.store.data.forgiven = true;
        this.app.store.save();
        this.app.tasks.complete('forgive_button');
        this.app.ui.showCelebration();
      });
      $('btnLater')?.addEventListener('click', () => {
        this.app.toast.show('سأنتظر بصبر حتى تكوني مستعدة');
      });
      const sec = $('section-forgiveness');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) this.app.tasks.complete('reach_forgiveness'); });
      }, { threshold: 0.45 });
      if (sec) obs.observe(sec);
    }
  }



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

  class MomApologyApp {
    constructor() {
      this.store = new ProgressStore();
      this.toast = new ToastUI();
      this.ui = {
        toast: (m) => this.toast.show(m),
        updateProgress: () => this.progressUI.update(),
        renderTasks: () => this.tasksUI.render(),
        showCelebration: () => this.celebration.show()
      };
      this.progressUI = new ProgressUI(this.store);
      this.tasksUI = new TasksSidebarUI(this.store);
      this.sectionNav = new SectionNavUI();
      this.confetti = new ConfettiSystem();
      this.joySound = new JoyCelebrationSound();
      this.celebration = new CelebrationUI(this.confetti, this.joySound);
      this.music = new SadMusicEngine();
      this.voice = new VoiceReader();
      this.three = new ThreeBackground($('canvas3d'));
      this.tasks = new TaskManager(this.store, this.ui);
      this.sections = new SectionContentBuilder(this);
      this.loading = new LoadingScreen();
      this.intro = null;
      this._vizRaf = 0;
    }
    init() {
      this.loading.run(() => {
        try {
          this.intro = new IntroEnvelope(this.tasks, this.store, () => this._startSadMusic());
          this._bindChrome();
          this.sectionNav.build();
          this.tasksUI.render();
          this.progressUI.update();
          this.sections.buildAll();
          if (window.THREE) this.three.init();
          this._setupScrollSpy();
          this._setupRevealObserver();
          this._restoreMusicProgress();
          new AccessibilityHelper();
          new ParallaxCards();
          new QuoteRotator();
          new TouchSwipeNav();
        } catch (err) {
          console.error('Init error:', err);
          $('introScreen')?.classList.remove('hidden');
          $('mainApp')?.classList.add('visible');
        }
      });
    }
    _bindChrome() {
      $('tasksToggle')?.addEventListener('click', () => {
        this.tasksUI.toggle(true);
        this.store.data.tasksPanelOpened = true;
        this.store.save();
        this.tasks.complete('open_tasks');
      });
      $('closeSidebar')?.addEventListener('click', () => this.tasksUI.toggle(false));
      $('musicToggle')?.addEventListener('click', () => this._toggleMusic());
      this.music.onSecond = (s) => {
        this.store.data.musicSeconds = Math.max(this.store.data.musicSeconds, s);
        this.store.save();
        if (s >= 30) this.tasks.complete('listen_music');
      };
    }
    _startSadMusic() {
      this.music.start().then(() => {
        $('musicToggle')?.classList.add('active');
        $('musicViz')?.classList.add('active');
        this._runVisualizer();
        this.toast.show('🎵 الموسيقى الحزينة تعمل الآن');
      }).catch(() => {
        this.toast.show('اضغطي 🎵 لتشغيل الموسيقى');
      });
    }
    async _toggleMusic() {
      if (this.music.playing) this.music.stop();
      else await this.music.start();
      const playing = this.music.playing;
      this.tasks.complete('toggle_music');
      $('musicToggle')?.classList.toggle('active', playing);
      $('musicViz')?.classList.toggle('active', playing);
      if (playing) this._runVisualizer(); else cancelAnimationFrame(this._vizRaf);
    }
    _runVisualizer() {
      const viz = $('musicViz');
      const bars = viz ? $$('.viz-bar', viz) : [];
      const tick = () => {
        const levels = this.music.getLevels();
        bars.forEach((b, i) => { b.style.transform = 'scaleY(' + (0.2 + levels[i]) + ')'; });
        if (this.music.playing) this._vizRaf = requestAnimationFrame(tick);
      };
      tick();
    }
    _restoreMusicProgress() {
      if (this.store.data.musicSeconds >= 30) this.tasks.complete('listen_music');
    }
    _setupScrollSpy() {
      const container = $('scrollContainer') || document;
      const sections = SECTION_IDS.map(id => $('section-' + id)).filter(Boolean);
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            const id = en.target.dataset.section;
            this.sectionNav.setActive(id);
            this.tasks.markSection(id);
          }
        });
      }, { root: null, threshold: 0.35 });
      sections.forEach(s => obs.observe(s));
    }
    _setupRevealObserver() {
      const nodes = $$('.section, .card-3d, .section-inner');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('revealed'); });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      nodes.forEach(n => { n.classList.add('reveal-ready'); obs.observe(n); });
    }
  }

  function bootstrap() {
    try {
      const app = new MomApologyApp();
      app.init();
      window.MomApologyApp = app;
    } catch (err) {
      console.error('MomApologyApp error:', err);
      $('loadingScreen')?.classList.add('hidden');
      const intro = $('introScreen');
      if (intro) intro.classList.remove('hidden');
      const main = $('mainApp');
      if (main) main.classList.add('visible');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
  else bootstrap();

  const SYNC_HOOKS = {
    sync_0: () => void 0,
    sync_1: () => void 0,
    sync_2: () => void 0,
    sync_3: () => void 0,
    sync_4: () => void 0,
    sync_5: () => void 0,
    sync_6: () => void 0,
    sync_7: () => void 0,
    sync_8: () => void 0,
    sync_9: () => void 0,
    sync_10: () => void 0,
    sync_11: () => void 0,
    sync_12: () => void 0,
    sync_13: () => void 0,
    sync_14: () => void 0,
    sync_15: () => void 0,
    sync_16: () => void 0,
    sync_17: () => void 0,
    sync_18: () => void 0,
    sync_19: () => void 0,
    sync_20: () => void 0,
    sync_21: () => void 0,
    sync_22: () => void 0,
    sync_23: () => void 0,
    sync_24: () => void 0,
    sync_25: () => void 0,
    sync_26: () => void 0,
    sync_27: () => void 0,
    sync_28: () => void 0,
    sync_29: () => void 0,
    sync_30: () => void 0,
    sync_31: () => void 0,
    sync_32: () => void 0,
    sync_33: () => void 0,
    sync_34: () => void 0,
    sync_35: () => void 0,
    sync_36: () => void 0,
    sync_37: () => void 0,
    sync_38: () => void 0,
    sync_39: () => void 0,
    sync_40: () => void 0,
    sync_41: () => void 0,
    sync_42: () => void 0,
    sync_43: () => void 0,
    sync_44: () => void 0,
    sync_45: () => void 0,
    sync_46: () => void 0,
    sync_47: () => void 0,
    sync_48: () => void 0,
    sync_49: () => void 0,
    sync_50: () => void 0,
    sync_51: () => void 0,
    sync_52: () => void 0,
    sync_53: () => void 0,
    sync_54: () => void 0,
    sync_55: () => void 0,
    sync_56: () => void 0,
    sync_57: () => void 0,
    sync_58: () => void 0,
    sync_59: () => void 0,
    sync_60: () => void 0,
    sync_61: () => void 0,
    sync_62: () => void 0,
    sync_63: () => void 0,
    sync_64: () => void 0,
    sync_65: () => void 0,
    sync_66: () => void 0,
    sync_67: () => void 0,
    sync_68: () => void 0,
    sync_69: () => void 0,
    sync_70: () => void 0,
    sync_71: () => void 0,
    sync_72: () => void 0,
    sync_73: () => void 0,
    sync_74: () => void 0,
    sync_75: () => void 0,
    sync_76: () => void 0,
    sync_77: () => void 0,
    sync_78: () => void 0,
    sync_79: () => void 0,
    sync_80: () => void 0,
    sync_81: () => void 0,
    sync_82: () => void 0,
    sync_83: () => void 0,
    sync_84: () => void 0,
    sync_85: () => void 0,
    sync_86: () => void 0,
    sync_87: () => void 0,
    sync_88: () => void 0,
    sync_89: () => void 0,
    sync_90: () => void 0,
    sync_91: () => void 0,
    sync_92: () => void 0,
    sync_93: () => void 0,
    sync_94: () => void 0,
    sync_95: () => void 0,
    sync_96: () => void 0,
    sync_97: () => void 0,
    sync_98: () => void 0,
    sync_99: () => void 0,
    sync_100: () => void 0,
    sync_101: () => void 0,
    sync_102: () => void 0,
    sync_103: () => void 0,
    sync_104: () => void 0,
    sync_105: () => void 0,
    sync_106: () => void 0,
    sync_107: () => void 0,
    sync_108: () => void 0,
    sync_109: () => void 0,
    sync_110: () => void 0,
    sync_111: () => void 0,
    sync_112: () => void 0,
    sync_113: () => void 0,
    sync_114: () => void 0,
    sync_115: () => void 0,
    sync_116: () => void 0,
    sync_117: () => void 0,
    sync_118: () => void 0,
    sync_119: () => void 0,
    sync_120: () => void 0,
    sync_121: () => void 0,
    sync_122: () => void 0,
    sync_123: () => void 0,
    sync_124: () => void 0,
    sync_125: () => void 0,
    sync_126: () => void 0,
    sync_127: () => void 0,
    sync_128: () => void 0,
    sync_129: () => void 0,
    sync_130: () => void 0,
    sync_131: () => void 0,
    sync_132: () => void 0,
    sync_133: () => void 0,
    sync_134: () => void 0,
    sync_135: () => void 0,
    sync_136: () => void 0,
    sync_137: () => void 0,
    sync_138: () => void 0,
    sync_139: () => void 0,
    sync_140: () => void 0,
    sync_141: () => void 0,
    sync_142: () => void 0,
    sync_143: () => void 0,
    sync_144: () => void 0,
    sync_145: () => void 0,
    sync_146: () => void 0,
    sync_147: () => void 0,
    sync_148: () => void 0,
    sync_149: () => void 0,
    sync_150: () => void 0,
    sync_151: () => void 0,
    sync_152: () => void 0,
    sync_153: () => void 0,
    sync_154: () => void 0,
    sync_155: () => void 0,
    sync_156: () => void 0,
    sync_157: () => void 0,
    sync_158: () => void 0,
    sync_159: () => void 0,
    sync_160: () => void 0,
    sync_161: () => void 0,
    sync_162: () => void 0,
    sync_163: () => void 0,
    sync_164: () => void 0,
    sync_165: () => void 0,
    sync_166: () => void 0,
    sync_167: () => void 0,
    sync_168: () => void 0,
    sync_169: () => void 0,
    sync_170: () => void 0,
    sync_171: () => void 0,
    sync_172: () => void 0,
    sync_173: () => void 0,
    sync_174: () => void 0,
    sync_175: () => void 0,
    sync_176: () => void 0,
    sync_177: () => void 0,
    sync_178: () => void 0,
    sync_179: () => void 0,
    sync_180: () => void 0,
    sync_181: () => void 0,
    sync_182: () => void 0,
    sync_183: () => void 0,
    sync_184: () => void 0,
    sync_185: () => void 0,
    sync_186: () => void 0,
    sync_187: () => void 0,
    sync_188: () => void 0,
    sync_189: () => void 0,
    sync_190: () => void 0,
    sync_191: () => void 0,
    sync_192: () => void 0,
    sync_193: () => void 0,
    sync_194: () => void 0,
    sync_195: () => void 0,
    sync_196: () => void 0,
    sync_197: () => void 0,
    sync_198: () => void 0,
    sync_199: () => void 0,
    sync_200: () => void 0,
    sync_201: () => void 0,
    sync_202: () => void 0,
    sync_203: () => void 0,
    sync_204: () => void 0,
    sync_205: () => void 0,
    sync_206: () => void 0,
    sync_207: () => void 0,
    sync_208: () => void 0,
    sync_209: () => void 0,
    sync_210: () => void 0,
    sync_211: () => void 0,
    sync_212: () => void 0,
    sync_213: () => void 0,
    sync_214: () => void 0,
    sync_215: () => void 0,
    sync_216: () => void 0,
    sync_217: () => void 0,
    sync_218: () => void 0,
    sync_219: () => void 0,
  };

})();
