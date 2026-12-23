import * as T from "three";
import rooms from "./kammern.json";

// One reusable mechanism. The server owns activation and duration.
export function mechanism(scene){
  const root=new T.Group(), wheel=new T.Group();
  scene.add(root);
  root.visible=false;
  const iron=new T.MeshStandardMaterial({color:0x544839,roughness:.65,metalness:.45}),
    gold=new T.MeshStandardMaterial({color:0xd9a358,roughness:.4,metalness:.38}),
    signal=new T.MeshBasicMaterial({color:0x8beada});
  function part(parent,geometry,material,y,z=0){
    const m=new T.Mesh(geometry,material);m.position.set(0,y,z);parent.add(m);return m;
  }
  part(root,new T.CylinderGeometry(.33,.56,.25,8),iron,.125);
  part(root,new T.CylinderGeometry(.14,.22,1.15,8),iron,.7);
  for(const y of [.27,.94,1.24])part(root,new T.CylinderGeometry(.234,.24,.055,12),gold,y);
  root.add(wheel);wheel.position.set(0,1.12,.24);
  part(wheel,new T.TorusGeometry(.55,.055,8,36),gold,0);
  part(wheel,new T.TorusGeometry(.46,.018,6,36),signal,0);
  for(let i=0;i<4;i++)part(wheel,new T.BoxGeometry(.046,1.08,.063),iron,0).rotation.z=i*Math.PI/4;
  part(wheel,new T.CylinderGeometry(.13,.13,.28,8),gold,0).rotation.x=Math.PI/2;
  part(wheel,new T.BoxGeometry(.085,.085,.24),gold,.55,.09);
  const marker=part(root,new T.OctahedronGeometry(.15),signal,2);
  return {root,update(i,used,t){
    const room=rooms[i];
    root.visible=!!room;
    if(!room)return;
    root.position.set(room.x,0,room.z);
    marker.visible=!used;marker.position.y=2+.09*Math.sin(t*3);marker.rotation.y=t;
    signal.color.setHex(used?0x524835:0xa2ffed);
    wheel.rotation.z=used?1.19:0;
  }};
}
