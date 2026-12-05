// Escena 3D del login: cajas de alimentos, plato y esferas flotando (Three.js local, sin CDN)
import * as THREE from './vendor/three.module.js';

let stop=null;
function webgl(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}}

function mount(host){
  if(stop)stop();
  const w=host.clientWidth||600,h=host.clientHeight||240;
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(w,h);renderer.shadowMap.enabled=true;
  renderer.domElement.className='hero3d';renderer.domElement.setAttribute('aria-hidden','true');
  host.appendChild(renderer.domElement);host.classList.add('live');

  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(38,w/h,.1,100);cam.position.set(0,2.6,6.6);cam.lookAt(0,.4,0);
  scene.add(new THREE.HemisphereLight(0xffffff,0x0d3a2f,1.0));
  const sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(4,8,5);sun.castShadow=true;scene.add(sun);

  const floor=new THREE.Mesh(new THREE.CircleGeometry(7,64),new THREE.MeshStandardMaterial({color:0x134a3c,roughness:.9}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.8;floor.receiveShadow=true;scene.add(floor);

  const g=new THREE.Group();scene.add(g);
  // plato
  const plate=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.1,.28,48),new THREE.MeshStandardMaterial({color:0xefe9d8,roughness:.4}));plate.castShadow=true;plate.position.y=-.55;g.add(plate);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.5,.07,16,64),new THREE.MeshStandardMaterial({color:0x2c4a6b,roughness:.4}));rim.rotation.x=Math.PI/2;rim.position.y=-.41;g.add(rim);
  const soup=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.2,.06,48),new THREE.MeshStandardMaterial({color:0xf0d98a,roughness:.6}));soup.position.y=-.38;g.add(soup);
  const cols=[0xfffaf0,0xe0933a,0x5c8a4b,0xe5484d];
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,r=.2+Math.random()*.8;
    const b=new THREE.Mesh(new THREE.SphereGeometry(.13+Math.random()*.1,16,16),new THREE.MeshStandardMaterial({color:cols[i%4],roughness:.5}));
    b.position.set(Math.cos(a)*r,-.28,Math.sin(a)*r);b.castShadow=true;g.add(b)}
  // cajas de entrega (Entrega Clara)
  const crates=[];
  [[-2.6,.1,-.6,0xc89b5a],[2.7,.05,-.4,0xd9ad6c],[-1.6,.9,-1.8,0xb98a4a],[1.9,1.0,-1.9,0xc89b5a]].forEach(([x,y,z,c],k)=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,.9,1.1),new THREE.MeshStandardMaterial({color:c,roughness:.8}));m.position.set(x,y-.2,z);m.rotation.y=k*.7;m.castShadow=true;scene.add(m);
    const band=new THREE.Mesh(new THREE.BoxGeometry(1.12,.12,1.12),new THREE.MeshStandardMaterial({color:0x16885a}));band.position.copy(m.position);band.rotation.copy(m.rotation);scene.add(band);crates.push(m,band)});
  // escudo de seguridad (Despensa Segura): esferas verdes flotando
  const orbs=[];
  for(let i=0;i<7;i++){const o=new THREE.Mesh(new THREE.IcosahedronGeometry(.18+Math.random()*.12,1),new THREE.MeshStandardMaterial({color:0x4ddb9c,emissive:0x0f6f48,roughness:.3}));
    o.userData={a:Math.random()*6.28,r:2.2+Math.random()*1.2,y:.6+Math.random()*1.6,s:.2+Math.random()*.3};scene.add(o);orbs.push(o)}

  let mx=0,my=0;
  const mv=e=>{const r=host.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5);my=((e.clientY-r.top)/r.height-.5)};
  host.addEventListener('pointermove',mv);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf,t0=performance.now(),alive=true;
  function tick(t){
    if(!alive)return;
    if(!document.body.contains(host)){stop();return}
    const s=(t-t0)/1000;
    g.rotation.y=reduce?0:s*.35;g.position.y=Math.sin(s*1.2)*.06;
    crates.forEach((c,i)=>{c.position.y+=Math.sin(s+i)*.0015});
    orbs.forEach(o=>{const u=o.userData,a=u.a+(reduce?0:s*u.s);o.position.set(Math.cos(a)*u.r,u.y+Math.sin(s*1.4+u.a)*.2,Math.sin(a)*u.r-1.2);o.rotation.y=s});
    cam.position.x+=((mx*3)-cam.position.x)*.05;cam.position.y+=((2.6-my*1.5)-cam.position.y)*.05;cam.lookAt(0,.4,0);
    renderer.render(scene,cam);raf=requestAnimationFrame(tick);
  }
  const ro=new ResizeObserver(()=>{const W=host.clientWidth,H=host.clientHeight;if(!W||!H)return;renderer.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix()});ro.observe(host);
  raf=requestAnimationFrame(tick);
  stop=()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();host.removeEventListener('pointermove',mv);renderer.dispose();renderer.domElement.remove();stop=null};
}
function check(){const h=document.getElementById('hero');if(h&&!h.querySelector('canvas')&&webgl()){try{mount(h)}catch(e){console.warn('3D no disponible',e)}}}
new MutationObserver(check).observe(document.getElementById('root'),{childList:true});
check();
