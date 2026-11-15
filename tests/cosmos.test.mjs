import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const code=readFileSync('src/cosmos.js','utf8');
function scene({coarse=false,reduced=false}={}){
 const events=new Map(),frames=new Map();let id=0,lines=0,comets=0,dots=0,particles=0;
 const context=new Proxy({createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),fill(){dots++;},stroke(){lines++;if(this.lineWidth===1.6)comets++;}},{get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
 const canvases={'galaxy-canvas':{style:{},getContext:()=>context},'mesh-canvas':{style:{},getContext:()=>context},'interaction-canvas':{style:{},getContext:()=>new Proxy(context,{get:(o,k)=>k==='fill'?()=>{particles++;dots++;}:o[k],set:(o,k,v)=>(o[k]=v,true)})}};
 const w={innerWidth:390,innerHeight:844,devicePixelRatio:3,matchMedia:q=>({matches:q.includes('coarse')?coarse:reduced,addEventListener(){},removeEventListener(){}}),dispatchEvent(){},addEventListener(n,f,opt){events.set(n,{f,opt});},removeEventListener(n){events.delete(n);}};
 const d={hidden:false,getElementById:id=>canvases[id],documentElement:{addEventListener(){},removeEventListener(){}},addEventListener(){},removeEventListener(){}};
 vm.runInNewContext(code,{window:w,document:d,CustomEvent:function(){},requestAnimationFrame:f=>{frames.set(++id,f);return id},cancelAnimationFrame:id=>frames.delete(id),setTimeout,clearTimeout});
 return {w,events,canvases,lines:()=>lines,dots:()=>dots,particles:()=>particles,comets:()=>comets,tick(time=1000){const [id,f]=frames.entries().next().value;frames.delete(id);f(time);}};
}
test('phone background renders and touch particles reacts without canceling scroll',()=>{const s=scene({coarse:true});assert.equal(s.canvases['galaxy-canvas'].width,585);const before=s.particles();let prevented=false;s.events.get('touchstart').f({touches:[{clientX:200,clientY:330}],preventDefault(){prevented=true}});s.tick();assert.ok(s.particles()>before);assert.equal(prevented,false);assert.equal(s.events.get('touchmove').opt.passive,true);s.events.get('touchend').f({touches:[]});s.w.portfolioCosmos.destroy();assert.equal(s.events.has('touchstart'),false);});
test('desktop cursor remains interactive and pause stops animation',()=>{const s=scene();const before=s.particles();s.events.get('pointermove').f({clientX:200,clientY:330,pointerType:'mouse'});s.tick();assert.ok(s.particles()>before);s.w.portfolioCosmos.setMotion(false);assert.equal(s.w.portfolioCosmos.getState().motion,false);});
test('reduced motion preserves galaxy but loops without opt-in',()=>{const s=scene({reduced:true,coarse:true});assert.ok(s.canvases['galaxy-canvas'].width);assert.equal(s.w.portfolioCosmos.getState().motion,true);s.w.portfolioCosmos.setMotion(true);assert.equal(s.w.portfolioCosmos.getState().motion,true);});
test('soundtrack is looping and local with browser-policy fallback',()=>{const html=readFileSync('src/index.html','utf8');assert.match(html,/<audio id="soundtrack-audio" src="assets\/interstellar-theme.mp3" data-loop-start="98" preload="none">/);assert.doesNotMatch(html,/<audio[^>]*autoplay/);assert.ok(readFileSync('src/assets/interstellar-theme.mp3').length>1000000);});

test('audible autoplay attempt has manual fallback and in-flow bottom controls',()=>{const js=readFileSync('src/soundtrack.js','utf8'),css=readFileSync('src/styles.css','utf8');assert.match(js,/attempt=audio.play\(\)/);assert.match(js,/NotAllowedError/);assert.match(js,/autoplayBlocked=true/);assert.match(js,/Tap to listen/);assert.match(css,/position:relative;inset:auto;width:264px/);});

test('pinch gestures are left to the browser',()=>{const s=scene({coarse:true});s.events.get('touchstart').f({touches:[{clientX:50,clientY:50},{clientX:150,clientY:150}]});assert.equal(s.events.get('touchstart').opt.passive,true);assert.doesNotMatch(readFileSync('src/index.html','utf8'),/user-scalable=no|maximum-scale=1/);});

test("soundtrack starts and repeats at selected phrase",()=>{const s=readFileSync("src/soundtrack.js","utf8");assert.match(s,/audio.dataset.loopStart/);assert.match(s,/loadedmetadata.*,seekCue/);assert.match(s,/ended.*seekCue\(\);audio.play/);});

 test('galaxy stays stationary while individual stars and comets animate',()=>{assert.doesNotMatch(code,/canvas.style.transform|motionTime \/ 5000/);assert.match(code,/shimmer \* shimmer/);assert.match(code,/cometPhase/);const s=scene();s.tick(1000);for(let t=1040;t<9000;t+=40)s.tick(t);assert.equal(s.canvases['galaxy-canvas'].style.transform,undefined);});

test('occasional comet draws without any pointer input',()=>{const s=scene({coarse:true});const before=s.comets();s.tick(1000);for(let t=1040;t<9000;t+=40)s.tick(t);assert.ok(s.comets()>before);});

test('the brightest foreground stars animate instead of being baked into the image',()=>{assert.match(code,/sparkle: true/);assert.match(code,/if \(star.sparkle\)/);assert.match(code,/createRadialGradient\(star.x/);assert.match(code,/time \/ 1000 \+ 10\) % 12/);assert.doesNotMatch(code,/canvas.style.transform/);});

test('pointer particles respond on the next frame and loop with reduced-motion preference',()=>{const s=scene({reduced:true});const before=s.particles();s.events.get('pointermove').f({clientX:200,clientY:330,pointerType:'mouse'});assert.equal(s.particles(),before);s.tick();assert.ok(s.particles()>before);assert.equal(s.w.portfolioCosmos.getState().motion,true);});
test('particle response sits above scrim without covering page content',()=>{const html=readFileSync('src/index.html','utf8'),css=readFileSync('src/styles.css','utf8');assert.match(html,/id="interaction-canvas"/);assert.match(css,/\.cosmos-scrim\{z-index:1\}#interaction-canvas\{z-index:2\}/);});

test('particle field replaces triangular grid and keeps work bounded',()=>{assert.doesNotMatch(code,/edges.push|for \(const \[a, b\] of edges\)/);assert.match(code,/height \/ 6500/);assert.match(code,/const ease = enabled \? .22 : 1/);assert.match(code,/original.x \+ drift/);});

test('existing galaxy cursor remains the only black hole',()=>{assert.match(code,/drawHorizon\(time\);/);assert.match(code,/drawLens\(\);/);});
test('scroll energizes star trails passively and is removed on teardown',()=>{const s=scene();assert.equal(s.events.get('scroll').opt.passive,true);s.w.scrollY=250;s.events.get('scroll').f();s.tick(1000);s.w.portfolioCosmos.destroy();assert.equal(s.events.has('scroll'),false);assert.match(code,/if \(enabled && scrollEnergy > .05\)/);});
test('foreground twinkle is faster and above the scrim',()=>{assert.match(code,/time \* .0022 \* star.speed/);assert.match(readFileSync('src/styles.css','utf8'),/#mesh-canvas\{z-index:2\}#interaction-canvas\{z-index:3\}/);});
test('a burst of pointer events paints once through the existing animation loop',()=>{const s=scene();const before=s.dots();for(let i=0;i<100;i++)s.events.get('pointermove').f({clientX:100+i,clientY:330,pointerType:'mouse'});assert.equal(s.dots(),before);s.tick();assert.ok(s.dots()>before);});
