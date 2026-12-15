import {bindGlassControls} from './glass-controls.js';
import {glassVertex,glassFragment} from './glass-material.js';
let THREE;
// Original implementation. Three.js MIT license accompanies the local vendor files.
const section=document.querySelector('#glass-playground');
const stage=section?.querySelector('.glass-stage');
if(stage){const loader=new IntersectionObserver(async entries=>{if(!entries[0].isIntersecting)return;loader.disconnect();try{THREE=await import('./vendor/three.module.js');init();}catch{/* Keep the photographic CSS fallback when graphics cannot load. */}},{rootMargin:'350px'});loader.observe(stage);}
function init(){
 const canvas=stage.querySelector('canvas'), slider=section.querySelector('[data-glass-roughness]'), reset=section.querySelector('[data-glass-reset]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'low-power'});}catch{stage.setAttribute('aria-label','Static garden preview. Interactive glass requires WebGL support.');slider.disabled=true;reset.disabled=true;section.querySelector('.glass-toolbar > span').textContent='Static preview · WebGL unavailable in this browser';return;}
 // Bound pixel work independently of display density; CSS size remains unchanged.
 renderer.setPixelRatio(1);renderer.info.autoReset=false;
 const scene=new THREE.Scene(),garden=new THREE.Scene();
 garden.background=new THREE.Color('#38492a');
 const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,7);
 const targetRT=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true});targetRT.depthTexture=new THREE.DepthTexture(1,1);
 const texture=new THREE.TextureLoader().load(new URL(new URL('./assets/glass-garden-v2.jpg',import.meta.url).href,import.meta.url).href,()=>stage.classList.add('has-webgl'));
 texture.colorSpace=THREE.SRGBColorSpace;
 const back=new THREE.Mesh(new THREE.PlaneGeometry(30,18),new THREE.MeshBasicMaterial({map:texture,color:0xabb996}));back.position.z=-5;garden.add(back);
 // Individual curled leaves occupy several actual depths behind the glass.
 const leafShape=new THREE.Shape();leafShape.moveTo(0,-.65);leafShape.bezierCurveTo(-.5,-.25,-.52,.35,0,.65);leafShape.bezierCurveTo(.52,.35,.5,-.25,0,-.65);
 const leafGeo=new THREE.ShapeGeometry(leafShape,12);const pos=leafGeo.attributes.position;for(let i=0;i<pos.count;i++){pos.setZ(i,.13*Math.cos(pos.getX(i)*4.)+.07*Math.sin(pos.getY(i)*4.));}leafGeo.computeVertexNormals();
 const leaves=[];let seed=732;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 garden.add(new THREE.HemisphereLight(0xe8eab9,0x142013,2.3));const sun=new THREE.DirectionalLight(0xffefd0,2.2);sun.position.set(-3,5,4);garden.add(sun);
 const foliage=new THREE.InstancedMesh(leafGeo,new THREE.MeshStandardMaterial({roughness:.48,side:THREE.DoubleSide}),130);
 foliage.instanceMatrix.setUsage(THREE.DynamicDrawUsage);foliage.frustumCulled=false;garden.add(foliage);
 for(let i=0;i<130;i++){const color=new THREE.Color().setHSL(.20+rand()*.09,.3+rand()*.25,.10+rand()*.18);const leaf=new THREE.Object3D();leaf.position.set(i<25?-3.+rand()*3.5:1.+rand()*7.,i<25?-4.+rand()*3.:-4.+rand()*8.,-1.-rand()*3.5);leaf.rotation.set(rand()*.7,rand()*.9-.45,rand()*Math.PI*2.);leaf.scale.setScalar(.3+rand()*.6);leaf.userData.phase=rand()*6.;leaf.userData.angle=leaf.rotation.z;leaf.updateMatrix();foliage.setMatrixAt(i,leaf.matrix);foliage.setColorAt(i,color);leaves.push(leaf);}

 const stemMaterial=new THREE.MeshStandardMaterial({color:0x526333,roughness:.85});
 for(let i=0;i<12;i++){const x=-2.5+i*.65;const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(x,-5,-2),new THREE.Vector3(x+.2,-2,-2.2),new THREE.Vector3(x+Math.sin(i)*.7,.1,-2.5),new THREE.Vector3(x+.3,2.5,-2.6)]);garden.add(new THREE.Mesh(new THREE.TubeGeometry(curve,16,.018,5,false),stemMaterial));}
 const uniforms={uGarden:{value:targetRT.texture},uDepth:{value:targetRT.depthTexture},uSize:{value:new THREE.Vector2(1200,700)},uEye:{value:camera.position},uTime:{value:0},uRough:{value:.82}};
 const material=new THREE.ShaderMaterial({uniforms,vertexShader:glassVertex,fragmentShader:glassFragment});
 const pane=new THREE.Mesh(new THREE.PlaneGeometry(40,25),material);scene.add(pane);
 const target=new THREE.Vector2();let active=false,raf=0,last=0,lost=false;
 const size=()=>{const r=stage.getBoundingClientRect();const scale=Math.min(1,1200/r.width,Math.sqrt(800000/(r.width*r.height)));renderer.setSize(Math.max(1,Math.round(r.width*scale)),Math.max(1,Math.round(r.height*scale)),false);uniforms.uSize.value.set(canvas.width,canvas.height);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();targetRT.setSize(canvas.width,canvas.height);};
 new ResizeObserver(size).observe(stage);size();
 const stopDrag=bindGlassControls(stage,target);
 slider.addEventListener('input',()=>uniforms.uRough.value=Number(slider.value));reset.addEventListener('click',()=>{stopDrag();target.set(0,0);slider.value='.82';uniforms.uRough.value=.82;});
 function frame(t){raf=0;if(!active||document.hidden||lost)return;if(t-last>32){camera.position.x+=(target.x*.8-camera.position.x)*.07;camera.position.y+=(target.y*.4-camera.position.y)*.07;camera.lookAt(0,0,0);uniforms.uTime.value=reduced.matches?0:t*.001;leaves.forEach((leaf,i)=>{leaf.rotation.z=leaf.userData.angle+(reduced.matches?0:Math.sin(t*.00045+leaf.userData.phase)*.025);leaf.updateMatrix();foliage.setMatrixAt(i,leaf.matrix);});foliage.instanceMatrix.needsUpdate=true;renderer.info.reset();renderer.setRenderTarget(targetRT);renderer.render(garden,camera);renderer.setRenderTarget(null);renderer.render(scene,camera);last=t;}raf=requestAnimationFrame(frame);}
 function run(){if(active&&!document.hidden&&!lost&&!raf)raf=requestAnimationFrame(frame);}
 new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)run();else{cancelAnimationFrame(raf);raf=0;}},{rootMargin:'0px'}).observe(stage);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopDrag();cancelAnimationFrame(raf);raf=0;}else run();});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;stopDrag();stage.classList.remove('has-webgl');cancelAnimationFrame(raf);raf=0;});
 canvas.addEventListener('webglcontextrestored',()=>{lost=false;size();stage.classList.add('has-webgl');run();});
 // Read-only diagnostics for graphics and interaction regression checks.
 stage.glassState=()=>({active,dragging:stage.classList.contains('is-dragging'),target:{x:target.x,y:target.y},camera:{x:camera.position.x,y:camera.position.y},width:canvas.width,height:canvas.height,drawCalls:renderer.info.render.calls,lost});
}
