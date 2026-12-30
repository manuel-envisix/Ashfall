// The Rabenpass courtyard. Local +Z points out of a facade; dimensions in metres.
import * as T from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";
const {sin,cos,PI,abs,max,min}=Math;
const both=[-1,1];
const state={coverOpen:false,drained:false,carried:false,delivered:false,doorOpen:false,wheel:false,permanent:false,lowWater:false};
let needsStroke=false;
export function setWorkshop(flags={}){
  if(flags.wheel&&!state.wheel)needsStroke=true;
  Object.assign(state,flags);
}
export const homes=[
  // x, z, width, length, eaves, angle
  [11,-10,5.6,5.65,5.2,-.8],
  [-11.4,-9,6.1,5,4.05,.8],
  [10.5,-18.5,5.1,5,4,-.23],
  [8.6,15,4.2,5.1,5,-1.23],
  [-10,16,5.3,6.3,3.8,1.87],
  [9.4,-43,6.4,5,6.5,-.4],
  [-10.8,-42.9,5.2,5.4,4,.27],
];
export function solid(x,z){
 if(abs(z-11.3)<.66 && abs(x)>3.92&&abs(x)<15.8 && !(x>4.65 && x<6.88))return true;
 if(x < -17.3 && abs(z+22)<6)return true;
 if(x<-5.7&&x>-12.5&&z>-.5&&z<5.5)return true;
 if(x<-3.76&&x>-5.38&&abs(z+2)<2.06)return true;
 if(x>6.97&&x<12.66&&z>-.9&&z<6.46)return true;
 if(x< -14.9&&x> -19&&z< -26.4&&z> -30)return true;
 for(let [a,b,w,d,,r] of homes){
   let dx=x-a,dz=z-b;
   if(abs(dx*cos(r)-dz*sin(r))<w/2+.18 && abs(dz*cos(r)+dx*sin(r))<d/2+.18)return true;
 }
 return false
}
export function flagHeight(x,z){
 if(x>4.75&&x<6.88&&z>5.87&&z<10.3)return Math.min(9,Math.ceil((10.3-z)/.41))*.133;
 if(x>5.62&&x<7.2&&z>=.02&&z<=5.87)return Math.min(1.197,(x-5.62)*3.47,z*.9);
 if(z<-25.6&&z>-29.8&&x< -12&&x>-18)return .7;
}
export function constructPass({scene,cam,height,map,smoke,flare,low}){
 let seed=34161;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const root=new T.Group();
 scene.add(root);
 function G(parent,x=0,y=0,z=0,rot=0){
  let g=new T.Group();g.position.set(x,y,z);g.rotation.y=rot;parent.add(g);return g
 }
 const mat=(color,name,extra={})=>new T.MeshStandardMaterial({color,...(name?{map:map(name)}:{}),...extra});
 const wood=mat(0x865b3f,"oakwoodplanks"),pine=mat(0xba8856,"oakwoodplanks"),dark=mat(0x503b31,"oakwoodplanks"),brick=mat(0xad9d89,"castlebrick01"),rock=mat(0xaca59a,"rockface03"),lime=mat(0xffe6bc,"roughplaster03"),roof=mat(0xd98657,"roofslates02"),shadow=mat(0x221b18),steel=mat(0x545353,null,{metalness:.43,roughness:.5}),rope=mat(0xad9062,"brownleather"),canvas=mat(0xe4cfab,"roughplaster03"),crimson=mat(0x963c25,"roughplaster03"),linen=mat(0xb69267,"roughplaster03"),moss=mat(0x717d3b,"forestground04"),glow=new T.MeshBasicMaterial({color:0xffc269});
 for(let m of [brick,rock,roof,lime,wood,pine]){
   if(!low){m.bumpMap=m.map;m.bumpScale=.035}
 }
 function obj(p,g,m,x,y,z){
  const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);return o
 }
 function b(p,m,x,y,z,w,h,d){
  const g=new T.BoxGeometry(w,h,d);
  if(m.map){
   const {uv}=g.attributes,xf=rnd(),yf=rnd();
   const size=m===wood||m===pine||m===dark?1.64:m===roof?2.45:m===brick?3.8:2.6
   for(let i=0;i<24;i++){
    const u=i<8?d:w,v=i>=8&&i<16?d:h;
    let a=uv.getX(i)*u/size,k=uv.getY(i)*v/size;
    if(v>u&&(m===wood||m===pine||m===dark))[a,k]=[k,a]
    uv.setXY(i,xf+a,yf+k)
   }
  }
  return obj(p,g,m,x,y,z)
 }
 function c(p,m,x,y,z,r,h,r2=r,n=12){
  return obj(p,new T.CylinderGeometry(r,r2,h,n),m,x,y,z)
 }
 function span(p,m,a,z,width,depth=width,round=false){
  const d=new T.Vector3(...z).sub(new T.Vector3(...a)),l=d.length();
  const o=round?c(p,m,...a,width/2,l,width/2,7):b(p,m,...a,width,l,depth);
  o.position.addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o
 }
 function hoop(p,m,x,y,z,r,d){
  return obj(p,new T.TorusGeometry(r,d,5,20),m,x,y,z)
 }
 function batch(p){
   // Static construction groups are fused in local space. Moving mechanisms stay separate.
   p.updateWorldMatrix(true,true);
   const inv=p.matrixWorld.clone().invert(),byMaterial=new Map();
   p.traverse(o=>{
    if(!o.isMesh)return
    let a=byMaterial.get(o.material)||[]
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    a.push(g);byMaterial.set(o.material,a)
   })
   p.clear();
   for(let [m,a] of byMaterial){
    let o=obj(p,mergeGeometries(a),m,0,0,0);
    o.castShadow=o.receiveShadow=true
   }
   return p
 }
 function barrel(p,x,y,z,s=1){
  const q=G(p,x,y,z,rnd()*6);q.scale.setScalar(s)
  c(q,pine,0,.24,0,.36,.48,.31,14);c(q,pine,0,.72,0,.31,.48,.36,14);
  for(let i of [.07,.34,.64,.89])c(q,steel,0,i,0,.369-.099*abs(i-.48),.06,.369-.099*abs(i-.48),14)
  c(q,dark,0,.961,0,.28,.02)
 }
 function crate(p,x,y,z,s=1){
  let q=G(p,x,y,z,rnd()*.12);q.scale.setScalar(s)
  b(q,wood,0,.4,0,1.05,.8,.82)
  for(let f of both){
   for(let i of [.07,.75])b(q,pine,0,i,.43*f,1.16,.11,.07)
   for(let i of both)b(q,pine,i*.51,.42,.43*f,.1,.76,.09)
   span(q,pine,[-.42,.12,.445*f],[.42,.7,.445*f],.1,.05)
  }
 }
 function beamWall(p,w,h,z,stories=1,detail=true){
  for(let a of both)b(p,dark,w*a/2,h/2,z,.2,h,.21)
  for(let i=1;i<=stories;i++){
   let floor=h*i/stories,mid=floor-h/stories*.5;
   b(p,wood,0,floor-.05,z,w+.14,.21,.23)
   let n=Math.max(2,Math.round(w/1.53))
   for(let k=0;k<n;k++){
    let u=w*((k+.5)/n-.5)
    b(p,wood,u-w/(2*n),mid,z,.13,h/stories,.17);
    if(k%2===0&&detail){
     b(p,dark,u,mid,z+.033,.83,1.41,.2);
     b(p,shadow,u,mid,z+.162,.67,1.24,.042)
     for(let m of [-1,0,1])b(p,wood,u,mid+.32*m,z+.19,.73,.041,.046)
     b(p,wood,u,mid,z+.196,.048,1.3,.063)
     b(p,pine,u,mid-.67,z+.13,1.04,.1,.36)
    }else if(k%2===1){
     span(p,wood,[u-w/(2*n)+.05,mid-h/stories*.45,z],[u+w/(2*n)-.05,floor-.15,z],.13,.14)
    }
   }
  }
 }
 function pitched(p,w,d,y,h,detail=true){
  let a=Math.atan2(h,w/2),len=Math.hypot(w/2,h);
  for(let f of both){
    b(p,roof,f*w*.25,y+h*.5,0,len+.65,.18,d+.8).rotation.z=-f*a;
    b(p,dark,f*(w*.5+.2),y-.23,0,.14,.23,d+.89)
    if(detail)for(let k=0;k<Math.floor(len*2.7);k++){
     let t=k*.37+.17
     b(p,roof,f*(t*cos(a)),y+h-t*sin(a)+.11,0,.09,.04,d+.78).rotation.z=-f*a
    }
    for(let edge of both)b(p,wood,w*.25*f,y+h*.5,(d/2+.42)*edge,len+.72,.24,.14).rotation.z=-f*a
  }
  c(p,roof,0,y+h+.09,0,.145,d+1.05).rotation.x=PI/2
 }
 function home(p,x,y,z,w,d,h,a=0,detail=true){
  const q=G(p,x,y,z,a),rise=w*(.4+rnd()*.16)
  b(q,brick,0,.35,0,w,3.8,d)
  b(q,lime,0,(h+1.96)/2,0,w+.12,h-1.96,d+.12)
  for(let f of both){
    let front=G(q,0,0,f*d*.5,f===1?0:PI)
    beamWall(front,w,h,.12,Math.max(1,Math.round(h/2.5)),detail&&f===1)
    if(detail&&f===1){
      b(front,dark,.31,.99,.25,1.22,2.1,.15)
      for(let v of [.33,1.5])b(front,steel,.31,v,.34,.92,.07,.07)
      b(front,brick,.3,.03,.35,1.65,.18,.77)
    }
    let g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute([-w/2,h,.045,w/2,h,.045,0,h+rise,.045],3))
    g.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,1,1],2));g.computeVertexNormals()
    obj(front,g,lime,0,0,0)
    for(let v=-2;v<3;v++)b(front,dark,v*w/6,h+rise*(.5-abs(v)/6),.128,.14,rise*(1-abs(v)/3),.15)
    let side=G(q,w*.5*f,0,0,f*PI/2)
    beamWall(side,d,h,.1,Math.max(1,Math.round(h/2.5)),detail)
  }
  pitched(q,w,d,h,rise,detail)
  b(q,brick,w*.21,h+rise*.6,-.65,.81,rise+.9,.86)
  b(q,rock,w*.21,h+rise*1.1+.45,-.65,.99,.18,1.01)
  return q
 }
 function stoneArch(q,x,y,z,r,t){
  for(let i=0;i<22;i++){
    let a=(i+.5)*PI/22;
    b(q,i%4?rock:brick,x+(r+t/2)*cos(a),y+(r+t/2)*sin(a),z,t,PI*(r+t*.58)/22,.63).rotation.z=a
  }
 }
 function load(p,x,y,z,s=1){
  const q=G(p,x,y,z);q.scale.setScalar(s)
  c(q,canvas,0,.32,0,.32,1.15,.32,17).rotation.z=PI/2
  for(let f of both)c(q,rope,.36*f,.32,0,.33,.06,.33,18).rotation.z=PI/2
  for(let k=0;k<4;k++)hoop(q,linen,.578,.32,0,.065+.066*k,.012).rotation.y=PI/2
 }
 function wheel(parent,x,y,z,r,thick){
  let q=G(parent,x,y,z);
  for(let j=0;j<28;j++){
    const p=G(q);p.rotation.x=2*PI*j/28
    b(p,j%3===0?pine:wood,0,r-.11,0,thick,.31,.13).rotation.x=.12
    b(p,dark,0,r-.265,0,thick,.095,r*.232)
    for(let f of both){
      b(p,wood,f*thick*.48,r-.18,0,.136,.36,r*.23)
      b(p,steel,f*thick*.56,r-.035,0,.044,.045,r*.23)
      if(j%2===0)c(p,steel,f*(thick*.5+.063),r-.17,0,.045,.089,.045,7).rotation.z=PI/2
    }
  }
  for(let i=0;i<10;i++){
    let p=G(q);p.rotation.x=i*PI/5;
    for(let f of both)b(p,pine,f*thick*.33,r*.46,0,.139,r*.88,.18)
  }
  c(q,dark,0,0,0,.31,thick+.68).rotation.z=PI/2
  for(let f of both)c(q,steel,f*(thick*.5+.26),0,0,.33,.124).rotation.z=PI/2
  return q
 }
 // The open forge faces east. The bellows, trough and axle run right through the bay.
 const forge=G(root,-8.12,.03,2.4,PI/2);
 b(forge,brick,0,-.25,0,6.08,.55,5.3)
 b(forge,brick,0,1.58,-2.16,6.12,3.8,.46)
 for(let f of both){
  for(let i of [-2.08,.28,2.23]){
   b(forge,wood,f*2.9,1.61,i,.28,3.48,.28)
   b(forge,rock,f*2.9,.2,i,.48,.46,.49)
   span(forge,pine,[f*2.9,2.1,i],[f*1.93,3.13,i],.17,.2)
  }
  b(forge,wood,f*2.95,3.19,0,.24,.31,5.8)
  for(let j=0;j<7;j++){
    const z=-2.7+j*.9;
    span(forge,wood,[0,4.76,z],[f*3.1,3.12,z],.18,.16)
  }
 }
 b(forge,wood,0,3.09,2.46,6.33,.23,.22)
 for(let x of [-1,0,1])b(forge,wood,x,3.64,2.44,.15,1.53-abs(x)*.63,.18)
 pitched(forge,6.31,5.7,3.36,1.69)
 b(forge,brick,.03,3.55,-.49,1.32,5.94,1.15)
 b(forge,rock,0,6.55,-.5,1.55,.19,1.34)
 for(let f of both)b(forge,rock,f*.96,1.44,.46,.46,1.6,1.47)
 b(forge,brick,0,.35,.79,2.56,.86,1.81)
 b(forge,steel,0,.76,.98,2.66,.15,1.7)
 b(forge,brick,0,2.72,.26,2.43,1.21,1.76)
 b(forge,shadow,0,1.42,.3,1.62,1.2,.26)
 stoneArch(forge,0,1.61,1.19,.76,.43)
 for(let i=0;i<27;i++)b(forge,i%3?glow:crimson,rnd()*1.14-.57,.86+rnd()*.16,.54+rnd()*.69,.21,.23,.21).rotation.z=rnd()*3
 // Anvil, quench barrel and metal stock
 c(forge,dark,-2,.39,2.88,.337,.82,.39)
 b(forge,steel,-2,.93,2.88,.65,.14,.42)
 b(forge,steel,-2,1.07,2.88,.37,.31,.32)
 b(forge,steel,-2,1.22,2.88,.82,.12,.43)
 c(forge,steel,-1.47,1.22,2.88,.016,.41,.154,8).rotation.z=-PI/2
 barrel(forge,1.98,.02,2.47,.97)
 crate(forge,-1.92,.025,1.03)
 for(let j=0;j<7;j++){
  const i=-2.39+j*.15
  b(forge,steel,i,.99,1.03,.067,1.66+rnd()*.41,.07).rotation.x=.15
 }
 batch(forge)
 const furnace=new T.PointLight(0xff7822,15,4.8)
 furnace.position.set(-6.48,1.34,2.31);root.add(furnace)
 const flame=flare(root,-6.69,1.28,2.36,1.34,0xff9638)
 const wheelGroup=batch(wheel(root,-4.63,2.10,-2,2.24,1.13))
 wheelGroup.rotation.y=-.34
 const works=G(root)
 c(works,dark,-6.25,1.86,-2,.19,5.62).rotation.z=PI/2
 b(works,wood,-5.65,1.1,-2,.33,2.53,.39)
 for(let x of [-5.13,-3.69]){
  b(works,brick,x,-.18,-.21,.39,.62,9.23)
  for(let i=0;i<13;i++)b(works,i%4?rock:brick,x,.122+rnd()*.04,-4.8+.76*i,.4,.18,.73)
 }
 b(works,mat(0x33515a,null,{roughness:.27}),-4.41,.039,-.21,1.15,.06,9.5)
 for(let k=0;k<4;k++)b(works,wood,-4.41,.2,2.72+k*.31,1.88,.12,.29)
 for(let i of [-4.6,-2.5,-.4,1.7])b(works,dark,-3.67,.67,i,.14,1.11,.14)
 b(works,pine,-3.67,1.13,-1.45,.124,.13,6.7)
 for(let j=0;j<3;j++){
   b(works,steel,-3.65,1.26,-4.61+j*2.1,.12,.35,.14)
   b(works,j===1?rope:crimson,-3.45,1.44,-4.61+j*2.1,.53,.087,.102).rotation.z=.22
 }
 // Overshot launder from the clifftop spring to the brake sluice.
 const channels=[[-4.43,4.34,-2.22],[-4.43,4.53,-5.8],[-8.23,4.68,-7.2],[-13.65,5.3,-13.6],[-20.82,6.7,-16.3],[-22.21,7.8,-26]]
 for(let j=1;j<channels.length;j++){
  const from=channels[j-1],to=channels[j],dir=Math.atan2(to[0]-from[0],to[2]-from[2]),len=Math.hypot(to[0]-from[0],to[2]-from[2])
  const p=G(works,...from,dir),a=Math.atan2(to[1]-from[1],len)
  let bed=G(p);bed.rotation.x=-a
  b(bed,dark,0,-.2,len/2,1.02,.16,len+.46)
  for(let f of both)b(bed,wood,.46*f,.04,len/2,.13,.48,len+.61)
  let n=Math.ceil(len/2.95)
  for(let k=0;k<n;k++){
   let z=len*(k+1)/n,y=(to[1]-from[1])*(k+1)/n
   b(p,pine,0,y-.33,z,1.47,.23,.19)
   for(let f of both){
    b(p,dark,f*.58,y-2.85,z,.18,5.57,.18)
    span(p,wood,[f*.58,y-1.6,z],[f*.58,y-.32,z-.99],.14)
   }
  }
 }
 batch(works)
 const spill=G(root,-4.42,4.31,-1.91)
 for(let j=0;j<16;j++){
  let h=2.8+rnd()*1.43
  span(spill,j%4?mat(0x8caaab):canvas,[rnd()*.66-.33,0,0],[rnd()*.86-.43,-h,1.94],.013+rnd()*.039)
 }
 batch(spill)
 const hammer=G(root,-5.75,1.1,1.23);
 b(hammer,wood,.49,0,0,1.73,.12,.12)
 b(hammer,steel,1.31,-.015,0,.28,.46,.23)
 batch(hammer)
 const store=G(root,9.92,0,2.71,-PI/2)
 b(store,brick,0,.46,0,6.78,1.51,5.85)
 b(store,dark,0,2.76,-1.33,6.52,3.12,2.75)
 for(let f of both){
  b(store,wood,f*3.22,2.71,1.55,.3,3.21,3.1)
  b(store,lime,f*2.11,2.68,2.91,2.44,3.14,.28)
  for(let i of [-1,1])b(store,wood,f*2.11+i*1.12,2.71,3.07,.2,3.21,.22)
  b(store,dark,f*2.2,2.78,3.09,.98,1.3,.13)
  for(let i of [-1,0,1])b(store,pine,f*2.2,2.78+i*.33,3.17,.92,.047,.05)
  b(store,wood,f*2.2,2.8,3.17,.06,1.23,.07)
 }
 b(store,lime,0,6.48,0,7.01,4.65,6.29)
 for(let f of both){
  beamWall(G(store,0,4,3.17*f,f===1?0:PI),6.87,4.81,0,2)
  beamWall(G(store,3.55*f,4,0,f*PI/2),6.39,4.81,0,2)
  let tri=new T.BufferGeometry()
  tri.setAttribute('position',new T.Float32BufferAttribute([-3.53,8.75,0,3.53,8.75,0,0,11.67,0],3));tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,1,1],2));tri.computeVertexNormals()
  obj(store,tri,lime,0,0,f*3.17).rotation.y=f===1?0:PI
 }
 pitched(store,7.24,6.77,8.91,2.85)
 b(store,wood,0,4.08,3.7,6.97,.25,1.69)
 for(let i=0;i<12;i++){
  const x=i*.595-3.267
  b(store,dark,x,3.925,3.75,.16,.28,2.11)
  b(store,wood,x,4.61,4.42,.11,1.04,.11)
 }
 b(store,pine,0,5.06,4.41,6.96,.122,.16)
 for(let j=0;j<4;j++)b(store,j%2?canvas:linen,2.3-.46*j,4.52,4.57,.46,1+rnd()*.65,.08)
 // Loading crane and red iron pulley block
 b(store,dark,-1.07,6.87,4.82,.35,.36,4.83)
 span(store,wood,[-1.07,5.29,3.38],[-1.07,6.84,5.65],.27)
 for(let j of [6.9,4.8,3.73])b(store,steel,-1.07,6.87,j,.395,.4,.12)
 for(let i of both)c(store,steel,-1.07+i*.123,6.32,6.88,.029,.97)
 b(store,crimson,-1.07,5.72,6.88,.39,.5,.34)
 c(store,steel,-1.07,5.3,6.88,.051,.47)
 hoop(store,steel,-1.07,4.96,6.88,.18,.045).rotation.y=PI/2
 // The upper way and landing
 for(let j=0;j<9;j++){
  b(store,brick,6.67-j*.41,.0665*j,4.12,.42,.133*(j+1),2.13)
  b(store,rock,6.67-j*.41,.133*(j+1),4.12,.44,.066,2.23)
 }
 b(store,brick,.59,.56,3.62,6.34,1.23,1.42)
 for(let i=0;i<5;i++){
  let s=G(store,2-i*.94,1.2,3.4);load(s,0,0,0,.83)
 }
 for(let i=0;i<8;i++){
   const j=2.7-i*.78
   b(store,steel,j,3.54,3.42,.055,.17,.14)
   if(i!==5)b(store,i%3?linen:canvas,j,3.03,3.42,.56,1.04,.112)
 }
 b(store,wood,0,3.62,3.39,6.08,.089,.092)
 // Work table low enough to see the merchant's hands
 b(store,wood,1.98,.99,5.85,1.79,.15,.65)
 for(let f of both)for(let k of both)b(store,dark,1.98+.69*f,.47,5.85+.22*k,.094,.95,.1)
 load(store,1.97,1.045,5.82,.83)
 for(let i=0;i<3;i++)b(store,i%2?crimson:linen,2.04,1.14-.1*i,6.13+i*.04,.75,.3,.04)
 barrel(store,4.57,0,2.34)
 batch(store)
 const door=G(root,6.96,1.22,1.89)
 b(door,wood,0,1.34,.83,.15,2.7,1.73)
 for(let y of [.23,2.35])b(door,steel,-.09,y,.83,.085,.134,1.66)
 batch(door)
 const gate=G(root,0,-.015,11.3)
 for(let f of both){
  for(let i=0;i<11;i++)b(gate,i%4?rock:brick,4.35*f,.16+.32*i,0,1.26+rnd()*.12,.304,1.44+rnd()*.14)
  b(gate,dark,f*3.71,1.72,-.38,.29,3.8,.26)
  if(f===-1)b(gate,brick,-9,2.18,0,8.65,5.46,1.13)
  else{
   b(gate,brick,10.73,2.18,0,7.44,5.46,1.13)
   b(gate,wood,5.83,3.31,0,2.49,.33,1.13)
   for(let j of both)b(gate,dark,5.83+j*.96,1.55,0,.2,3.21,1)
  }
  for(let j=0;j<16;j++){
   let x=3.86*f*cos((j+.5)*PI/32),y=2.91+2.42*sin((j+.5)*PI/32)
   b(gate,rock,x,y,0,.64,.44,1.52).rotation.z=f*(j+.5)*PI/32
   b(gate,dark,x*.91,y-.29,.54,.42,.49,.35).rotation.z=f*(j+.5)*PI/32
  }
  for(let x=4.3;x<13;x+=1.38)b(gate,rock,x*f,5.43,0,.84,1.25,1.26)
 }
 b(gate,brick,0,5.75,0,14.18,1.86,1.45)
 b(gate,dark,0,4.81,0,8.13,.37,1.66)
 for(let j=-9;j<=9;j++){
  const h=4.6-.017*j*j
  b(gate,wood,.385*j,(h+5.23)/2,.28,.13,5.23-h,.21)
  c(gate,steel,.385*j,h-.16,.28,.145,.43,.015,4)
 }
 batch(gate)
 const arrival=G(root,0,0,15)
 for(let f of both){
  for(let z of [-1.12,2.7]){
   c(arrival,dark,f*1.82,1.75,z,.075,3.57,.097)
   span(arrival,rope,[f*1.82,3.54,z],[f*2.35,.04,z+.6],.044,.045,true)
  }
  b(arrival,wood,f*1.85,3.52,.8,.128,.16,4.03)
 }
 b(arrival,brick,-2,-.13,-1.23,1.53,.28,1.38)
 for(let j=0;j<12;j++)b(arrival,steel,-2.62+j*.113,.026,-1.23,.084,.066,1.25)
 for(let f of both)b(arrival,steel,-2,.04,-1.23+f*.42,1.32,.08,.063)
 b(arrival,wood,1.72,.76,-1.11,.22,1.63,.24)
 for(let j=0;j<5;j++)hoop(arrival,rope,1.72,1.26+j*.05,-1.11,.18,.033).rotation.x=PI/2
 for(let j=0;j<3;j++)crate(arrival,-3.3,.04,.65+j*.9,.88)
 barrel(arrival,2.7,.1,.78)
 batch(arrival)
 const cover=G(root,0,3.56,13.86), roll=G(root,0,3.52,13.8)
 for(let f of both){
   b(roll,canvas,f*.94,.11,1.9,1.96,.07,4.06).rotation.z=-f*.1
 }
 for(let j=0;j<22;j++){
   let x=(j-10.5)*.177,len=1.008+abs(x)*.24+.075*cos(j*2.24)
   b(cover,j%4?linen:canvas,x,-len/2,.055*sin(j),.197,len,.11)
 }
 batch(roll);batch(cover)
 const boxAtGrate=G(root,-2.52,.07,13.8);crate(boxAtGrate,0,0,0,.98);batch(boxAtGrate)
 const cargo=G(root,3,.06,13.46);load(cargo,0,0,0);batch(cargo)
 const metal=G(root,-2,.1,13.12)
 b(metal,pine,0,0,0,.63,.089,.29)
 c(metal,glow,.08,.059,0,.118,.043)
 b(metal,mat(0x5483b8),-.17,.057,0,.045,.045,.32)
 batch(metal)
 const middle=G(root)
 for(let [x,z,w,d,h,a] of homes)home(middle,x,height(x,z)-.1,z,w,d,h,a)
 for(let i of both){
  for(let j=0;j<7;j++){
   let z=-7-j*5.4,x=i*(17+rnd()*3)
   if(i<0&&z<-13&&z>-32)continue
   home(middle,x,height(x,z)-.48,z,4.7,4.2,3.6+rnd()*2.2,-i*(.5+rnd()*.85),false)
  }
 }
 for(let x of [-16,-7,4,13]){
  home(middle,x,height(x,-48.3),-48.3,5.7,5.3,4+rnd()*2.6,.37,false)
 }
 // The archive entrance and the old mine.
 for(let [x,z,w] of [[0,-45.47,6.6],[14,-36.92,4]]){
  const q=G(middle,x,height(x,z-1)-.37,z)
  b(q,brick,0,1.31,0,w,5.25,3.4)
  b(q,shadow,0,1.12,1.77,2.69,2.98,.22)
  b(q,wood,0,1.12,1.94,2.48,2.76,.14)
  for(let i of both)b(q,rock,i*1.42,.84,1.96,.37,2.73,.54)
  for(let j of [.1,1.86])b(q,steel,0,j,2.04,2.62,.12,.08)
  stoneArch(q,0,2.21,1.94,1.23,.38)
  pitched(q,w,3.77,4.16,2.57)
 }
 batch(middle)
 const watermill=G(root,-18.48,.67,-27.76,1.21)
 home(watermill,0,-.11,0,5.67,4.88,3.42,.09)
 wheel(watermill,-2.34,1.11,3.08,1.69,.67).rotation.y=-PI/2
 b(watermill,crimson,1.37,1.89,2.79,.73,1.9,.05)
 batch(watermill)
 const wharf=G(root)
 for(let i=0;i<21;i++)b(wharf,i%3?wood:pine,-16.63+i*.31,.614,-27.64,.286,.15,1.87)
 for(let f of both){
  b(wharf,dark,-13.7,.46,-27.64+f*.74,6.42,.19,.19)
  for(let i=0;i<5;i++)c(wharf,dark,-16.28+i*1.23,.38,-27.64+f*.74,.079,2.35,.1)
  b(wharf,pine,-13.8,1.39,-27.64+f*.74,5.08,.14,.12)
 }
 batch(wharf)
 const plumes=[]
 for(const [x,y,z] of [[-8.52,6.54,2.4],[10,7.2,-10],[-18,6,-28],[-11,7,-9]]){
  for(let i=0;i<8;i++){
   let o=new T.Sprite(new T.SpriteMaterial({map:smoke,depthWrite:false,transparent:true,color:0xbbc5c6}))
   root.add(o)
   plumes.push({o,x,y,z,id:i*.125})
  }
 }
 let start=-1e4,windowOpen=0,last=0;
 return function animate(time){
  let dt=min(.17,max(0,time-last));last=time
  if(needsStroke){start=time;needsStroke=false}
  const elapsed=time-start,t=min(1,max(0,elapsed/3.5))
  if(state.permanent)wheelGroup.rotation.x+=dt*.46
  else if(elapsed<3.6)wheelGroup.rotation.x=PI*1.41*t*t*(3-2*t)
  hammer.rotation.z=state.permanent?.46*max(0,sin(time*3)):.57*max(0,sin(min(1,t*1.5)*PI))
  spill.visible=state.permanent||elapsed<3.15
  spill.scale.y=state.permanent?1:min(1,elapsed*2)
  windowOpen+=((state.coverOpen?1:0)-windowOpen)*(1-Math.exp(-dt*5.5))
  let behind=cam.position.z>13.3&&cam.position.z<19.97&&abs(cam.position.x)<3;
  cover.visible=roll.visible=!behind
  cover.scale.y=1-windowOpen*.89
  boxAtGrate.position.x=state.drained?-3.24:-2.52
  cargo.visible=!state.carried
  if(state.delivered){cargo.visible=true;cargo.position.set(6.26,1.28,1.08)}
  else cargo.position.set(3,.06,13.46)
  metal.visible=!!state.drained&&!state.carried&&!state.delivered
  door.rotation.y=state.doorOpen?-1.42:0
  furnace.intensity=7+1.3*sin(time*13)+1.2*sin(time*23.1)
  flame.material.opacity=.61+.093*sin(time*16)
  for(let {o,x,y,z,id} of plumes){
    let u=(time*.18+id)%1
    o.position.set(x+u*u*1.42,y+u*3.85,z+u*.44+.23*sin(time+id*9));o.scale.setScalar(.85+u*2.58);o.material.opacity=.21*sin(u*PI)
  }
 }
}
export function pondOffset(){return state.lowWater?-.31:0}
