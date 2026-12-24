import {
  tasks,missions,current,accept,finish,advanceStory,mainId,chapter,chapterNames,
  words,epilogue,workshop,guaranteedLevel,leaveLoad
} from "./kampagne";
import {addItem,items} from "./items";

// The scene only projects this state. Completion and inventory change together on confirmation.
export function journey(state,api){
  const s=state.story;
  if(!s)return null;
  let list=[],target,selected,route;
  const dist=pos=>api.distance(pos);
  const local=t=>t?.pos&&!api.away()&&dist(t.pos)<(typeof t.at==="string"?3.25:2.05);
  const text=(line,id)=>words(line,Object.fromEntries(Object.entries(s.choices)
    .filter(([k])=>k===id||k[0]!=="N"||s.done[k])));
  function sync(){
    list=tasks(s);
    target=list[0];
    api.setWorkshop(workshop(s));
    if(!s.cover)target={id:"start",pos:[0,15],q:{title:"Nach dem Sturm"},label:"Die Plane anheben"};
    if(s.carry)target=list.find(t=>t.id==="H02");
    route=target?.pos;
    api.hud(target,chapterNames[chapter(s)]);
  }
  const action=()=>{
    if(api.away())return;
    if(local(target)&&!target.step?.kill)return target;
    return list.find(t=>t.step&&!t.step.kill&&local(t))||
      list.find(t=>t.state==="ready"&&local(t));
  };
  const button=(btn,label,cb)=>btn(label,()=>{if(!api.away())cb()});
  const caption=(t)=>'<div class="chapterId">'+(t.id[0]==="H"?"Hauptgeschichte":"Nebengeschichte")+'  ·  '+t.id+'</div>';
  function advance(t,value){
    if(!local(t)||!advanceStory(s,t.id,t.step,value))return;
    s.tracked=t.id;
    if(t.id==="H06"&&value){
      state.spec=state.chosen??{club:0,bow:2,staff:4}[value];
      api.message("Deine Waffe ist bereit. Mit Tab ein Ziel wählen, mit 1 angreifen.");
    }
    if(t.id==="H01"&&s.open.H01.step===2)addItem(state,"marke");
    if(t.id==="H02")api.act(s.carry?(value?"lift":"carry"):"drop");
    if(t.id==="H03"&&s.open.H03.step===3)api.act("work");
    if(t.step.kind==="herb")addItem(state,"kraut");
    api.complete(0,0);
    const line=t.step.choices?.find(o=>o.value===value)?.text;
    if(line)api.report(t.q.title,text(line,t.id));
    else api.message(t.label+" ✓");
  }
  function claim(t){
    if(!local(t)||!finish(s,t.id))return;
    const c=s.choices,id=t.id;
    let item={H01:"decke",H02:"jacke",H03:"schlussel",H05:"riemen",H09:"wams",H15:"panzer",H17:"spange",N05:"potion"}[id];
    if(item)addItem(state,item);
    if(id==="H02")addItem(state,"decke",-1);
    if(id==="H05"){
      const lesson=["Bram","Falk","Mara"].indexOf(c.H05);
      if(lesson>=0)state.journal[14+lesson]="closed";
    }
    if(id==="H08"&&!state.route){
      state.route=c.H08;
      if(state.route==="guild")state.coins+=35;
    }
    if(id==="H17"){
      addItem(state,"marke",-1);
      s.pin=true;
    }
    if(id==="N01")addItem(state,"potion");
    if(id==="H06")state.potions+=2;
    if(id==="H12")api.message("Deine Spezialisierung ist frei · H");
    api.complete(t.q.xp||0,t.q.coins||0,guaranteedLevel(s));
    api.report(id==="H17"?"Der Morgen danach":t.q.title, id==="H17"?epilogue(s).join("\n"):text(t.q.end,id),
      item&&items[item].look!=null?item:null,
      [item&&items[item].name,(t.q.xp||0)+" EP",(t.q.coins||0)+" Silber",
       id==="H12"&&"Spezialisierungen · H",id==="H06"&&"2 Heiltränke"].filter(Boolean).join("  ·  "));
  }
  function showStep(t,add,btn){
    let st=t.step;
    add(caption(t)+"<h3>"+t.label+"</h3><p>"+text(st.text,t.id)+"</p>");
    if(st.choices){
      for(const choice of st.choices.filter(c=>t.id!=="H06"||state.chosen==null||c.value===["club","bow","staff"][Math.floor(state.chosen/2)]))
        button(btn,choice.label,()=>advance(t,choice.value));
    }else if(st.sequence){
      const hint=document.createElement("p");
      hint.className="storyHint";
      hint.textContent="Finde die richtige Reihenfolge.";
      const root=document.getElementById("panel");root.append(hint);
      const opts=[...st.sequence];
      for(let j=opts.length-1;j>0;j--){
        const k=Math.floor(Math.random()*(j+1));
        [opts[j],opts[k]]=[opts[k],opts[j]];
      }
      if(opts[0]===st.sequence[0])opts.reverse();
      const buttons=[];
      let sequence=[];
      for(let str of opts){
        button(btn,str,()=>{
          if(!local(t)||current(s,t.id)!==st)return;
          if(str!==st.sequence[sequence.length]){
            hint.textContent=t.id==="H03"?"Wasser zischt in der Esse. Erst den Riemen spannen.":"Das war zu früh. Versuch es noch einmal.";
            sequence=[];
            buttons.forEach(b=>b.disabled=false);
            api.miss();
            return;
          }
          buttons[opts.indexOf(str)].disabled=true;
          sequence.push(str);
          hint.textContent=sequence.join("  ›  ");
          if(sequence.length===opts.length)advance(t);
        });
        buttons.push(root.lastElementChild);
      }
    }else button(btn,t.label,()=>advance(t));
  }
  function talk(){
    const t=action();if(!t)return false;
    if(t.id==="start"){
      s.cover=true;api.act("rise");api.save();
      api.message("Da klopft etwas im Rohr. Such Lysa am Speicher rechts hinter dem Tor.");
    } else if(typeof t.at==="string")api.npc(t.at);
    else {selected=t;api.panel(20)}
    return true;
  }
  function panel(add,btn){
    if(selected&&local(selected)&&selected.step===current(s,selected.id))
      showStep(selected,add,btn);
  }
  function marker(who){
    let t=list.find(t=>t.at===who);
    if(!t)return "";
    return t.state==="ready"?"?":t.state==="available"?"!":"◆";
  }
  function journal(owner,add,btn){
    if(!owner){
      add('<div class="chapterId">Die achte Marke · Kapitel '+(1+chapter(s))+'</div><h3>'+chapterNames[chapter(s)]+'</h3>');
      if(s.done.H17){
        const count=Object.keys(s.done).filter(k=>k.startsWith("N")).length;
        add("<h3>Die achte Marke · Abgeschlossen</h3><p>"+epilogue(s).join("</p><p>")+"</p><strong>Nebengeschichten · "+count+" von 20</strong>");
      }
      if(s.carry)btn("Ballen beim Wagen absetzen [X]",drop);
    }
    if(owner&&api.away())return;
    const shown=owner?list.filter(t=>t.at===owner):list;
    for(const t of shown){
      const {id,q}=t;
      if(owner&&t.state==="active"){
        showStep(t,add,btn);continue;
      }
      const desc=owner?text(t.state==="ready"?q.end:q.intro,id):t.label;
      add('<section class="questCard chronicle">'+caption(t)+'<strong>'+q.title+
        '</strong><p>'+desc+'</p><small>'+(!owner?(t.state==="active"?"In Arbeit":t.state==="ready"?"Zur Abgabe":"Verfügbar")+
        " · "+q.owner+" · ":"")+q.xp+" EP · "+q.coins+" Silber</small></section>");
      if(!owner){
        if(t.state==="available"||t.state==="active"||t.state==="ready")
          btn(t.step?.kill==="dungeon"?"Zum Verlies [J]":(t.id===target?.id?"Auf Karte zeigen":"Verfolgen und Karte öffnen"),()=>{
            s.tracked=id;
            api.save();
            api.panel(t.step?.kill==="dungeon"?10:4);
          });
      }else if(t.state==="available"){
        button(btn,"Annehmen · "+q.title,()=>{
          if(!local(t)||!accept(s,id))return;
          s.cover=true;
          api.complete(0,0);
          api.message("Angenommen · "+q.title);
        });
      }else if(t.state==="ready")button(btn,"Abgeben · "+q.title,()=>claim(t));
    }
    if(owner&&s.done.H17){
      const flood=s.choices.H17==="flood";
      const line={
        Bram:flood?"Der Hammer läuft wieder. Jetzt fehlt mir bloß noch Erz. Hast du am Pass schon die Wagen gesehen?":"Leg den Stahl auf den kleinen Amboss. Hörst du? So klingt es, wenn die Lehrlinge den Takt angeben.",
        Lysa:"Meine Schwester schläft noch. Zum ersten Mal seit dem Sturm hab ich sie schnarchen hören.",
        Nero:flood?"Der erste Wagen bringt Erz. Auf dem Rückweg nehme ich die sieben zur Köhlerei mit.":"Drei Fuhren Erz seit Sonnenaufgang. Die Räder halten. Für meine Knie geb ich keine Garantie.",
        Falk:s.choices.H07==="bypass"?"Zwei kleine Spuren neben der großen. Die Jungen haben den Weg über den Grat gefunden.":"Am Nordweg ist es still geworden. Morgen seh ich nach den Jungen.",
        Mara:"Ilva kann die Finger wieder strecken. Heute hat sie mir die Flasche selbst aus der Hand genommen.",
        Elric:s.choices.H12==="public"?"Die Liste hängt am Tor. Meinen Namen findest du jetzt bei den Trägern.":"Sieben haben mich angehört. Morgen hör ich ihnen zu."
      }[owner];
      if(line)add("<h3>Nach der letzten Schicht</h3><p>„"+line+"“</p>");
    }
    if(owner&&!shown.length){
      const pending=list.find(t=>t.q.owner===owner&&t.step);
      if(pending)add("<p>„"+pending.label+". Dann komm wieder zu mir.“</p>");
    }
    if(!owner&&Object.keys(s.done).length){
      add("<h3>Erinnerungen</h3>");
      for(let id of Object.keys(s.done).reverse()){
        const q=missions[id];if(!q)continue;
        add("<details><summary>✓ "+q.title+"</summary><p>"+text(q.end,id)+"</p></details>");
      }
    }
  }
  function drop(){
    if(!leaveLoad(s))return;
    api.act("drop");api.complete(0,0);
    api.message("Du hast die Last abgesetzt. Am Wagen kannst du sie wieder aufnehmen.");
  }
  return {sync,marker,action,panel,journal,talk,drop,
    get target(){return target},get point(){return route},
    get task(){return mainId(s)},
    prompt(){const a=action();return a?(a.id==="start"?a.label:typeof a.at==="string"?"Mit "+a.at+" sprechen":a.label):""}};
}
