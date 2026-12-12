import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { SoftwareRenderer } from './software-renderer.js';
import { buildCar, disposeModel } from './car-model.js';
export function mountCar(el,{mode='exterior',selected=null,motion=true}={}){
 let renderer,gpu=false,frame,dirty=true,model,viewMode=mode,selection=selected;
 const canvas=document.createElement('canvas');
 try {const context=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});if(context){renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:true});gpu=true;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;}}catch{}
 if(!renderer){renderer=new SoftwareRenderer();}
 renderer.domElement.setAttribute('aria-label','Original three-dimensional Auralis One demonstrator. Drag to rotate; use the labeled controls for modes and components.');
 renderer.domElement.setAttribute('role','img');el.appendChild(renderer.domElement);
 const note=document.createElement('div');note.className='render-note';note.textContent=gpu?'Original kit geometry · interactive 3D':'Original kit geometry · software 3D';el.appendChild(note);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,100);
 camera.position.set(5.1,3.1,5.5);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.78,0);controls.enableDamping=gpu;controls.enablePan=false;controls.minDistance=5;controls.maxDistance=11;controls.maxPolarAngle=Math.PI*.48;controls.minPolarAngle=.25;controls.update();
 scene.add(new THREE.AmbientLight('#ffffff',gpu?2.2:.35));const light=new THREE.DirectionalLight('#f5f8ff',gpu?3:.55);light.position.set(3,8,5);scene.add(light);
 const fill=new THREE.DirectionalLight('#aecfff',gpu?1:.12);fill.position.set(-4,3,-2);scene.add(fill);
 const palette={};
 function update(m=viewMode,part=selection){viewMode=m;selection=part;if(model){scene.remove(model);disposeModel(model);}model=buildCar({mode:m,selected:part,coolingIssue:true});model.traverse(o=>{if(o.isMesh&&palette[o.userData.componentId]){const original=o.userData.baseColor;if(o.userData.componentId!=='body'||original==='#b8c9b9')o.material.color.set(palette[o.userData.componentId]);if(o.userData.componentId===part&&o.material.emissive){o.material.emissive.set('#bed461');o.material.emissiveIntensity=.2;}}if(!gpu&&o.isMesh){const old=o.material;o.material=new THREE.MeshBasicMaterial({color:old.color,transparent:old.transparent,opacity:old.opacity,side:old.side});old.dispose();}});scene.add(model);dirty=true;if(!document.body.classList.contains('motion-off')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)renderer.domElement.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});}
 update();
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;};
 const observer=new ResizeObserver(resize);observer.observe(el);resize();
 const change=()=>{dirty=true;};controls.addEventListener('change',change);
 let running=true;
 function tick(){if(!running)return;frame=requestAnimationFrame(tick);controls.update();if(dirty){renderer.render(scene,camera);if(!gpu)renderer.domElement.style.backgroundColor='transparent';dirty=false;}}
 tick();
 return {update,reset(){camera.position.set(5.1,3.1,5.5);controls.target.set(0,.78,0);controls.update();dirty=true;},dispose(){running=false;cancelAnimationFrame(frame);observer.disconnect();controls.removeEventListener('change',change);controls.dispose();disposeModel(model);renderer.dispose?.();if(gpu)renderer.forceContextLoss();el.replaceChildren();}};
}
