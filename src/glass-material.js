// Independent hammered-glass material. Finite-difference normals remain attached
// to the pane, not the viewport; the garden render target sits at a separate depth.
export const glassVertex=`varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const glassFragment=`precision highp float;
varying vec2 vUv;varying vec3 vWorld;uniform sampler2D uGarden,uDepth;uniform vec2 uSize;uniform vec3 uEye;uniform float uRough,uTime;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float heightAt(vec2 p){return noise(p)*.65+noise(p*2.2)*.23+noise(p*4.1)*.06;}
void main(){
 vec2 p=vWorld.xy*65.;float h=heightAt(p);float e=.06;
 vec2 slope=vec2(heightAt(p+vec2(e,0))-heightAt(p-vec2(e,0)),heightAt(p+vec2(0,e))-heightAt(p-vec2(0,e)))/(2.*e);
 vec3 N=normalize(vec3(-slope*(.8+uRough*1.2),1.));vec3 V=normalize(uEye-vWorld);
 vec2 screen=gl_FragCoord.xy/uSize;vec3 ray=refract(-V,N,1./1.48);vec3 flatRay=refract(-V,vec3(0.,0.,1.),1./1.48);vec2 bend=(ray.xy/max(.2,abs(ray.z)))-(flatRay.xy/max(.2,abs(flatRay.z)));vec2 refracted=screen+bend*(.008+uRough*.023);
 float depthSample=texture2D(uDepth,screen).r;float eyeDepth=20./(100.1-(depthSample*2.-1.)*99.9);float gap=clamp(eyeDepth-length(uEye-vWorld),.2,6.);float radius=.0007+uRough*.001*gap;vec3 garden=texture2D(uGarden,refracted).rgb*.28;
 for(int i=0;i<8;i++){float a=float(i)*.785398;vec2 d=vec2(cos(a),sin(a))*radius;garden+=texture2D(uGarden,refracted+d).rgb*.09;}
 // Embedded welded wire with dark core, illuminated edge and subpixel antialias.
 vec2 grid=vWorld.xy*9.;vec2 d=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.001));float wire=1.-smoothstep(.35,1.05,min(d.x,d.y));
 float wireEdge=1.-smoothstep(1.,2.,min(d.x,d.y));garden=mix(garden,vec3(.48,.52,.38),wireEdge*.23);garden=mix(garden,vec3(.12,.17,.10),wire*.32);
 vec3 L=normalize(vec3(-.65,1.4,1.8));vec3 H=normalize(L+V);float diffuse=max(dot(N,L),0.);float spec=pow(max(dot(N,H),0.),34.);
 float broad=exp(-pow((vWorld.x+2.1+uEye.x*2.)*.27,2.)-pow((vWorld.y-2.+uEye.y)*.38,2.));
 float fresnel=.045+.955*pow(1.-max(dot(N,V),0.),5.);
 vec3 reflected=vec3(.9,.94,.81)*(spec*.65+broad*.17+fresnel*.22);
 vec3 color=garden*(.92+diffuse*.08)+reflected*(.3+uRough*.7);
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
