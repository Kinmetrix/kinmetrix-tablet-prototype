import * as THREE from 'three';
import {GLTFLoader} from './vendor/three/GLTFLoader.js';
import {RoomEnvironment} from './vendor/three/RoomEnvironment.js';

const ANGLES=[0,45,90,135,180,225,270,315];
const LOOK=new THREE.Vector3(0,1.10,0.14);
const CAM={pos:[-4.2,1.24,0.02],zoom:0.54};
const VIEW_VERTICAL=0.84;
const THUMB_HALF=VIEW_VERTICAL*0.4;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);

const engine={
  renderer:null,scene:null,camera:null,rotator:null,rotatorForward:null,
  host:null,headSprite:null,thumbs:{},ready:false,padAngle:0,ro:null,raf:0
};

function material(color,roughness=0.78){
  return new THREE.MeshStandardMaterial({color,roughness,metalness:0.02});
}

function punchBlack(tex){
  const img=tex.image;
  const c=document.createElement('canvas');
  c.width=img.width;
  c.height=img.height;
  const ctx=c.getContext('2d');
  ctx.drawImage(img,0,0);
  const data=ctx.getImageData(0,0,c.width,c.height);
  for(let i=0;i<data.data.length;i+=4){
    if(data.data[i]+data.data[i+1]+data.data[i+2]<48) data.data[i+3]=0;
  }
  ctx.putImageData(data,0,0);
  const out=new THREE.CanvasTexture(c);
  out.colorSpace=THREE.SRGBColorSpace;
  return out;
}

function padQuaternion(deg){
  const extra=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),THREE.MathUtils.degToRad(deg));
  return engine.rotatorForward.clone().multiply(extra);
}

function setPadAngle(deg){
  if(!engine.rotator||!engine.rotatorForward)return;
  engine.rotator.quaternion.copy(padQuaternion(deg));
  engine.padAngle=deg;
}

function renderOnce(){
  if(!engine.renderer||!engine.scene)return;
  engine.renderer.render(engine.scene,engine.camera);
}

function resize(){
  if(!engine.host||!engine.renderer||!engine.camera)return;
  const w=Math.max(1,engine.host.clientWidth);
  const h=Math.max(1,engine.host.clientHeight);
  engine.renderer.setSize(w,h,false);
  const aspect=w/h;
  const vertical=VIEW_VERTICAL;
  engine.camera.left=-vertical*aspect/2;
  engine.camera.right=vertical*aspect/2;
  engine.camera.top=vertical/2;
  engine.camera.bottom=-vertical/2;
  engine.camera.updateProjectionMatrix();
  renderOnce();
}

function fillThumbs(){
  document.querySelectorAll('[data-wr-thumb]').forEach(img=>{
    const src=engine.thumbs[Number(img.dataset.wrThumb)];
    if(src) img.src=src;
  });
}

async function captureThumbs(){
  if(!engine.renderer||Object.keys(engine.thumbs).length) return;
  if(engine.headSprite) engine.headSprite.visible=true;
  engine.renderer.setSize(160,160,false);
  engine.camera.left=-THUMB_HALF;
  engine.camera.right=THUMB_HALF;
  engine.camera.top=THUMB_HALF;
  engine.camera.bottom=-THUMB_HALF;
  engine.camera.position.set(...CAM.pos);
  engine.camera.zoom=CAM.zoom;
  engine.camera.updateProjectionMatrix();
  for(const angle of ANGLES){
    setPadAngle(angle);
    engine.camera.lookAt(LOOK);
    engine.renderer.render(engine.scene,engine.camera);
    engine.thumbs[angle]=engine.renderer.domElement.toDataURL('image/jpeg',0.88);
  }
  fillThumbs();
}

function applyView(padAngle,immediate){
  if(engine.raf) cancelAnimationFrame(engine.raf);
  const fromDeg=engine.padAngle;
  if(!engine.camera) return;
  if(engine.headSprite) engine.headSprite.visible=true;
  const dest=V(...CAM.pos);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const snap=immediate||reduce;
  if(snap){
    setPadAngle(padAngle);
    engine.camera.position.copy(dest);
    engine.camera.lookAt(LOOK);
    engine.camera.zoom=CAM.zoom;
    engine.camera.updateProjectionMatrix();
    renderOnce();
    return;
  }
  const startCam=engine.camera.position.clone();
  const startZoom=engine.camera.zoom;
  const destPad=engine.rotatorForward?padQuaternion(padAngle):null;
  const originPad=engine.rotator?engine.rotator.quaternion.clone():null;
  const t0=performance.now();
  function step(now){
    const u=Math.min(1,(now-t0)/280);
    const e=1-Math.pow(1-u,3);
    engine.camera.position.lerpVectors(startCam,dest,e);
    engine.camera.zoom=startZoom+(CAM.zoom-startZoom)*e;
    engine.camera.lookAt(LOOK);
    engine.camera.updateProjectionMatrix();
    if(engine.rotator&&originPad&&destPad) engine.rotator.quaternion.slerpQuaternions(originPad,destPad,e);
    if(u>=1) engine.padAngle=padAngle;
    renderOnce();
    if(u<1) engine.raf=requestAnimationFrame(step);
  }
  if(fromDeg===padAngle){
    setPadAngle(padAngle);
    renderOnce();
    return;
  }
  engine.raf=requestAnimationFrame(step);
}

let enginePromise;
function ensureEngine(){
  if(!enginePromise) enginePromise=initEngine();
  return enginePromise;
}

async function initEngine(){
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0xffffff,1);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=0.91;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0xffffff);
  const camera=new THREE.OrthographicCamera(-0.4,0.4,0.4,-0.4,0.01,20);
  const pmrem=new THREE.PMREMGenerator(renderer);
  scene.environment=pmrem.fromScene(new RoomEnvironment(),0.02).texture;
  scene.environmentIntensity=0.4;
  scene.add(new THREE.HemisphereLight(0xffffff,0x959aa2,1.15));
  const key=new THREE.DirectionalLight(0xffffff,2.4);
  key.position.set(-3,5,-3);
  scene.add(key);
  const fill=new THREE.DirectionalLight(0xffffff,0.9);
  fill.position.set(3,2,1);
  scene.add(fill);
  const mats={
    shell:material('#cdd0d2',0.78),
    hardware:material('#92989d',0.7),
    padding:material('#5d646a',0.88),
    sensor:material('#454b51',0.88)
  };
  const gltf=await new GLTFLoader().loadAsync('./assets/models/kinmetrix-v3.glb');
  const model=gltf.scene;
  model.updateMatrixWorld(true);
  const rotator=model.getObjectByName('Rotator');
  if(rotator){
    rotator.quaternion.copy(rotator.parent.getWorldQuaternion(new THREE.Quaternion()).invert())
      .multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),-Math.PI/2));
    model.updateMatrixWorld(true);
    engine.rotator=rotator;
    engine.rotatorForward=rotator.quaternion.clone();
  }
  model.traverse(o=>{
    if(!o.isMesh) return;
    const name=o.name;
    const original=o.material;
    o.material=/Cover|Front_Car|Bottom_Platform|Eveyrthing|Top_of_Machine/.test(name)?mats.shell:mats.hardware;
    if(['New13611362','New13011302','New13031304'].includes(name)) o.material=mats.padding;
    if(['New10961097','New10901091','NTP0009Loa11171118'].includes(name)) o.material=mats.sensor;
    original.dispose();
  });
  scene.add(model);
  const ipad=model.getObjectByName('Ipad_Holder');
  if(ipad) ipad.visible=false;
  const lower=model.getObjectByName('Eveyrthing_but_Top');
  if(lower) lower.visible=false;
  const personMap=await new THREE.TextureLoader().loadAsync('./assets/renders/isokinetic-person-v2.png');
  personMap.colorSpace=THREE.SRGBColorSpace;
  const punched=punchBlack(personMap);
  const headSprite=new THREE.Mesh(
    new THREE.PlaneGeometry(1.55,1.55),
    new THREE.MeshBasicMaterial({map:punched,transparent:true,depthWrite:true,side:THREE.DoubleSide})
  );
  headSprite.rotation.order='YXZ';
  // Source art slumps toward the pad; slight pitch back for neutral standing range.
  headSprite.rotation.set(-0.17,-Math.PI/2,0.04);
  headSprite.position.set(0,1.11,0.17);
  headSprite.scale.setScalar(0.75);
  scene.add(headSprite);
  engine.headSprite=headSprite;
  engine.renderer=renderer;
  engine.scene=scene;
  engine.camera=camera;
  engine.ready=true;
  await captureThumbs();
}

function attach(host,angle){
  if(!host) return;
  engine.host=host;
  ensureEngine().then(()=>{
    if(engine.host!==host) return;
    host.replaceChildren(engine.renderer.domElement);
    host.setAttribute('data-ready','');
    if(engine.ro) engine.ro.disconnect();
    engine.ro=new ResizeObserver(resize);
    engine.ro.observe(host);
    applyView(angle,true);
    fillThumbs();
    resize();
  }).catch(err=>{
    host.replaceChildren();
    console.error(err);
  });
}

function setAngle(angle,{animate=true}={}){
  if(!engine.ready){
    ensureEngine().then(()=>applyView(angle,!animate));
    return;
  }
  applyView(angle,!animate);
}

function detach(){
  if(engine.raf) cancelAnimationFrame(engine.raf);
  engine.raf=0;
  if(engine.ro){engine.ro.disconnect();engine.ro=null;}
  engine.host=null;
}

window.WorkingRangeCue={attach,setAngle,detach,fillThumbs};
