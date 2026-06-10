# -*- coding: utf-8 -*-
import json, random
from pathlib import Path

OUT = Path(r"c:\mom-apology\js\script.js")
random.seed(42)

def R(a, b):
    return a + random.random() * (b - a)

def build():
    L = []
    def e(s=""):
        L.append(s)

    e("/** Mom Apology 3D Experience - script.js */")
    e("(function () {")
    e("  'use strict';")
    e("")
    e("  const STORAGE_KEY = 'momApologyProgress_v2';")
    e("  const SECTION_IDS = ['hero','apology','wrong','memories','candles','gallery','promises','blessings','letter','hearts','timeline','forgiveness'];")
    e("  const SECTION_LABELS = {hero:'\u0627\u0644\u0628\u062f\u0627\u064a\u0629',apology:'\u0627\u0644\u0627\u0639\u062a\u0630\u0627\u0631',wrong:'\u0627\u0644\u0627\u0639\u062a\u0631\u0627\u0641',memories:'\u0627\u0644\u0630\u0643\u0631\u064a\u0627\u062a',candles:'\u0627\u0644\u0634\u0645\u0648\u0639',gallery:'\u0627\u0644\u0645\u0639\u0631\u0636',promises:'\u0627\u0644\u0648\u0639\u0648\u062f',blessings:'\u0627\u0644\u062f\u0639\u0627\u0621',letter:'\u0627\u0644\u0631\u0633\u0627\u0644\u0629',hearts:'\u0627\u0644\u0642\u0644\u0648\u0628',timeline:'\u0627\u0644\u062e\u0637 \u0627\u0644\u0632\u0645\u0646\u064a',forgiveness:'\u0627\u0644\u0645\u0633\u0627\u0645\u062d\u0629'};")
    e("  function $(id){return document.getElementById(id);}")
    e("  function $$(sel,root){return Array.from((root||document).querySelectorAll(sel));}")
    e("  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}")
    e("  function lerp(a,b,t){return a+(b-a)*t;}")
    e("  function rand(min,max){return min+Math.random()*(max-min);}")
    e("  function debounce(fn,ms){let t;return function(...args){clearTimeout(t);t=setTimeout(()=>fn.apply(this,args),ms);};}")
    e("")

    freqs = {"A3":220,"B3":246.94,"C4":261.63,"D4":293.66,"E4":329.63,"F4":349.23,"G4":392,"A4":440}
    pat = ["A3","C4","E4","A4","G4","E4","C4","A3","D4","F4","A4","G4","F4","D4","C4","E4"]
    e("  const MELODY_NOTE_TABLE = [")
    for i in range(160):
        n = pat[i % len(pat)]
        e("    {f:%.2f,d:%.2f,v:%.2f,g:%.2f}," % (freqs[n], 0.45+(i%6)*0.1, 0.14+(i%8)*0.02, 0.28+(i%5)*0.09))
    e("  ];")
    e("")

    e("  class SadMusicEngine {")
    e("    constructor(){this.ctx=null;this.master=null;this.reverb=null;this.reverbGain=null;this.dryGain=null;this.playing=false;this.idx=0;this.timer=null;this.musicSeconds=0;this.onSecond=null;this._secIv=setInterval(()=>{if(this.playing){this.musicSeconds++;if(this.onSecond)this.onSecond(this.musicSeconds);}},1000);}")
    e("    async init(){if(this.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=0.33;this.dryGain=this.ctx.createGain();this.dryGain.gain.value=0.58;this.reverbGain=this.ctx.createGain();this.reverbGain.gain.value=0.4;this.reverb=await this._buildReverb(2.7,2.5);this.dryGain.connect(this.master);this.reverb.connect(this.reverbGain);this.reverbGain.connect(this.master);this.master.connect(this.ctx.destination);}")
    e("    async _buildReverb(duration,decay){const rate=this.ctx.sampleRate,len=Math.floor(rate*duration),buf=this.ctx.createBuffer(2,len,rate);for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay);}const cv=this.ctx.createConvolver();cv.buffer=buf;return cv;}")
    e("    _tone(freq,time,dur,vel){const ctx=this.ctx,g=ctx.createGain();g.gain.setValueAtTime(0.0001,time);g.gain.exponentialRampToValueAtTime(vel,time+0.018);g.gain.exponentialRampToValueAtTime(vel*0.38,time+dur*0.5);g.gain.exponentialRampToValueAtTime(0.0001,time+dur);const partials=[1,2,3,4.2,5.5],gains=[1,0.34,0.16,0.08,0.04];partials.forEach((p,i)=>{const o=ctx.createOscillator(),pg=ctx.createGain();o.type=i===0?'triangle':'sine';o.frequency.setValueAtTime(freq*p,time);pg.gain.value=gains[i];o.connect(pg);pg.connect(g);o.start(time);o.stop(time+dur+0.04);});g.connect(this.dryGain);g.connect(this.reverb);}")
    e("    _arp(root,time){[0,3,7,12,7,3].forEach((semi,i)=>this._tone(root*Math.pow(2,semi/12),time+i*0.14,0.88,0.1));}")
    e("    _schedule(){if(!this.playing||!this.ctx)return;const now=this.ctx.currentTime;let t=now+0.04;for(let k=0;k<7;k++){const note=MELODY_NOTE_TABLE[this.idx%MELODY_NOTE_TABLE.length];this._tone(note.f,t,note.d,note.v);if(this.idx%16===0)this._arp(220,t);t+=note.d+note.g;this.idx++;}this.timer=setTimeout(()=>this._schedule(),Math.max(85,(t-now)*1000-100));}")
    e("    async start(){await this.init();if(this.ctx.state==='suspended')await this.ctx.resume();if(this.playing)return;this.playing=true;this._schedule();}")
    e("    stop(){this.playing=false;if(this.timer)clearTimeout(this.timer);}")
    e("    toggle(){if(this.playing)this.stop();else this.start();return this.playing;}")
    e("    getLevels(){const t=performance.now()/1000,out=[];for(let i=0;i<8;i++)out.push(0.22+Math.abs(Math.sin(t*1.25+i*0.65))*0.58*(this.playing?1:0.1));return out;}")
    e("  }")
    e("")

    e("  class ThreeBackground {")
    e("    constructor(canvas){this.canvas=canvas;this.renderer=null;this.scene=null;this.camera=null;this.clock=null;this.mouse={x:0,y:0};this.hearts=[];this.petals=[];this.stars=[];this.particles=null;this.raf=0;this._resize=debounce(()=>this.resize(),100);}")
    e("    init(){if(!window.THREE||!this.canvas)return false;const THREE=window.THREE;this.clock=new THREE.Clock();this.scene=new THREE.Scene();this.camera=new THREE.PerspectiveCamera(55,1,0.1,200);this.camera.position.set(0,0,18);this.renderer=new THREE.WebGLRenderer({canvas:this.canvas,alpha:true,antialias:true});this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));this.resize();const amb=new THREE.AmbientLight(0xffe8f0,0.62);this.scene.add(amb);const dir=new THREE.DirectionalLight(0xffc4d6,0.82);dir.position.set(5,6,8);this.scene.add(dir);const pt=new THREE.PointLight(0xe8a0b4,1.1,45);pt.position.set(-6,-2,6);this.scene.add(pt);this._makeHearts(THREE);this._makePetals(THREE);this._makeStars(THREE);this._makeParticles(THREE);window.addEventListener('resize',this._resize);window.addEventListener('mousemove',ev=>{this.mouse.x=(ev.clientX/innerWidth)*2-1;this.mouse.y=-(ev.clientY/innerHeight)*2+1;});this._tick();return true;}")
    e("    _heartShape(THREE){const s=new THREE.Shape();s.moveTo(0,0.35);s.bezierCurveTo(0,0.35,-0.35,0,-0.35,-0.15);s.bezierCurveTo(-0.35,-0.45,0,-0.55,0,-0.7);s.bezierCurveTo(0,-0.55,0.35,-0.45,0.35,-0.15);s.bezierCurveTo(0.35,0,0,0.35,0,0.35);return s;}")
    e("    _makeHearts(THREE){const shape=this._heartShape(THREE);const geo=new THREE.ExtrudeGeometry(shape,{depth:0.14,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2,steps:1});geo.center();const colors=[0xe85d7a,0xf2a0b4,0xc94d68,0xffb3c7,0xd45672];")
    for i in range(32):
        e("    {const mat=new THREE.MeshStandardMaterial({color:0x%x,metalness:0.12,roughness:0.48,transparent:true,opacity:%.2f});const m=new THREE.Mesh(geo,mat);m.position.set(%.2f,%.2f,%.2f);m.rotation.set(%.2f,%.2f,%.2f);m.scale.setScalar(%.2f);m.userData={ph:%.2f,sp:%.2f,rs:%.2f};this.scene.add(m);this.hearts.push(m);}" % (
            [0xe85d7a,0xf2a0b4,0xc94d68,0xffb3c7,0xd45672][i%5], 0.32+(i%7)*0.08,
            R(-14,14),R(-8,8),R(-6,4),R(-1,1),R(-1,1),R(-1,1),R(0.22,0.78),R(0,6.28),R(0.3,1.1),R(0.08,0.45)))
    e("    }")
    e("    _makePetals(THREE){")
    for i in range(48):
        e("    {const g=new THREE.PlaneGeometry(%.2f,%.2f);const m=new THREE.MeshStandardMaterial({color:0xf5b8c8,side:THREE.DoubleSide,transparent:true,opacity:%.2f});const p=new THREE.Mesh(g,m);p.position.set(%.2f,%.2f,%.2f);p.userData={fall:%.2f,sw:%.2f,sp:%.2f};this.scene.add(p);this.petals.push(p);}" % (R(0.14,0.42),R(0.18,0.52),R(0.22,0.68),R(-16,16),R(-10,10),R(-8,2),R(0.15,1.1),R(0,6.28),R(0.15,1.4)))
    e("    }")
    e("    _makeStars(THREE){const geo=new THREE.OctahedronGeometry(0.11,0);")
    for i in range(65):
        e("    {const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:%.2f});const s=new THREE.Mesh(geo,mat);s.position.set(%.2f,%.2f,%.2f);s.userData={tw:%.2f,ph:%.2f};this.scene.add(s);this.stars.push(s);}" % (R(0.12,0.92),R(-20,20),R(-12,12),R(-15,-2),R(0.4,3.2),R(0,6.28)))
    e("    }")
    e("    _makeParticles(THREE){const n=950,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-0.5)*42;pos[i*3+1]=(Math.random()-0.5)*26;pos[i*3+2]=(Math.random()-0.5)*22-5;}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:0xffd6e8,size:0.075,transparent:true,opacity:0.52,depthWrite:false});this.particles=new THREE.Points(geo,mat);this.scene.add(this.particles);}")
    e("    resize(){if(!this.renderer||!this.camera)return;const w=innerWidth,h=innerHeight;this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.renderer.setSize(w,h,false);}")
    e("    _tick(){const THREE=window.THREE;this.raf=requestAnimationFrame(()=>this._tick());const t=this.clock.getElapsedTime();const px=this.mouse.x*0.75,py=this.mouse.y*0.45;this.camera.position.x=lerp(this.camera.position.x,px,0.038);this.camera.position.y=lerp(this.camera.position.y,py,0.038);this.camera.lookAt(0,0,0);this.hearts.forEach(m=>{const u=m.userData;m.position.y+=Math.sin(t*u.sp+u.ph)*0.0032;m.rotation.y+=u.rs*0.01;m.rotation.z+=u.rs*0.006;});this.petals.forEach(p=>{const u=p.userData;p.position.y-=u.fall*0.011;p.position.x+=Math.sin(t+u.sw)*0.0038;p.rotation.z+=u.sp*0.009;if(p.position.y<-12)p.position.y=12;});this.stars.forEach(s=>{const u=s.userData;s.material.opacity=0.22+Math.abs(Math.sin(t*u.tw+u.ph))*0.68;});if(this.particles){this.particles.rotation.y=t*0.018;this.particles.rotation.x=Math.sin(t*0.09)*0.04;}this.renderer.render(this.scene,this.camera);}")
    e("    destroy(){cancelAnimationFrame(this.raf);window.removeEventListener('resize',this._resize);}")
    e("  }")
    e("")

    tasks = [
        ("open_envelope","\u0627\u0641\u062a\u062d\u064a \u0627\u0644\u0638\u0631\u0641","\u0627\u0636\u063a\u0637\u064a \u0639\u0644\u0649 \u0627\u0644\u0638\u0631\u0641 \u0641\u064a \u0627\u0644\u0628\u062f\u0627\u064a\u0629"),
        ("read_apology","\u0627\u0642\u0631\u0626\u064a \u0627\u0644\u0627\u0639\u062a\u0630\u0627\u0631","\u0634\u0627\u0647\u062f\u064a \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0627\u0639\u062a\u0630\u0627\u0631"),
        ("view_hero","\u0627\u0644\u0628\u062f\u0627\u064a\u0629","\u062a\u0635\u0641\u062d\u064a \u0642\u0633\u0645 \u0627\u0644\u062a\u0631\u062d\u064a\u0628"),
        ("view_wrong","\u0627\u0644\u0627\u0639\u062a\u0631\u0627\u0641","\u0627\u0642\u0631\u0626\u064a \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u062e\u0637\u0627\u0621"),
        ("discover_memories","12 \u0630\u0643\u0631\u0649","\u0627\u0641\u062a\u062d\u064a 12 \u0628\u0637\u0627\u0642\u0629 \u0630\u0643\u0631\u0649"),
        ("light_candles","5 \u0634\u0645\u0648\u0639","\u0623\u0634\u0639\u0644\u064a \u062e\u0645\u0633 \u0634\u0645\u0648\u0639"),
        ("view_gallery","\u0627\u0644\u0645\u0639\u0631\u0636 3D","\u062a\u0635\u0641\u062d\u064a \u0643\u0644 \u0634\u0631\u0627\u0626\u062d \u0627\u0644\u0645\u0639\u0631\u0636"),
        ("complete_promises","5 \u0648\u0639\u0648\u062f","\u0641\u0639\u0651\u0644\u064a \u062c\u0645\u064a\u0639 \u0627\u0644\u0648\u0639\u0648\u062f"),
        ("click_blessings","\u0627\u0644\u062f\u0639\u0648\u0627\u062a","\u0627\u0636\u063a\u0637\u064a \u0639\u0644\u0649 \u0643\u0644 \u0628\u0637\u0627\u0642\u0627\u062a \u0627\u0644\u062f\u0639\u0627\u0621"),
        ("type_letter","\u0627\u0644\u0631\u0633\u0627\u0644\u0629","\u0623\u0643\u0645\u0644\u064a \u0638\u0647\u0648\u0631 \u0627\u0644\u0631\u0633\u0627\u0644\u0629"),
        ("collect_hearts","10 \u0642\u0644\u0648\u0628","\u0627\u062c\u0645\u0639\u064a \u0639\u0634\u0631\u0629 \u0642\u0644\u0648\u0628"),
        ("view_timeline","\u0627\u0644\u062e\u0637 \u0627\u0644\u0632\u0645\u0646\u064a","\u0631\u0627\u062c\u0639\u064a \u0643\u0644 \u0627\u0644\u0645\u062d\u0637\u0627\u062a"),
        ("scroll_sections","\u0643\u0644 \u0627\u0644\u0623\u0642\u0633\u0627\u0645","\u0632\u0648\u0631\u064a \u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0642\u0633\u0627\u0645"),
        ("listen_music","\u0627\u0644\u0645\u0648\u0633\u064a\u0642\u0649","\u0627\u0633\u062a\u0645\u0639\u064a 30 \u062b\u0627\u0646\u064a\u0629"),
        ("toggle_music","\u0632\u0631 \u0627\u0644\u0645\u0648\u0633\u064a\u0642\u0649","\u0634\u063a\u0651\u0644\u064a \u0623\u0648 \u0623\u0648\u0642\u0641\u064a \u0627\u0644\u0645\u0648\u0633\u064a\u0642\u0649"),
        ("open_tasks","\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0647\u0627\u0645","\u0627\u0641\u062a\u062d\u064a \u0627\u0644\u0634\u0631\u064a\u0637 \u0627\u0644\u062c\u0627\u0646\u0628\u064a"),
        ("reach_forgiveness","\u0642\u0633\u0645 \u0627\u0644\u0645\u0633\u0627\u0645\u062d\u0629","\u0627\u0646\u062a\u0642\u0644\u064a \u0625\u0644\u0649 \u0642\u0633\u0645 \u0627\u0644\u0645\u0633\u0627\u0645\u062d\u0629"),
        ("forgive_button","\u0627\u0644\u0645\u0633\u0627\u0645\u062d\u0629","\u0627\u0636\u063a\u0637\u064a \u0632\u0631 \u00ab\u0633\u0627\u0645\u062d\u064a\u0646\u064a\u00bb"),
        ("read_blessings","\u0627\u0642\u0631\u0623 \u0627\u0644\u062f\u0639\u0627\u0621","\u0628\u0642\u064a \u0641\u064a \u0642\u0633\u0645 \u0627\u0644\u062f\u0639\u0627\u0621"),
        ("all_complete","\u0627\u0643\u062a\u0645\u0627\u0644 \u0627\u0644\u0631\u062d\u0644\u0629","\u0623\u0643\u0645\u0644\u064a \u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0639\u0634\u0631\u064a\u0646"),
    ]
    e("  const TASK_DEFS = " + json.dumps([{"id":a,"title":b,"desc":c} for a,b,c in tasks], ensure_ascii=False) + ";")
    e("")


    e("  class ProgressStore {")
    e("    constructor(){this.data=this._load();}")
    e("    _default(){return{tasks:{},candlesLit:{},memoriesOpen:{},promisesDone:{},blessingsClicked:{},heartsCollected:0,gallerySeen:{},sectionsVisited:{},letterDone:false,apologyRead:false,musicSeconds:0,envelopeOpen:false,forgiven:false,tasksPanelOpened:false,timelineSeen:{},blessingsRead:false};}")
    e("    _load(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return this._default();return Object.assign(this._default(),JSON.parse(raw));}catch(err){return this._default();}}")
    e("    save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(this.data));}")
    e("    completeTask(id){if(!this.data.tasks[id]){this.data.tasks[id]=true;this.save();return true;}return false;}")
    e("    countDone(){return TASK_DEFS.filter(t=>this.data.tasks[t.id]).length;}")
    e("  }")
    e("")
    e("  class TaskManager {")
    e("    constructor(store,ui){this.store=store;this.ui=ui;}")
    e("    complete(id){const def=TASK_DEFS.find(t=>t.id===id);if(!def)return;if(this.store.completeTask(id)){this.ui.toast(def.title);this.ui.updateProgress();this.ui.renderTasks();if(this.store.countDone()>=TASK_DEFS.length)this.ui.showCelebration();else this._checkAll();}}")
    e("    _checkAll(){const done=TASK_DEFS.filter(t=>t.id!=='all_complete').every(t=>this.store.data.tasks[t.id]);if(done&&!this.store.data.tasks.all_complete)this.complete('all_complete');}")
    e("    isDone(id){return!!this.store.data.tasks[id];}")
    e("    markSection(id){if(!this.store.data.sectionsVisited[id]){this.store.data.sectionsVisited[id]=true;this.store.save();}const all=SECTION_IDS.every(s=>this.store.data.sectionsVisited[s]);if(all)this.complete('scroll_sections');}")
    e("  }")
    e("")
    e("  class ToastUI{constructor(){this.el=$('taskToast');this.text=$('toastText');this.timer=null;}show(msg){if(!this.el)return;if(this.text)this.text.textContent=msg||'\u0645\u0647\u0645\u0629 \u0645\u0643\u062a\u0645\u0644\u0629!';this.el.classList.remove('hidden');clearTimeout(this.timer);this.timer=setTimeout(()=>this.el.classList.add('hidden'),3200);}}")
    e("  class ProgressUI{constructor(store){this.store=store;this.fill=$('progressFill');this.count=$('progressCount');}update(){const done=this.store.countDone(),total=TASK_DEFS.length,pct=Math.round(done/total*100);if(this.fill)this.fill.style.width=pct+'%';if(this.count)this.count.textContent=done+'/'+total;}}")
    e("  class TasksSidebarUI{constructor(store){this.store=store;this.sidebar=$('tasksSidebar');this.list=$('tasksList');}render(){if(!this.list)return;this.list.innerHTML='';TASK_DEFS.forEach((t,i)=>{const li=document.createElement('li');li.className='task-item'+(this.store.data.tasks[t.id]?' done':'');li.innerHTML='<span class=\"task-num\">'+(i+1)+'</span><div class=\"task-body\"><strong>'+t.title+'</strong><p>'+t.desc+'</p></div><span class=\"task-check\">'+(this.store.data.tasks[t.id]?'\u2713':'\u25cb')+'</span>';this.list.appendChild(li);});}toggle(open){if(this.sidebar)this.sidebar.classList.toggle('open',open);}}")
    e("  class SectionNavUI{constructor(){this.nav=$('sectionNav');this.dots=[];}build(){if(!this.nav)return;this.nav.innerHTML='';SECTION_IDS.forEach(id=>{const b=document.createElement('button');b.type='button';b.className='nav-dot';b.title=SECTION_LABELS[id]||id;b.dataset.section=id;b.addEventListener('click',()=>{const s=$('section-'+id);if(s)s.scrollIntoView({behavior:'smooth',block:'start'});});this.nav.appendChild(b);this.dots.push(b);});}setActive(id){this.dots.forEach(d=>d.classList.toggle('active',d.dataset.section===id));}}")
    e("  class ConfettiSystem{constructor(){this.canvas=document.createElement('canvas');this.canvas.className='confetti-canvas';this.ctx=this.canvas.getContext('2d');this.pieces=[];this.running=false;document.body.appendChild(this.canvas);}resize(){this.canvas.width=innerWidth;this.canvas.height=innerHeight;}burst(n){this.resize();const colors=['#e85d7a','#f5c6d6','#c9956a','#fff0f5','#ffb3c7','#ffd700'];for(let i=0;i<n;i++)this.pieces.push({x:Math.random()*this.canvas.width,y:-20-Math.random()*180,vx:rand(-3,3),vy:rand(2,7),rot:rand(0,6.28),vr:rand(-0.2,0.2),size:rand(6,14),color:colors[i%colors.length],shape:i%3});if(!this.running){this.running=true;this._loop();}}_loop(){const ctx=this.ctx;ctx.clearRect(0,0,this.canvas.width,this.canvas.height);this.pieces.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.05;p.rot+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;if(p.shape===0)ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);else if(p.shape===1){ctx.beginPath();ctx.arc(0,0,p.size/2,0,Math.PI*2);ctx.fill();}else{ctx.beginPath();ctx.moveTo(0,-p.size);ctx.lineTo(p.size,p.size);ctx.lineTo(-p.size,p.size);ctx.closePath();ctx.fill();}ctx.restore();});this.pieces=this.pieces.filter(p=>p.y<this.canvas.height+40);if(this.pieces.length)requestAnimationFrame(()=>this._loop());else this.running=false;}}")
    e("  class CelebrationUI{constructor(confetti){this.modal=$('celebrationModal');this.confetti=confetti;const c=$('closeCelebration');if(c)c.addEventListener('click',()=>this.hide());}show(){if(this.modal){this.modal.classList.remove('hidden');this.confetti.burst(200);}}hide(){if(this.modal)this.modal.classList.add('hidden');}}")
    e("  class LoadingScreen{constructor(){this.screen=$('loadingScreen');this.fill=$('loadingFill');this.text=$('loadingText');this.p=0;}run(cb){const msgs=['\u0645\u0646 \u0642\u0644\u0628\u064a \u0625\u0644\u064a\u0643\u0650 \u064a\u0627 \u0623\u0645\u064a','\u0646\u062c\u0647\u0651\u0632 \u0627\u0644\u0630\u0643\u0631\u064a\u0627\u062a...','\u0646\u0636\u064a\u0621 \u0627\u0644\u0634\u0645\u0648\u0639...','\u0646\u062d\u0636\u0651\u0631 \u0627\u0644\u0631\u0633\u0627\u0644\u0629...','\u0643\u0644 \u0634\u064a\u0621 \u0645\u0646 \u0623\u062c\u0644\u0643\u0650...'];const step=()=>{this.p=Math.min(100,this.p+rand(4,11));if(this.fill)this.fill.style.width=this.p+'%';if(this.text)this.text.textContent=msgs[Math.min(msgs.length-1,Math.floor(this.p/22))];if(this.p>=100)setTimeout(()=>{if(this.screen)this.screen.classList.add('hidden');cb();},450);else setTimeout(step,rand(120,280));};step();}}")
    e("  class IntroEnvelope{constructor(tasks,store){this.tasks=tasks;this.store=store;this.screen=$('introScreen');this.env=$('envelope3d');this.stars=$('introStars');this._stars();this._bind();} _stars(){if(!this.stars)return;for(let i=0;i<55;i++){const s=document.createElement('span');s.className='intro-star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=Math.random()*3+'s';this.stars.appendChild(s);}}_open(){if(this.env)this.env.classList.add('opened');this.store.data.envelopeOpen=true;this.store.save();setTimeout(()=>{if(this.screen)this.screen.classList.add('hidden');const app=$('mainApp');if(app)app.classList.remove('hidden');this.tasks.complete('open_envelope');},1100);}_bind(){const h=()=>this._open();if(this.env){this.env.addEventListener('click',h);this.env.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();h();}});}if(this.store.data.envelopeOpen){if(this.screen)this.screen.classList.add('hidden');const app=$('mainApp');if(app)app.classList.remove('hidden');}}}")
    e("")


    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(L) + "\n", encoding="utf-8")
    return len(L)

if __name__ == "__main__":
    n = build()
    print("Wrote", OUT, "lines", n)
