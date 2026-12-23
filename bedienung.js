import {items,weapon,worn} from "./items";
export function bagControls(root,state,dress,refresh,notify){
  let drag;
  function change(from,to){
    const it=items[from.id];
    if(!it||it.type>=6)return;
    if(from.on){
      if(to!==null||worn(state,it.type).id!==it.id)return;
      if(!it.rank&&!it.look)return notify("Grundkleidung bleibt angelegt.");
      dress("g"+it.type+"0");
    }else{
      if(to!==it.type||(it.type<3&&it.type!==weapon(state)))return notify("Dieser Gegenstand passt hier nicht.");
      if(!state.bag[it.id])return;
      dress(it.id);
    }
    refresh();
  }
  function dest(el,type){
    el.ondragover=e=>{if(drag){e.preventDefault();e.dataTransfer.dropEffect="move"}};
    el.ondrop=e=>{e.preventDefault();e.stopPropagation();if(drag)change(drag,type);drag=null};
  }
  for(const el of root.querySelectorAll("[data-key]")){
    const id=el.dataset.key,it=items[id],on=!!el.closest(".gearRow,#wear");
    if(!it||it.type>=6)continue;
    if(on)dest(el,it.type);
    el.draggable=true;
    el.ondragstart=e=>{drag={id,on};e.dataTransfer.setData("text/plain",id);root.classList.add("dragging")};
    el.ondragend=()=>{drag=null;root.classList.remove("dragging")};
    el.oncontextmenu=e=>{e.preventDefault();change({id,on},on?null:it.type)};
  }
  dest(root.querySelector(".bagGrid"),null);
}
export function builder(state,roles,model,portrait,save,art){
 const ui=document.createElement("dialog");
 ui.id="builder";
 ui.innerHTML='<header>R A B E N P A S S　 /　 DIE ACHTE MARKE</header><h2>Dein Charakter</h2><section><div><canvas width="420" height="510"></canvas><small>Zum Drehen ziehen</small></div><div><label>Name<input maxlength="14" placeholder="Dein Name" autocomplete="off"></label><h3>Klasse wählen</h3><div class="paths"></div><p></p><h3>Haarfarbe</h3><div class="colors"></div><small>Du beginnst in Leinen. Bei der Waffenprobe wird dein Weg bestätigt.</small><button class="begin">Ins Tal aufbrechen</button></div></section>';
 document.body.append(ui);
 const input=ui.querySelector("input"),canvas=ui.querySelector("canvas");
 let seed=0,spec=0,angle=Math.PI;
 function paint(){
   model.setLook?.({seed,spec});
   portrait(model,canvas,angle);
   ui.querySelectorAll(".paths button").forEach((b,i)=>b.classList.toggle("chosen",i===spec));
   ui.querySelectorAll(".colors button").forEach((b,i)=>b.classList.toggle("chosen",i===seed));
   ui.querySelector("p").textContent=roles[spec].role+" · "+roles[spec].blurb;
 }
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId);
 canvas.onpointermove=e=>{if(e.buttons){angle+=e.movementX*.02;paint()}};
 roles.forEach((role,i)=>{
   const b=document.createElement("button");b.innerHTML=art(role.icon)+role.name;b.onclick=()=>{spec=i;paint()};ui.querySelector(".paths").append(b);
 });
 ["Kastanie","Kupfer","Schwarz","Weizen"].forEach((name,i)=>{
   const b=document.createElement("button");b.textContent=name;b.onclick=()=>{seed=i;paint()};ui.querySelector(".colors").append(b)
 });
 ui.oncancel=e=>e.preventDefault();
 ui.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter"&&e.target===input)ui.querySelector(".begin").click()};
 input.oninput=()=>input.setCustomValidity("");
 ui.querySelector(".begin").onclick=()=>{
   const name=input.value.trim();
   if(!/^[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß -]{1,13}$/.test(name)){
     input.setCustomValidity("Bitte 2 bis 14 Buchstaben, Leerzeichen oder Bindestriche eingeben.");input.reportValidity();return
   }
   Object.assign(state,{name,seed,spec,creating:false,chosen:spec});
   ui.close();ui.remove();save();
 };
 ui.showModal();paint();
}
