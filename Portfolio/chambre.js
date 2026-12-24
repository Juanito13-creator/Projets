(() => {
const bloc=document.querySelector('#chambre');
if(!bloc||!window.THREE)return;
const L=[[[[0.499,-0.074],[0.488,-0.042],[0.46,-0.019],[0.412,-0.023],[0.366,-0.045],[0.333,-0.084],[0.318,-0.117],[0.318,-0.125],[0.34,-0.146],[0.346,-0.167],[0.345,-0.19],[0.333,-0.227],[0.299,-0.287],[0.274,-0.312],[0.247,-0.324],[0.237,-0.313],[0.236,-0.299],[0.262,-0.256],[0.288,-0.198],[0.303,-0.139],[0.303,-0.095],[0.286,-0.063],[0.25,-0.042],[0.204,-0.042],[0.174,-0.058],[0.156,-0.076],[0.137,-0.106],[0.117,-0.168],[0.107,-0.235],[0.107,-0.336],[0.09,-0.354],[0.072,-0.36],[0.053,-0.35],[0.046,-0.322],[0.054,-0.279],[0.09,-0.183],[0.099,-0.139],[0.099,-0.107],[0.08,-0.065],[0.064,-0.049],[0.03,-0.032],[0.012,-0.027],[-0.025,-0.027],[-0.08,-0.045],[-0.102,-0.061],[-0.121,-0.084],[-0.137,-0.122],[-0.143,-0.12],[-0.154,-0.097],[-0.17,-0.08],[-0.222,-0.042],[-0.256,-0.03],[-0.296,-0.024],[-0.396,-0.034],[-0.405,-0.043],[-0.417,-0.042],[-0.443,-0.058],[-0.478,-0.087],[-0.496,-0.121],[-0.5,-0.169],[-0.485,-0.213],[-0.469,-0.236],[-0.395,-0.319],[-0.339,-0.365],[-0.266,-0.41],[-0.216,-0.416],[-0.193,-0.408],[-0.156,-0.372],[-0.133,-0.325],[-0.118,-0.268],[-0.116,-0.211],[-0.121,-0.172],[-0.136,-0.125],[-0.11,-0.131],[-0.09,-0.151],[-0.081,-0.182],[-0.095,-0.3],[-0.095,-0.351],[-0.087,-0.39],[-0.064,-0.427],[-0.042,-0.445],[-0.012,-0.457],[0.027,-0.457],[0.071,-0.443],[0.105,-0.424],[0.11,-0.414],[0.116,-0.416],[0.123,-0.41],[0.131,-0.41],[0.156,-0.428],[0.19,-0.423],[0.225,-0.408],[0.287,-0.365],[0.4,-0.256],[0.458,-0.185],[0.462,-0.172],[0.469,-0.168],[0.488,-0.133],[0.496,-0.106]],[[-0.318,-0.128],[-0.3,-0.131],[-0.281,-0.151],[-0.271,-0.172],[-0.266,-0.199],[-0.27,-0.278],[-0.281,-0.305],[-0.294,-0.317],[-0.322,-0.31],[-0.34,-0.293],[-0.357,-0.263],[-0.365,-0.239],[-0.366,-0.201],[-0.359,-0.164],[-0.338,-0.134]]],[[[0.074,0.434],[0.046,0.4],[0.032,0.355],[0.003,0.182],[-0.028,0.174],[-0.065,0.152],[-0.084,0.125],[-0.087,0.092],[-0.076,0.064],[-0.061,0.044],[-0.03,0.027],[-0.012,0.022],[0.04,0.027],[0.066,0.04],[0.086,0.059],[0.113,0.044],[0.158,0.029],[0.201,0.022],[0.268,0.023],[0.325,0.045],[0.35,0.068],[0.361,0.091],[0.365,0.11],[0.362,0.152],[0.354,0.177],[0.34,0.196],[0.322,0.215],[0.292,0.234],[0.245,0.248],[0.193,0.245],[0.191,0.239],[0.205,0.222],[0.215,0.195],[0.216,0.172],[0.21,0.154],[0.186,0.139],[0.159,0.141],[0.129,0.154],[0.143,0.246],[0.162,0.293],[0.189,0.315],[0.229,0.305],[0.232,0.34],[0.224,0.37],[0.199,0.405],[0.159,0.434],[0.12,0.445],[0.105,0.445]]],[[[-0.019,0.445],[-0.046,0.459],[-0.089,0.457],[-0.128,0.437],[-0.164,0.408],[-0.196,0.427],[-0.226,0.423],[-0.281,0.39],[-0.314,0.356],[-0.331,0.331],[-0.339,0.312],[-0.339,0.289],[-0.329,0.272],[-0.376,0.178],[-0.396,0.121],[-0.396,0.056],[-0.376,0.025],[-0.348,0.014],[-0.319,0.014],[-0.283,0.022],[-0.243,0.044],[-0.221,0.07],[-0.221,0.077],[-0.236,0.096],[-0.243,0.128],[-0.241,0.164],[-0.236,0.173],[-0.173,0.167],[-0.121,0.174],[-0.089,0.189],[-0.065,0.209],[-0.054,0.232],[-0.054,0.271],[-0.065,0.289],[-0.089,0.304],[-0.097,0.304],[-0.111,0.286],[-0.143,0.263],[-0.195,0.248],[-0.204,0.25],[-0.205,0.256],[-0.188,0.296],[-0.146,0.315],[-0.115,0.323],[-0.085,0.323],[-0.063,0.315],[-0.042,0.296],[-0.033,0.297],[-0.019,0.309],[0.002,0.341],[0.006,0.365],[0.001,0.418]]]],T=THREE,S=new T.Scene(),C=new T.PerspectiveCamera(32,1,.1,200),R=new T.WebGLRenderer({antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;bloc.appendChild(R.domElement);
const M=(c,e=0)=>new T.MeshStandardMaterial({color:c,roughness:.6,emissive:c,emissiveIntensity:e});
function add(g,m,x,y,z,p=S){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function box(w,h,d,c,x,y,z,e,p){const r=Math.min(w,h,d)*.25,s=new T.Shape(),a=w/2-r,b=h/2-r;
s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);s.absarc(a,-b,r,Math.PI*1.5,Math.PI*2);
const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelThickness:r,bevelSize:r*.3,bevelOffset:-r*.3,bevelSegments:3,curveSegments:5});g.translate(0,0,-d/2+r);return add(g,M(c,e),x,y,z,p)}
const ball=(r,c,x,y,z,e,p)=>add(new T.SphereGeometry(r,20,14),M(c,e),x,y,z,p);
const cyl=(r,h,c,x,y,z,e,p)=>add(new T.CylinderGeometry(r,r,h,32),M(c,e),x,y,z,p);
// pièce
box(12,.5,12,0x5b4bb5,0,-.25,0);box(12,7,.4,0x8f8cf0,0,3.5,-6.2);box(.4,7,12,0x7a6ade,-6.2,3.5,0);
box(11.8,.12,.12,0xff9cf0,0,6.7,-5.95,1);box(.12,.12,11.8,0x8fd8ff,-5.95,6.7,0,1);
cyl(2.7,.06,0xb9a8ff,0,.03,.4);cyl(1.9,.08,0x9d86f5,0,.05,.4);
// fenêtre
box(3,2.6,.15,0xf3d6ff,2.6,4.3,-5.95);box(2.7,2.3,.16,0x1c1a5c,2.6,4.3,-5.92,.6);ball(.35,0xfff0d0,3.3,4.9,-5.85,.9);
for(const[x,y]of[[1.7,5],[2.2,3.8],[3,3.5],[2.5,4.7]])ball(.05,0xffffff,x,y,-5.83,1);
box(.1,2.3,.1,0xf3d6ff,2.6,4.3,-5.8);
// bureau et PC
box(4.6,.22,2,0xf6e9ff,-2.6,2,-4.8);for(const x of[-4.7,-.5])box(.22,2,1.7,0xf4c9a8,x,1,-4.8);
box(2.4,1.45,.14,0x2a2160,-2.9,3.25,-5.25);box(2.22,1.27,.05,0x7fa8ff,-2.9,3.25,-5.16,.75);
box(.25,.5,.15,0x2a2160,-2.9,2.35,-5.3);box(1,.08,.5,0x2a2160,-2.9,2.15,-5.2);
box(.85,1.5,1.2,0xe9ddff,-.95,2.87,-4.95);for(const y of[2.5,3.2])add(new T.TorusGeometry(.24,.05,10,32),M(0xd47bff,1),-.95,y,-4.32);
box(1.7,.1,.6,0xc9b8ff,-3,2.17,-4.3);for(let i=0;i<8;i++)for(let j=0;j<3;j++)box(.14,.07,.12,0xffffff,-3.65+i*.19,2.24,-4.47+j*.17,.2);
box(.25,.14,.38,0xff9cf0,-1.8,2.18,-4.3,.3);cyl(.18,.35,0xf4c9a8,-4.45,2.28,-4.5);
// chaise
box(1.3,.3,1.2,0x9b6bff,-2.9,1.3,-2.9);box(1.3,1.8,.3,0x9b6bff,-2.9,2.35,-2.3);box(.6,1.4,.08,0xf4c9a8,-2.9,2.35,-2.12);
cyl(.12,1,0x2a2160,-2.9,.65,-2.9);cyl(.7,.12,0x2a2160,-2.9,.12,-2.9);
// lit
box(2.8,.7,4.6,0xf6e9ff,-4.5,.35,2.5);box(2.85,.35,3.2,0x8b73ee,-4.5,.85,3.2);box(2,.4,.9,0xffd9f5,-4.5,.95,.85);box(2.9,1.8,.3,0xf4c9a8,-4.5,.9,.1);
// étagère, livres, affiches
box(.8,.14,3,0xf6e9ff,-5.6,4.1,-2.6);[0xff9cf0,0x8fd8ff,0xf4c9a8,0xf6e9ff,0x9b6bff].forEach((c,i)=>box(.55,.8+(i%2)*.2,.22,c,-5.6,4.6+(i%2)*.1,-3.6+i*.28));
ball(.3,0xffd9f5,-5.6,4.47,-1.6,.5);
for(const[z,c]of[[1.4,0x8fd8ff],[3.4,0xff9cf0]]){box(.1,2,1.5,0xf6e9ff,-5.95,3.8,z);box(.12,1.75,1.25,0x4a3aa8,-5.93,3.8,z);ball(.4,c,-5.86,4,z,.4)}
// plante et lampe
cyl(.45,.8,0xf4c9a8,4.9,.4,-4.9);for(let i=0;i<9;i++)ball(.42,0x6fd6c8,4.9+Math.sin(i*2.4)*.45,1.1+i*.15,-4.9+Math.cos(i*2.4)*.45);
cyl(.5,.1,0xf6e9ff,4.8,.05,3.8);cyl(.07,3,0xf6e9ff,4.8,1.5,3.8);ball(.55,0xffd9f5,4.8,3.3,3.8,.85);
// logo
const logo=new T.Group();S.add(logo);const W=3.9,V=a=>a.map(p=>new T.Vector2(p[0]*W,p[1]*W));
for(const[o,...h]of L){const s=new T.Shape(V(o));h.forEach(q=>s.holes.push(new T.Path(V(q))));
const g=new T.ExtrudeGeometry(s,{depth:.75,bevelThickness:.14,bevelSize:.05,bevelSegments:5});g.translate(0,0,-.375);
add(g,[M(0xedb8ee,.2),M(0xf5c08a,.2)],0,0,0,logo)}
cyl(1.3,.3,0xf6e9ff,0,.2,.4);add(new T.TorusGeometry(1.32,.05,10,64),M(0xd47bff,1),0,.3,.4).rotation.x=Math.PI/2;
// lumières
S.add(new T.HemisphereLight(0xcdd4ff,0x3a1d6e,.55));
const d=new T.DirectionalLight(0xfff0ff,.45);d.position.set(6,12,8);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.bias=-.0005;
Object.assign(d.shadow.camera,{left:-10,right:10,top:10,bottom:-10});S.add(d);
for(const[c,i,x,y,z]of[[0xb266ff,.9,0,1,.6],[0x5fb4ff,.9,-2.9,3.3,-4],[0xff8ae0,.6,4.6,3.3,3.6]]){const l=new T.PointLight(c,i,9);l.position.set(x,y,z);S.add(l)}
// caméra
let a=.75,b=.45,r=27,auto=0;const P=new Map();const cv=R.domElement;
const lim=()=>{a=Math.max(.05,Math.min(1.5,a));b=Math.max(.1,Math.min(1.1,b));r=Math.max(9,Math.min(50,r))};
cv.onpointerdown=e=>{P.set(e.pointerId,e);cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=e=>P.delete(e.pointerId);
cv.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;if(P.size>1){const q=[...P.values()].find(v=>v.pointerId!=e.pointerId);r*=Math.hypot(o.clientX-q.clientX,o.clientY-q.clientY)/(Math.hypot(e.clientX-q.clientX,e.clientY-q.clientY)||1)}else{a-=(e.clientX-o.clientX)*.006;b+=(e.clientY-o.clientY)*.006}P.set(e.pointerId,e);lim()};
// Zoom avec Ctrl + molette (ou pincement) pour ne pas bloquer le défilement de la page
cv.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();r*=1+e.deltaY*.005;lim()},{passive:false});
cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','Chambre Flow en 3D. Flèches pour tourner.');
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!k)return;e.preventDefault();a+=k[0];b+=k[1];lim()});
new ResizeObserver(()=>{const w=bloc.clientWidth,h=bloc.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.zoom=Math.min(1,C.aspect*.85);C.updateProjectionMatrix()}).observe(bloc);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function dessiner(t){const k=calm?0:t/1000;logo.position.set(0,2.35+Math.sin(k*1.5)*.12,.4);logo.rotation.y=.65+Math.sin(k*.6)*.5;
C.position.set(r*Math.cos(b)*Math.sin(a),2.4+r*Math.sin(b),r*Math.cos(b)*Math.cos(a));C.lookAt(0,2.4,0);R.render(S,C)}
// L’animation s’arrête quand la chambre n’est plus visible
new IntersectionObserver(([v])=>R.setAnimationLoop(v.isIntersecting?dessiner:null)).observe(bloc);
})();