import * as THREE from 'three';
// Offline CPU fallback for browsers without WebGL. A depth buffer avoids the
// triangle-order artifacts of painter-only SVG projections on the original kit.
export class SoftwareRenderer {
 constructor(){this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d',{alpha:true});this.width=600;this.height=400;}
 setSize(w,h){const scale=Math.min(1,820/w,600/h);this.width=Math.max(1,Math.round(w*scale));this.height=Math.max(1,Math.round(h*scale));this.domElement.width=this.width;this.domElement.height=this.height;this.domElement.style.width=w+'px';this.domElement.style.height=h+'px';}
 setPixelRatio(){}setClearColor(){}setQuality(){}dispose(){}
 render(scene,camera){
  const W=this.width,H=this.height,N=W*H,im=this.ctx.createImageData(W,H),pixels=im.data,depth=new Float32Array(N);depth.fill(Infinity);
  const translucentDepth=new Float32Array(N);translucentDepth.fill(Infinity);const translucentColor=new Uint8ClampedArray(N*4);
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
  const vp=new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),mvp=new THREE.Matrix4(),normalMat=new THREE.Matrix3();
  const light=new THREE.Vector3(.5,.85,.6).normalize();const normal=new THREE.Vector3();
  const meshes=[],lines=[];scene.traverseVisible(o=>{if(o.isMesh&&o.geometry?.attributes.position)meshes.push(o);if(o.isLineSegments)lines.push(o);});
  function project(o){mvp.multiplyMatrices(vp,o.matrixWorld);const m=mvp.elements,p=o.geometry.attributes.position,points=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),iw=1/(m[3]*x+m[7]*y+m[11]*z+m[15]);points[i*3]=(m[0]*x+m[4]*y+m[8]*z+m[12])*iw*W*.5+W*.5;points[i*3+1]=H*.5-(m[1]*x+m[5]*y+m[9]*z+m[13])*iw*H*.5;points[i*3+2]=(m[2]*x+m[6]*y+m[10]*z+m[14])*iw;}return points;}
  for(const o of meshes){
   const mat=Array.isArray(o.material)?o.material[0]:o.material;if(!mat||mat.opacity<.015)continue;
   const transparent=mat.transparent&&mat.opacity<.98,alpha=transparent?Math.min(mat.opacity,.6):1,points=project(o),g=o.geometry,idx=g.index,norm=g.attributes.normal,count=idx?idx.count:g.attributes.position.count;
   normalMat.getNormalMatrix(o.matrixWorld);const hex=mat.color.getHex(THREE.SRGBColorSpace),red=(hex>>16)&255,green=(hex>>8)&255,blue=hex&255;
   for(let f=0;f<count;f+=3){
    const a=(idx?idx.getX(f):f),b=(idx?idx.getX(f+1):f+1),c=(idx?idx.getX(f+2):f+2),ax=points[a*3],ay=points[a*3+1],az=points[a*3+2],bx=points[b*3],by=points[b*3+1],bz=points[b*3+2],cx=points[c*3],cy=points[c*3+1],cz=points[c*3+2];
    if(az< -1||bz< -1||cz< -1)continue;
    const area=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(area)<.001)continue;
    const minx=Math.max(0,Math.floor(Math.min(ax,bx,cx))),maxx=Math.min(W-1,Math.ceil(Math.max(ax,bx,cx))),miny=Math.max(0,Math.floor(Math.min(ay,by,cy))),maxy=Math.min(H-1,Math.ceil(Math.max(ay,by,cy)));
    let shade=.88;if(norm){normal.set((norm.getX(a)+norm.getX(b)+norm.getX(c))/3,(norm.getY(a)+norm.getY(b)+norm.getY(c))/3,(norm.getZ(a)+norm.getZ(b)+norm.getZ(c))/3).applyMatrix3(normalMat).normalize();shade=.64+.36*Math.max(0,normal.dot(light));}
    const r=red*shade,gg=green*shade,bb=blue*shade,inv=1/area;
    for(let y=miny;y<=maxy;y++){for(let x=minx;x<=maxx;x++){
     const u=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))*inv;if(u<-.0001)continue;
     const v=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))*inv;if(v<-.0001||u+v>1.0001)continue;
     const z=u*az+v*bz+(1-u-v)*cz,k=y*W+x;if(z>=depth[k])continue;
     const q=k*4;if(transparent){if(z<translucentDepth[k]){translucentDepth[k]=z;translucentColor[q]=r;translucentColor[q+1]=gg;translucentColor[q+2]=bb;translucentColor[q+3]=Math.round(alpha*255);}}
     else{depth[k]=z;pixels[q]=r;pixels[q+1]=gg;pixels[q+2]=bb;pixels[q+3]=255;}
    }}
   }
  }
  for(let k=0;k<N;k++){if(translucentDepth[k]>=depth[k])continue;const q=k*4,a=translucentColor[q+3]/255,b=pixels[q+3]/255,oa=a+b*(1-a);if(!oa)continue;for(let j=0;j<3;j++)pixels[q+j]=(translucentColor[q+j]*a+pixels[q+j]*b*(1-a))/oa;pixels[q+3]=oa*255;}
  this.ctx.clearRect(0,0,W,H);this.ctx.putImageData(im,0,0);
  // Digital wire overlays deliberately reveal the original hidden structure.
  for(const o of lines){const p=project(o),mat=o.material;this.ctx.strokeStyle='#'+mat.color.getHexString();this.ctx.globalAlpha=mat.opacity??1;this.ctx.lineWidth=.8;this.ctx.beginPath();for(let i=0;i<p.length;i+=6){this.ctx.moveTo(p[i],p[i+1]);this.ctx.lineTo(p[i+3],p[i+4]);}this.ctx.stroke();}this.ctx.globalAlpha=1;
 }
}
