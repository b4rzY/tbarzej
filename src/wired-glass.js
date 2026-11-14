let THREE;
// Original implementation. Three.js MIT license accompanies the local vendor files.
const section=document.querySelector('#glass-playground');
const stage=section?.querySelector('.glass-stage');
if(stage){const loader=new IntersectionObserver(async entries=>{if(!entries[0].isIntersecting)return;loader.disconnect();try{THREE=await import('./vendor/three.module.js');init();}catch{/* Keep the photographic CSS fallback when graphics cannot load. */}},{rootMargin:'350px'});loader.observe(stage);}
function init(){
 const canvas=stage.querySelector('canvas'), slider=section.querySelector('[data-glass-roughness]'), reset=section.querySelector('[data-glass-reset]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'low-power'});}catch{return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,2);camera.position.z=1;
 const texture=new THREE.TextureLoader().load('./assets/glass-garden.jpg',()=>{stage.classList.add('has-webgl');},undefined,()=>{renderer.dispose();});
 texture.colorSpace=THREE.SRGBColorSpace;
 const uniforms={uMap:{value:texture},uSize:{value:new THREE.Vector2(1200,700)},uPointer:{value:new THREE.Vector2()},uTime:{value:0},uRough:{value:.63},uImageAspect:{value:1.5}};
 texture.onUpdate=()=>{if(texture.image)uniforms.uImageAspect.value=texture.image.width/texture.image.height;};
 const material=new THREE.ShaderMaterial({uniforms,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 precision highp float; varying vec2 vUv;uniform sampler2D uMap;uniform vec2 uSize,uPointer;uniform float uTime,uRough,uImageAspect;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 uv=vUv;float asp=uSize.x/uSize.y;vec2 screen=uv*uSize;vec2 q=screen*.21;
 float n=noise(q)+.5*noise(q*2.7);vec2 normal=vec2(noise(q+vec2(.37,0.))-n,noise(q+vec2(0.,.37))-n);
 vec2 sampleUv=uv; if(asp>uImageAspect)sampleUv.y=(uv.y-.5)*uImageAspect/asp+.5;else sampleUv.x=(uv.x-.5)*asp/uImageAspect+.5;
 sampleUv=.87*(sampleUv-.5)+.5+uPointer*.023;
 sampleUv+=normal*.022*uRough+vec2(sin(uv.y*9.+uTime*.18),cos(uv.x*8.+uTime*.12))*.0015;
 vec3 col=texture2D(uMap,sampleUv).rgb;
 float blur=.0035*uRough;col=(col*2.+texture2D(uMap,sampleUv+vec2(blur,0)).rgb+texture2D(uMap,sampleUv-vec2(blur,0)).rgb+texture2D(uMap,sampleUv+vec2(0,blur)).rgb+texture2D(uMap,sampleUv-vec2(0,blur)).rgb)/6.;
 vec2 wire=abs(fract((screen+uPointer*5.)/14.)-.5);float grid=1.-smoothstep(.022,.075,min(wire.x,wire.y));col=mix(col,vec3(.65,.71,.53),grid*.35);col*=1.-grid*.13;
 vec2 light=(uv-vec2(.73+uPointer.x*.15,.86+uPointer.y*.09))*vec2(1.,1.45);float spec=exp(-dot(light,light)*4.5);float pebble=pow(max(0.,normal.x*.6+normal.y*.7+.28),3.);
 col+=vec3(.83,.9,.7)*(spec*.23+pebble*spec*uRough*.9);col+=n*.04*uRough;
 float edge=pow(abs(uv.x-.5)*1.6,4.)+pow(abs(uv.y-.5)*1.6,4.);col*=1.-edge*.16;
 gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>\n#include <colorspace_fragment>
 }`});
 scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),material));
 const target=new THREE.Vector2();let active=false,raf=0,last=0;
 const size=()=>{const r=stage.getBoundingClientRect();renderer.setSize(r.width,r.height,false);uniforms.uSize.value.set(r.width,r.height);};
 new ResizeObserver(size).observe(stage);size();
 const move=e=>{const r=stage.getBoundingClientRect();target.set(((e.clientX-r.left)/r.width-.5)*2,-((e.clientY-r.top)/r.height-.5)*2);};
 stage.addEventListener('pointermove',move,{passive:true});stage.addEventListener('pointerleave',()=>target.set(0,0));
 stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();target.x=THREE.MathUtils.clamp(target.x+(e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0),-1,1);target.y=THREE.MathUtils.clamp(target.y+(e.key==='ArrowUp'?.2:e.key==='ArrowDown'?-.2:0),-1,1);}});
 slider.addEventListener('input',()=>uniforms.uRough.value=Number(slider.value));reset.addEventListener('click',()=>{target.set(0,0);slider.value='.63';uniforms.uRough.value=.63;});
 function frame(t){raf=0;if(!active||document.hidden)return;if(t-last>32){uniforms.uPointer.value.lerp(target,.07);uniforms.uTime.value=reduced.matches?0:t*.001;renderer.render(scene,camera);last=t;}raf=requestAnimationFrame(frame);}
 function run(){if(active&&!document.hidden&&!raf)raf=requestAnimationFrame(frame);}
 new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)run();else{cancelAnimationFrame(raf);raf=0;}},{rootMargin:'150px'}).observe(stage);
 document.addEventListener('visibilitychange',run);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stage.classList.remove('has-webgl');cancelAnimationFrame(raf);raf=0;});
}
