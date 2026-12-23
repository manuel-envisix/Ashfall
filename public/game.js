(()=>{var ai=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var dg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function _p(n){n.gear||(n.gear=[n.sword?1:0,0,0,0,0,0],n.bag=n.story?{}:{g41:1},n.stage>0&&!n.sword&&(n.bag.g01=1),delete n.sword)}function Nn(n){return!n.story||!!n.story.choices.H06}function zn(n,e){if(n.story&&!n.gear[e]){if(e===3)return Rt[n.story.coat]||Rt.leinen;if(e>3||!Nn(n))return mg[e]}return Rt["g"+e+n.gear[e]]}function oa(n){let e=n.story?zn(n,3).look??(n.story.done.H15?4:3):4;return{seed:n.seed||0,stage:e,armed:Nn(n),insignia:!!n.story?.pin,carry:!!n.story?.carry}}function bn(n,e){return e==="potion"?n.potions:n.bag[e]||0}function mn(n,e,t=1){e==="potion"?n.potions+=t:bn(n,e)+t>0?n.bag[e]=bn(n,e)+t:delete n.bag[e]}function vp(n,e){let t=Rt[n.story&&e==="g30"?"leinen":e];if(!t||t.type>=6||t.type<3&&t.type!==qn(n))return!1;if(n.story){if(t.type<3&&!Nn(n))return!1;if(t.type===3){let r=zn(n,3);return r.id===t.id||t.id!=="leinen"&&!bn(n,t.id)?!1:(r.id!=="leinen"&&mn(n,r.id),t.id!=="leinen"&&mn(n,t.id,-1),n.gear[3]=t.look==null?t.rank:0,n.story.coat=t.look==null?"leinen":t.id,!0)}}else if(t.look!=null)return!1;let i=zn(n,t.type);return t===i||t.rank&&!bn(n,e)?!1:(i.rank&&mn(n,i.id),t.rank&&mn(n,e,-1),n.gear[t.type]=t.rank,!0)}function Iu(n,e){return Object.values(Rt).filter(t=>t.look==null&&(!e?.story||t.id==="potion"||e.story.done.H06&&t.rank<=(e.story.done.H12?3:e.story.done.H09?2:1)&&(t.type!==3||e.story.done.H15))).filter(t=>t.id==="potion"||t.rank>0&&t.rank<4&&(n===0?t.type<4:t.type===4||t.type===5)).sort((t,i)=>t.rank-i.rank)}function yp(n,e,t,i){let r=Rt[t];if(!r||![0,1].includes(e))return!1;if(i){if(!Iu(e,n).includes(r)||n.coins<r.price)return!1;n.coins-=r.price,mn(n,t)}else{if(!r.value||!bn(n,t))return!1;mn(n,t,-1),n.coins+=Kl(n,r)}return!0}var Ao,ji,Eo,fg,pg,Rt,qn,mg,ql,Kl,Yl=ai(()=>{Ao=["Gew\xF6hnlich","Ungew\xF6hnlich","Selten","Episch","Legend\xE4r"],ji=["#d9d4c6","#83d98b","#6bbaff","#ca8bff","#ffad47"],Eo=["Schwert","Bogen","Stab","R\xFCstung","Umhang","Stiefel"],fg=[["Eisenlangschwert","W\xE4chterklinge","Frostbiss","Veyrs Schwur","Kronenspalter"],["Eibenbogen","W\xE4chterbogen","Dornenweber","D\xE4mmersehne","Sonnenspie\xDF"],["Eschenstab","W\xE4chterstab","Gletscherspitze","Abendstab","Malrecs Stern"],["Wachpanzer","Waldl\xE4uferwams","Sturmpanzer","Abendharnisch","Goldene \xC4gis"],["Grenzmantel","Moosumhang","Tiefseemantel","D\xE4mmerh\xFClle","Glutkrone"],["Lederstiefel","Wanderstiefel","Gletscherstiefel","Nachtbeinschienen","Morgenl\xE4ufer"]],pg=["Broadsword","BowArrow","WizardStaff","ChestArmor","Cloak","LeatherBoot"],Rt={};for(let[n,e,t,i]of[["leinen","Zerrissenes Leinenhemd",0,0],["jacke","Lysas Arbeitsjacke",1,8],["riemen","Arbeitsjacke mit Riemen",2,14],["wams","Gestepptes Wams",3,32],["panzer","Schutz der Aschenwacht",4,65]])Rt[n]={id:n,name:e,type:3,rank:Math.max(0,t-1),look:t,bonus:i,icon:t<3?"FurShirt":"ChestArmor",stat:"health",value:0};for(let[n,e,t,i]of[["marke","Die achte Marke","TwoCoins","Messing, mit blauem Garn an ein St\xFCck Holz gebunden."],["decke","Geliehene Decke","Cloak","Lysa braucht sie zur\xFCck, sobald du die Jacke hast."],["schlussel","Werkhofschl\xFCssel","OldLantern","Bram hat dir die Schmiede anvertraut."],["spange","Ilvas Spange","TwoCoins","Eine Kerbe quer durch die Acht. Ilva lebt."],["kraut","Wasserstern","MagicSwirl","F\xFCr drei Heiltr\xE4nke bei Mara."]])Rt[n]={id:n,name:e,icon:t,type:8,rank:0,value:0,info:i};for(let[n,e]of fg.entries())for(let[t,i]of e.entries()){let r="g"+n+t,s=n<3?"damage":n===3?"health":n===4?"defense":"speed",a={damage:[0,7,12,17,23],health:[0,25,45,65,90],defense:[0,1,2,3,4],speed:[0,5,9,13,18]}[s][t],o=n<3?[0,18,45,110,220][t]:[0,8,26,70,145][t];Rt[r]={id:r,type:n,rank:t,name:i,icon:pg[n],stat:s,bonus:a,price:o,value:Math.floor(o*.4)}}Rt.pelt={id:"pelt",name:"Wolfsfell",type:6,rank:0,icon:"FurShirt",value:2};Rt.fang={id:"fang",name:"Schwarzfangs Zahn",type:6,rank:2,icon:"WolfHead",value:15};Rt.potion={id:"potion",name:"Heiltrank",type:7,rank:0,icon:"HealthPotion",price:5,value:2};qn=n=>Math.floor(n.spec/2),mg=["Leere H\xE4nde","Leere H\xE4nde","Leere H\xE4nde",null,"Ohne Umhang","Stoffwickel"].map((n,e)=>({...Rt["g"+e+"0"],name:n,icon:e<3?"HandBandage":e===4?"Cloak":"LeatherBoot"}));ql=n=>[qn(n),3,4,5].map(e=>zn(n,e));Kl=(n,e)=>n.story&&e.id==="potion"?1:e.value;Rt.feder={id:"feder",name:"Rostrote Schwungfeder",type:6,rank:1,icon:"BowArrow",value:4,info:"Falk fertigt aus drei Federn und einem Wolfsfell einen Moosumhang."}});function Pu(n,e,t,i,r){let s;function a(l,h){let c=Rt[l.id];if(!(!c||c.type>=6)){if(l.on){if(h!==null||zn(e,c.type).id!==c.id)return;if(!c.rank&&!c.look)return r("Grundkleidung bleibt angelegt.");t("g"+c.type+"0")}else{if(h!==c.type||c.type<3&&c.type!==qn(e))return r("Dieser Gegenstand passt hier nicht.");if(!e.bag[c.id])return;t(c.id)}i()}}function o(l,h){l.ondragover=c=>{s&&(c.preventDefault(),c.dataTransfer.dropEffect="move")},l.ondrop=c=>{c.preventDefault(),c.stopPropagation(),s&&a(s,h),s=null}}for(let l of n.querySelectorAll("[data-key]")){let h=l.dataset.key,c=Rt[h],d=!!l.closest(".gearRow,#wear");!c||c.type>=6||(d&&o(l,c.type),l.draggable=!0,l.ondragstart=u=>{s={id:h,on:d},u.dataTransfer.setData("text/plain",h),n.classList.add("dragging")},l.ondragend=()=>{s=null,n.classList.remove("dragging")},l.oncontextmenu=u=>{u.preventDefault(),a({id:h,on:d},d?null:c.type)})}o(n.querySelector(".bagGrid"),null)}function bp(n,e,t,i,r,s){let a=document.createElement("dialog");a.id="builder",a.innerHTML='<header>R A B E N P A S S\u3000 /\u3000 DIE ACHTE MARKE</header><h2>Dein Charakter</h2><section><div><canvas width="420" height="510"></canvas><small>Zum Drehen ziehen</small></div><div><label>Name<input maxlength="14" placeholder="Dein Name" autocomplete="off"></label><h3>Klasse w\xE4hlen</h3><div class="paths"></div><p></p><h3>Haarfarbe</h3><div class="colors"></div><small>Du beginnst in Leinen. Bei der Waffenprobe wird dein Weg best\xE4tigt.</small><button class="begin">Ins Tal aufbrechen</button></div></section>',document.body.append(a);let o=a.querySelector("input"),l=a.querySelector("canvas"),h=0,c=0,d=Math.PI;function u(){t.setLook?.({seed:h,spec:c}),i(t,l,d),a.querySelectorAll(".paths button").forEach((p,g)=>p.classList.toggle("chosen",g===c)),a.querySelectorAll(".colors button").forEach((p,g)=>p.classList.toggle("chosen",g===h)),a.querySelector("p").textContent=e[c].role+" \xB7 "+e[c].blurb}l.onpointerdown=p=>l.setPointerCapture(p.pointerId),l.onpointermove=p=>{p.buttons&&(d+=p.movementX*.02,u())},e.forEach((p,g)=>{let M=document.createElement("button");M.innerHTML=s(p.icon)+p.name,M.onclick=()=>{c=g,u()},a.querySelector(".paths").append(M)}),["Kastanie","Kupfer","Schwarz","Weizen"].forEach((p,g)=>{let M=document.createElement("button");M.textContent=p,M.onclick=()=>{h=g,u()},a.querySelector(".colors").append(M)}),a.oncancel=p=>p.preventDefault(),a.onkeydown=p=>{p.stopPropagation(),p.key==="Enter"&&p.target===o&&a.querySelector(".begin").click()},o.oninput=()=>o.setCustomValidity(""),a.querySelector(".begin").onclick=()=>{let p=o.value.trim();if(!/^[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß -]{1,13}$/.test(p)){o.setCustomValidity("Bitte 2 bis 14 Buchstaben, Leerzeichen oder Bindestriche eingeben."),o.reportValidity();return}Object.assign(n,{name:p,seed:h,spec:c,creating:!1,chosen:c}),a.close(),a.remove(),r()},a.showModal(),u()}var Sp=ai(()=>{Yl()});var Zl,Mp,gg,Jl,xg,_g,Lu,Du,Nu,Ge,Ot,Fu,ct,cn,wp,Tp=ai(()=>{Zl=[-12,-19],Mp=[0,-29],gg=[0,-43],Jl=[-14,-27],xg=[-14,-31],_g=[14,-34],Lu=[-11,-36],Du=[6.5,2],Nu=[1,-6],Ge=(n,e,t,i={})=>({at:n,label:e,text:t,...i}),Ot=(n,e,t,i)=>Ge(n,e,t,{kind:"chest",...i}),Fu=(n,e,t,i)=>Ge(n,e,t,{kind:"herb",...i}),ct=(n,e,t)=>({label:e,value:n,text:t}),cn=(n,e)=>t=>t[n]===e,wp={H04:{title:"Der verschwundene Sold",owner:"Elric",intro:"\u201EDie Acht? Ausschuss vom Gie\xDFer. Wenn du unbedingt z\xE4hlen willst, such den Soldkasten. Sieben Mann warten seit Sonnenaufgang auf ihr Geld.\u201C",steps:[Ot([3,-2],"Zahlstand durchsuchen","Die Bretter unter dem Tisch sind hell aufgesch\xFCrft. Die Kerbe endet genau unter dem Haken des Lastenkrans. Am Haken klebt rotes Wachs."),Ge(Du,"Die Last am Kran sichern","Die Last h\xE4ngt schief. Unterleg zuerst den Kasten, lass dann das Seil nach. Erst wenn die Kette durchh\xE4ngt, l\xE4sst sich der Haken l\xF6sen.",{sequence:["Kasten unterlegen","Seil nachlassen","Haken l\xF6sen"]}),Ot([5,7],"Der Schleifspur ins Lager folgen","Der Lagerknecht will dich an der T\xFCr abfangen. Hinter ihm knarrt eine lose Diele. \xDCber die Speichertreppe kannst du hinter den Verschlag sehen.",{choices:[ct("witness","Den Knecht mit dem Siegel konfrontieren","\u201EIch sollte das Essen abrechnen. Der Hauptmann sagte, ich h\xE4tte einen Mund zu viel gez\xE4hlt.\u201C Er zieht die Diele hoch."),ct("balcony","Unbemerkt \xFCber die Treppe gehen","Der Knecht h\xF6rt die Schritte auf der Treppe und h\xE4lt dich f\xFCr den Zahlmeister. \u201EIch hab die achte schon rausgenommen!\u201C")]}),Ge([5.8,10],"Vom Absatz in den Verschlag schauen","Ein loser Boden. An der Kante steckt eine zusammengefaltete Quittung. Vom Hof aus w\xE4re sie unsichtbar geblieben.",{when:cn("H04","balcony")}),Ot([3.2,8.5],"Sold und Marken z\xE4hlen","Sieben Lohnt\xFCten, alle quittiert. Acht Essensmarken. Die letzte tr\xE4gst du neben deiner Acht ins Buch ein. Auf beiden klebt das Wachs von Elrics Siegel.")],end:n=>n.H04==="witness"?"\u201ELass den Jungen da raus.\u201C Elric teilt den Sold auf, ohne eine einzige der sieben T\xFCten zu pr\xFCfen. Du beh\xE4ltst den Abdruck der achten Essensmarke.":"\u201EUnd wer hat dich da oben gesehen?\u201C Elric bemerkt seinen Fehler und z\xE4hlt dir schweigend den Finderlohn aus. Sieben L\xF6hne, acht Mahlzeiten.",xp:45,coins:6},H05:{title:"Die erste Schicht",owner:"Bram",intro:"\u201EAcht Leute? Dann such die Stelle, an der der achte stand. Nimm dir Werkzeug. Du bringst es hinterher zur\xFCck. Die Schlaufe kannst du behalten.\u201C",steps:[Ot([-4,1.5],"Leihwerkzeug ausw\xE4hlen","Auf Brams Bank liegen eine Zange, ein F\xE4hrtenbrett und zwei Gl\xE4ser. Eine Probe gen\xFCgt. Die sp\xE4tere Waffenwahl steht dir bei jeder Lehre frei.",{choices:[ct("Bram","Schmiede \xB7 Feuer und Eisen","Die Bruchkanten am Keil stehen gegeneinander. Bram schiebt dir die Zange zu."),ct("Falk","Jagd \xB7 Die Spur am Wasser","Falk hat am unteren Pfad eine Kerbe in den Zaun geschnitten. Sie zeigt zum Steg."),ct("Mara","Alchemie \xB7 Der Atem des Sees","Die Gl\xE4ser tragen je eine Kerbe am Boden. Mara wartet im S\xFCdviertel.")]}),Ge([-3.2,-2.5],"Den abgebrochenen Keil pr\xFCfen","Erst kalt die Bruchfl\xE4chen anpassen. Dann an der Esse bis zur Kirschglut w\xE4rmen. Zum Schluss ins Wasser, sagt Bram.",{when:cn("H05","Bram"),sequence:["Kanten anpassen","Kirschglut abwarten","Abschrecken"]}),Ge("Falk","Falk nach dem F\xE4hrtenbrett fragen","\u201ESchau unter die unterste Bohle. Vier Zehen geh\xF6ren dem Wolf. Die breite Rille kommt vom Nachziehen einer eisernen Stange.\u201C",{when:cn("H05","Falk")}),Ge(Zl,"Am Ufer die Spuren trennen","Das Brett zeigt dir erst die Tiefe der Pfote. Daneben l\xE4uft eine Schleifspur aus dem Wasser direkt auf den trockenen Kies.",{when:cn("H05","Falk"),sequence:["Pfote abmessen","Schleifspur freilegen","Kies absuchen"]}),Ge("Mara","Mara die Gl\xE4ser zeigen","\u201ENimm das klare Wasser zuerst. Sonst bleibt der Grubenschlamm an deinen H\xE4nden. Ein Tropfen vom St\xE4ngel reicht.\u201C",{when:cn("H05","Mara")}),Fu([-3.5,-4.7],"Oberhalb des Rads eine Probe ziehen","Der Saft der Wassersterne bleibt im klaren Wasser blass. Das erste Glas bekommt einen wei\xDFen Faden.",{when:cn("H05","Mara")}),Ge([-2,13.8],"Am Ablauf die Proben vergleichen","Leg die Gl\xE4ser nebeneinander, brich den St\xE4ngel und gib den Saft ins zweite Glas. Das Wasser am Ablauf f\xE4rbt sich rostrot.",{when:cn("H05","Mara"),sequence:["Gl\xE4ser anstellen","St\xE4ngel brechen","Saft eintropfen"]})],end:n=>({Bram:"Bram legt die beiden H\xE4lften in deine Hand. \u201ESiehst du das helle Korn? Der Keil h\xE4tte einen einzigen Probelauf halten sollen. Ich habe ihn selbst geschmiedet.\u201C",Falk:"Im Kies lag der Abdruck einer Arbeitssohle. Der Wartungssteg wurde letzte Nacht benutzt. Bram zieht dir die Trageschlaufe fest.",Mara:"\u201ENur das Wasser aus der Grube schl\xE4gt so um.\u201C Bram betrachtet die Gl\xE4ser. \u201EDann hat jemand einen zweiten Zulauf ge\xF6ffnet.\u201C"})[n.H05]+" Die Lehrprobe ist bestanden. Der Riemen geh\xF6rt dir.",xp:55,coins:0},H06:{title:"W\xF6lfe vor dem Tor",owner:"Elric",intro:"\u201EEiner der sieben fehlt bei der Auszahlung. Er sitzt am Waldzaun fest. Nimm am \xDCbungsplatz eine Waffe und hol ihn da raus.\u201C",steps:[Ot(Nu,"Am \xDCbungsplatz eine Waffe nehmen","Ein Ruf vom Zaun. Der Mann kann kaum auftreten. W\xE4hle deinen ersten Kampfweg. Dein Lehrberuf bleibt davon unber\xFChrt.",{choices:[ct("club","Vorhut \xB7 Kn\xFCppel mit Handschutz","Die Lederschlaufe geh\xF6rt \xFCber das Handgelenk. Am Zaun kannst du einen Wolf nach dem anderen abfangen."),ct("bow","Waldl\xE4ufer \xB7 Einfacher Bogen","Vom freien Weg hast du Sicht bis zum Zaun. Halte die W\xF6lfe auf Abstand."),ct("staff","Zirkel \xB7 Haselstab","Die Rinde ist vom \xDCben glatt. Richte das obere Ende auf den ersten Wolf und halte die Stra\xDFe frei.")]}),Ge([-5,-8],"Den Bergmann hinter den Zaun lotsen","\u201EHier dr\xFCben!\u201C Du legst einen blutigen Lappen an die Weggabelung. Der Bergmann kriecht unter der Strebe hindurch und wartet in Deckung."),{label:"Zwei Waldw\xF6lfe zur\xFCckschlagen",kill:"wolf",count:2},Ot([-5,-8],"Den Bergmann aus der Deckung holen","\u201EIch hei\xDFe Eno. Ilva hat die Notbremse gezogen. Sie blieb zur\xFCck, damit wir rauskonnten.\u201C Eno gibt dir einen blauen Faden. \u201EFrag Falk nach dem unteren Pfad.\u201C")],end:"Elric streicht Enos Namen von der Vermisstenliste. \u201EIlva war nie auf meiner Schicht.\u201C Sein Daumen liegt genau dort, wo die n\xE4chste Zeile beginnen m\xFCsste.",xp:65,coins:10},H07:{title:"Schwarzfangs Revier",owner:"Falk",intro:"\u201EDer Leitwolf schl\xE4ft neben einem warmen Luftschacht. Seit dem Sturm liegt da ein St\xFCck Eisen. Ich brauch das Eisen. Was du mit dem Wolf machst, \xFCberlasse ich dir.\u201C",steps:[Ge([-11,-30],"Am Nordufer die F\xE4hrte lesen",n=>(n.N03==="sign"?"Falks Warnzeichen weist dich an der Falle vorbei. ":n.N03==="feed"?"Jemand hat die Raufe frisch gef\xFCllt. ":"")+"Ein breiter Abdruck f\xFChrt hangaufw\xE4rts. Ein zweiter, kleiner als ein Daumen, verschwindet im Gras. Schwarzfang bewacht Junge.",{choices:[ct("bypass","\xDCber den Grat ablenken","Vom oberen Pfad erreichst du einen morschen Ast. Wenn er ins Ger\xF6ll f\xE4llt, hast du Zeit f\xFCr den Bau."),ct("hunt","Schwarzfang auf dem Nordweg stellen","Die gro\xDFen Pfotenabdr\xFCcke f\xFChren zur Feste. Der Bau liegt abseits davon am Westhang.")]}),Ge([-13,-38],"Am Grat den Ast l\xF6sen","Das Gewicht h\xE4ngt an einem Rindenstreifen. Dr\xFCcke den Ast hoch, l\xF6se die Rinde und lass ihn ins Ger\xF6ll rollen.",{when:cn("H07","bypass"),sequence:["Ast anheben","Rinde trennen","Ins Ger\xF6ll sto\xDFen"]}),{label:"Schwarzfang unterhalb der Feste stellen",kill:"boss",count:1,when:cn("H07","hunt")},Ot([-6,-41],"Die Strebe am Bau bergen","Warmes Wasser sickert aus einem Spalt. In der verbogenen Strebe findest du drei schr\xE4g eingeschlagene Kerben. Bram markiert so jedes St\xFCck aus seiner Werkstatt.")],end:n=>(n.H07==="bypass"?"\u201EDie Jungen werden den Schlag noch eine Weile f\xFCrchten.\u201C":"Falk wickelt das Eisen in ein St\xFCck Fell.")+" Er h\xE4lt die Strebe gegen das Licht. \u201EDie geh\xF6rt zum kleinen Wehr. Warum fehlt das auf Neros Karte?\u201C",xp:65,coins:8},H08:{title:"Ein Weg f\xFCr zwei Herren",owner:"Nero",intro:"\u201EEin Pfad verschwindet schnell unter Schnee. Auf Pergament braucht man ein Messer. Siehst du den Schornstein der Schmiede? Wir nehmen ihn als Peilpunkt.\u201C",steps:[Ge(Jl,"Vom roten Tuch am Wehr peilen","Du spannst Neros rote Schnur vom Tuch zur Esse. Der Strich auf dem Pergament endet am Rand einer aufgerauten Stelle."),Ge([-12,-34],"Die zweite Linie vom Grat ziehen","Die zweite Schnur kreuzt die erste genau dort, wo das Pergament fast durchsichtig ist. Unter dem d\xFCnnen Leder zeichnet sich ein Treppenlauf ab."),Ge("Nero","Nero die ausradierte Treppe zeigen","\u201EElric lie\xDF mich den Wartungsweg abschaben. Solange ihn keiner fand, fragte auch keiner, wer da unten arbeitet. Ein gutes Blatt habe ich noch. F\xFCr wen soll ich es siegeln?\u201C",{choices:[ct("watch","An die Wache \xB7 Leitern am Nordbogen","Die Wache schafft Leitern an den Bogen. Eno bekommt Geleit \xFCber das Ausfalltor."),ct("guild","An die H\xE4ndler \xB7 Zugang zum Lagerkeller","Ein Fuhrmann l\xE4sst den Vorratswagen versetzen. Die Winde im Keller kann Eno unter dem Tor hindurchbringen.")]}),Ot([1.5,5.5],"Die Abschrift am Botenstand abgeben",n=>n.H08==="watch"?"Die Stellvertreterin bindet das Blatt mit einer Lederschnur an ihre Leiter. \u201EIch warte am Bogen.\u201C":"Der Fuhrmann verbirgt das Siegel unter seinem Verband. \u201EKlopf an der Kellerluke. Dreimal.\u201C")],end:"Nero schabt den letzten Fleck frei. \u201EDer erste Absatz liegt direkt hinter dem kleinen Fall. \xD6ffne die seitliche Rinne, ehe du den Ablauf ziehst.\u201C",xp:75,coins:9},H09:{title:"Hinter dem Donner",owner:"Lysa",intro:"\u201EAls Kinder haben Ilva und ich durch die Wand geklopft. Die Kleine musste immer das letzte Wort haben. Ich konnte klopfen, wie ich wollte. Sie hat jedes Mal einen draufgesetzt.\u201C",steps:[Ge(Zl,"Die kleine Schleuse \xF6ffnen","Das verbogene Eisen passt unter den Hebel. Die seitliche Rinne nimmt den Druck auf. Erst dann darf der Ablauf aufgehen.",{sequence:["Strebe einsetzen","Seitenrinne \xF6ffnen","Ablauf ziehen"]}),Ge([-13,-19],"Die schwarzen Stufen am Steg pr\xFCfen","Der Nebenfall weicht zur\xFCck. Auf den Stufen liegt Ru\xDF. Durch ein Rohr h\xF6rst du den letzten Hammerschlag immer wieder. Probiere einen neuen Takt.",{choices:[ct("short","Kurz \xB7 kurz \xB7 lang","Zwei kleine Zacken und ein langer. Der Zeiger malt dieselben drei Zacken ein zweites Mal."),ct("long","Lang \xB7 kurz \xB7 lang","Ein langer Strich, ein kurzer, ein langer. Der Zeiger wiederholt alle drei.")]}),Ge([-10,-19],"Den Druckzeiger am Rohr ablesen",n=>(n.H09==="short"?"\xB7 \xB7 \u2014":"\u2014 \xB7 \u2014")+"   Dann noch ein Ausschlag. Vier statt drei! Das Echo im Fels kennt nur die Wiederholung. Jemand sitzt noch am Rad."),Ot([-9,-16],"Die Klinke am Wartungsgitter einh\xE4ngen",n=>(n.N04==="customs"?"Am Zolltisch leuchtet eine der sechs Lampen. ":n.N04==="hatch"?"Unter der letzten Diele findest du den versprochenen Riegel. ":"")+"Knietief steht das Wasser hinter der T\xFCr. Der Schacht f\xE4llt steil ab. Auf der Messlatte steht \u201EAblass nur von der Feste\u201C. Du arretierst das Gitter f\xFCr den R\xFCckweg.")],end:"Lysa h\xE4lt einen Finger hoch. \u201EEinen mehr. Ilva lebt.\u201C W\xE4hrend du erz\xE4hlst, n\xE4ht sie ein gestepptes Futter in deine Jacke. Die kleine Tasche im linken Saum passt genau um den Keil.",xp:90,coins:8},H10:{title:"Der letzte Bote",owner:"Falk",intro:n=>"\u201EEno will aussagen. Sein Bein tr\xE4gt ihn bis zur n\xE4chsten Deckung, weiter nicht. Geh vor und gib ihm jedes Mal ein Zeichen.\u201C "+(n.H08==="watch"?"Die Leitern der Wache stehen am Nordbogen.":"Der Fuhrmann hat die Kellerluke freiger\xE4umt."),steps:[Ot([-5,-8],"Eno am Waldzaun abholen","Eno rei\xDFt einen Streifen vom Verband. \u201EWenn ich ihn hochhalte, bin ich in Deckung. Zweimal pfeifen hei\xDFt weiter. Und wenn es eng wird, warte ich hier.\u201C"),Ge(Mp,"Den Wachen die Leiter sichern","Zwei Wachen halten die Leiter aufrecht. H\xE4ng oben den Gurt ein, heb den Riegel an und winke erst dann Eno her\xFCber.",{when:cn("H08","watch"),sequence:["Gurt einh\xE4ngen","Riegel heben","Eno heranwinken"]}),Ot([5,-6],"Durch die Luke zum Lastengang","Auf drei kurze Schl\xE4ge hin \xF6ffnet ein Fuhrmann die Luke. Der Verbandskorb h\xE4lt sie f\xFCr Eno offen. Die Handwinde am anderen Ende klemmt.",{when:cn("H08","guild")}),Ge([4,-29],"Das Gegengewicht versetzen","Spanne die Winde, bevor du den Bolzen ziehst. Wenn das Gewicht unten ist, gib Eno das Zeichen.",{when:cn("H08","guild"),sequence:["Winde spannen","Bolzen ziehen","Zweimal pfeifen"]}),Ge(xg,"Enos Aussage an der Zisterne aufnehmen",n=>(n.H08==="watch"?"Die Wache reicht Eno eine Hand. ":"Der Fuhrmann zieht den leeren Korb herein. ")+"\u201EIch hab Ilva abgel\xF6st, als das Rad noch lief. Sie sollte nur einen einzigen Hub pr\xFCfen. Danach hat der Hauptmann ihr das Geld f\xFCr die Nacht aus eigener Tasche gegeben.\u201C")],end:"Falk schiebt die Aussage unter sein Wams. \u201EDie Schicht ist im Archiv eingetragen. Brams Schl\xFCssel passt an die Lieferantent\xFCr der Feste. Zeig ihm den Verband, er kennt den Stich.\u201C",xp:75,coins:10},H11:{title:"Die Unterschrift",owner:"Bram",intro:"\u201EIch habe nie eine Reparatur abgerechnet, nur den Keil. Nimm den Werkhofschl\xFCssel. Im Archiv steht mein Name auf der ersten Seite. Sieh nach, wessen Name darunter steht.\u201C",steps:[Ge([-5,-42],"Den Lieferanteneingang \xF6ffnen","Der schwere Schl\xFCssel greift. Im T\xFCrsturz stehen zwei eiserne W\xE4chter. Ihre Gelenke f\xFChren mit Ketten zu einer Fallt\xFCr im Boden."),Ot(gg,"Die Reparaturrechnung pr\xFCfen","Unter Brams Beleg f\xFCr einen Probelauf sitzt ein zweites Blatt. \u201EGegengewicht erneuert, voll belastbar.\u201C Darunter Elrics Unterschrift. Die Tinte hat aufs Lohnbuch abgef\xE4rbt."),Ot([3,-43],"Die achte Lohnzeile sichern","Im schr\xE4gen Licht l\xE4sst sich der gestrichene Eintrag lesen. \u201EIlva, Handwache.\u201C Zwei Belege gen\xFCgen. Hinter dem Band steckt noch der Nachtbefehl. Die Ketten spannen sich.",{choices:[ct("ledger","Mit zwei Belegen zur Fallt\xFCr","Du schiebst das Lohnbuch unter den Arm. Die rechte Wache holt aus."),ct("order","Noch den Nachtbefehl bergen","Die Klappe am Schreibpult springt auf. Ein Stiefel setzt sich in Bewegung.")]}),Ot([5,-40],"Den Nachtbefehl abschreiben","\u201EBeim n\xE4chsten Frost meiden die Fuhrleute den Pass. Er darf nicht schlie\xDFen. Die Handwache bleibt unter uns.\u201C Das gestrichene Datum ist die Sturmnacht.",{when:cn("H11","order")}),Ge([2,-40],"Die Eidwachen voneinander trennen","Die Bodenkette hebt die Fallt\xFCr. Zieh sie straff, dr\xFCck die Klinke ein und schl\xFCpfe an den getrennten W\xE4chtern vorbei.",{sequence:["Kette spannen","Klinke eindr\xFCcken","Durchschl\xFCpfen"]}),Ge("Elric","Marke und Rechnung auf den Tisch legen",n=>"\u201EIch habe die Reparatur best\xE4tigt. Die Handwache h\xE4tte bei jeder Pr\xFCfung verraten, dass das Gewicht noch gebrochen ist.\u201C "+(n.H11==="order"?"Elric sieht die Abschrift. \u201EBei einer Sperre w\xE4ren die Fuhrleute fort gewesen. Dann h\xE4tte im Winter das ganze Tal gehungert.\u201C":"Auf die Frage nach dem Grund sieht er zum S\xFCdtor und schweigt."))],end:n=>"\u201EIch h\xE4tte den Keil wieder mitnehmen m\xFCssen.\u201C Bram gibt dir einen sauberen Bogen f\xFCr Elrics Unterschrift. "+(n.H11==="order"?"\u201ESchreib auch auf, was er \xFCber die Fuhrleute gesagt hat.\u201C":"\u201EWas du nicht belegen kannst, l\xE4sst du aus.\u201C"),xp:85,coins:8},H12:{title:"Aussage gegen Aussage",owner:"Lysa",intro:"\u201ESieben Menschen haben meine Schwester gesehen. Und trotzdem brauchte es ein Blatt Papier. Du hast Elric geh\xF6rt. Wer soll die Aussage zuerst bekommen?\u201C",steps:[Ge("Elric","Elric die Aussage vorlegen","Elric legt die Hand auf das Abzeichen. \u201EWenn du mich jetzt vor die Leute stellst, \xFCbernimmt die Stellvertreterin. Wenn Lysa das Blatt versiegelt, bleibe ich bis zum Morgen.\u201C",{choices:[ct("public","Vor den sieben Arbeitern aussagen lassen","Elric geht zu den sieben am Markttisch. Noch bevor er spricht, nimmt er das Zeichen der Wache vom Kragen."),ct("sealed","Lysa das Gest\xE4ndnis anvertrauen","Elric setzt seinen Namen unter die Aussage und wickelt den Ablassschl\xFCssel in das Papier.")]}),Ot([1,4],"Das Kommando am Markttisch \xFCbergeben","Sieben Unterschriften stehen unter Elrics Namen. Die Stellvertreterin nimmt das Abzeichen und legt dir den Schl\xFCssel zum Ablass auf die Hand.",{when:cn("H12","public")}),Ge("Lysa","Den Umschlag mit blauem Garn versiegeln","Lysa zieht den Faden zweimal durchs Siegel. \u201EMorgen liest er das hier selbst vor. Jetzt nimm den Schl\xFCssel.\u201C",{when:cn("H12","sealed")}),Ge(Jl,"Den Pegel im Wehrhaus senken","Die rote Kerbe markiert die Kapellenschwelle. Schlie\xDFe erst das Schloss auf, zieh das Rad bis zur Kerbe, steck den Sicherungsstift ein.",{sequence:["Schloss \xF6ffnen","Rad bis Rot drehen","Stift einstecken"]})],end:n=>(n.H12==="public"?"Die Stellvertreterin l\xE4sst den Weg zur Kapelle ausrufen. ":"Elric schickt die Wache zur Kapelle. ")+"\u201EDie Stufen sind frei.\u201C Lysa gibt dir den Keil mit. \u201E\xDCbe im Hof, bevor du runtergehst. Du wirst beide H\xE4nde brauchen.\u201C",xp:85,coins:12},H13:{title:"Wachtfeuer",owner:"Mara",intro:"\u201ENoch eine rote Linie auf dem Pegel, dann steht das Wasser in meinem Lazarett. Bring das Feuer vom Bogen zum S\xFCdtor. Erst wenn die Leute es sehen, r\xE4umen sie die unteren H\xF6fe.\u201C",steps:[Ge(Mp,"Die Warnfackel am Nordbogen entz\xFCnden","Der Rauch zieht nach S\xFCden. \xDCber die D\xE4cher kannst du die Leiter ausrollen. Unten im Lastengang warten die verriegelten Werkh\xF6fe.",{choices:[ct("roofs","Auf den Dachweg steigen","Du klemmst die glimmende Lunte in eine Laterne. So hast du beim Klettern die H\xE4nde frei."),ct("passage","Den gesch\xFCtzten Lastengang nehmen","Du hebst die Laterne dicht \xFCber den Boden. Zugluft verr\xE4t die n\xE4chste T\xFCr.")]}),Ge(Du,"Die Leiter an der Speichertreppe ausrollen","Eine Schlinge tr\xE4gt die ganze Last. Sicher das obere Ende, trenne das Halteseil und lass die Sprossen bis zur Treppe fallen.",{when:cn("H13","roofs"),sequence:["Schlinge sichern","Halteseil trennen","Leiter ausrollen"]}),Ge([-3.2,0],"Die Werkh\xF6fe von innen entriegeln","Hebe den Balken aus beiden Lagern. Lege ihn quer vor die T\xFCr und sichere ihn mit dem Keil. Jetzt kann niemand mehr eingeschlossen werden.",{when:cn("H13","passage"),sequence:["Balken heben","Quer unterlegen","T\xFCr verkeilen"]}),Ge([0,13],"Das Signal am S\xFCdtor geben",n=>(n.N08?"\xDCber dem neuen Segeltuchdach ist das Feuer weithin zu sehen. ":"Das Feuer f\xE4ngt. ")+(n.N01==="porter"?"Der Tr\xE4ger mit Maras Verband schleppt die Arzneikisten nach oben.":n.N01==="driver"?"Der geheilte Treiber f\xFChrt die Maultiere von der Rampe.":"Mara schickt die Helfer zur Rampe.")+" Falk f\xFChrt die Tiere fort. Hinter der letzten Fuhre f\xE4llt der Schlagbaum.")],end:"\u201EJetzt sind alle oben. Alle au\xDFer einer.\u201C Mara reicht dir eine ru\xDFgeschw\xE4rzte Tafel mit der Handschrift des K\xFCsters. \u201EVeyr hat vor dem Versiegeln ein Modell des Wehrs in der Kapelle gelassen.\u201C",xp:75,coins:8},H14:{title:"Das gebrochene Siegel",owner:"Bram",intro:"\u201EUnter der Kapelle gibt es ein kleines Modell. Da kannst du ausprobieren, was uns der Morgen kostet. Am gro\xDFen Hebel geht das nur einmal.\u201C",steps:[Ge(Lu,"Die Schichttafel in der Kapelle pr\xFCfen","Acht L\xF6cher. Sieben sind f\xFCr die Leute im Fels. Am achten h\xE4ngt im Normalbetrieb der Schl\xFCssel der Sicherung. Bei einem Defekt tr\xE4gt die Person am Handrad die Marke. Ohne Abmeldung h\xE4lt Malrecs Eid die Schicht im Berg."),Ge(_g,"Am Erzstollen die Flutlinie verfolgen","Das untere Wehr f\xFChrt direkt hierher. Enos Kreidestriche enden unter der Flutlinie. Der Hammer liefe weiter, doch das Erz und der Winterlohn der Bergleute w\xE4ren verloren."),Ge([-3.2,-2.5],"Das Lager des Hammerbaums pr\xFCfen","L\xF6st du den Balken, blockiert er die Druckklappe. Der Stollen bleibt trocken. Bis zum Fr\xFChjahr blieben Bram und seinen Lehrlingen nur die kleinen Ambosse."),Ge(Lu,"Beide Stellungen am Modell pr\xFCfen","Ein Versuch ohne Folgen. Zieh den unteren Hebel, setze das Modell zur\xFCck und l\xF6se dann den Hammerbaum. Das Wasser bleibt in beiden F\xE4llen unter den H\xE4usern.",{sequence:["Unteres Wehr \xF6ffnen","Modell zur\xFCcksetzen","Hammerbaum l\xF6sen"]}),Ge(Jl,"Ilva am Sprechrohr antworten","Drei Schl\xE4ge. Ein vierter. Dann zum ersten Mal eine Stimme. \u201EKeiner bleibt hier unten, um euch das Rechnen zu ersparen.\u201C Die letzte Entscheidung kann warten, bis Ilva drau\xDFen ist.")],end:"\u201EWenn du den Stollen flutest, verlieren sieben Leute ihre Arbeit. Wenn du den Hammer opferst, verlieren meine Lehrlinge ihre.\u201C Bram legt den Keil in deine Tasche. \u201EBring sie erst mal heim.\u201C",xp:90,coins:10},H15:{title:"Die achte Stelle",owner:"Lysa",intro:"\u201EIch habe ihren Namen an die achte Stelle geschrieben. Bevor du zu ihr hinabsteigst, lass dir den Schutz bei der Person anpassen, die dir dein erstes Werkzeug geliehen hat.\u201C",steps:[Ge("Bram","Bei Bram die Schutzlagen anpassen","Bram klopft den letzten Niet flach. \u201ESo bleibt die Schulter frei. Und jetzt zeig mir, dass du bremsen kannst.\u201C",{when:cn("H05","Bram")}),Ge("Falk","Bei Falk die Schutzlagen anpassen","Falk verk\xFCrzt den Riemen. \u201EDeine Waffe darf beim Ausweichen nicht h\xE4ngen bleiben.\u201C",{when:cn("H05","Falk")}),Ge("Mara","Bei Mara die Schutzlagen anpassen","Mara versiegelt die N\xE4hte mit Wachs. \u201EHalt den linken Saum trocken. Der Keil sitzt darin.\u201C",{when:cn("H05","Mara")}),Ge(Nu,"Am \xDCbungsplatz den Schwall abfangen","Unterbrich den Ruf der ersten Puppe. Wechsel dann zur zweiten. Wenn sich der rote Kreis ausbreitet, tritt zur\xFCck.",{sequence:["Ruf unterbrechen","Ziel wechseln","Zur\xFCcktreten"]}),Ge(Zl,"Die Handwinde am Steg entriegeln","Das Gitter hebt sich. Ein alter Befehl dringt aus der Tiefe. \u201EKeine Schicht endet ohne die Acht.\u201C Aus deiner Jacke kommt ein leises Klirren.")],end:"Lysa zieht die letzten F\xE4den fest. \u201EF\xFCnf Pl\xE4tze sind am Rad. Wenn du niemanden mitbringst, schicke ich dir Hilfe.\u201C Nimm zuerst den Auftrag f\xFCr den Chor an.",xp:90,coins:0},H16:{title:"Der versunkene Chor",owner:"Lysa",intro:n=>"\u201EDie Eidwachen bewachen den Einlass. Veyr glaubt, Ilva sei ein Echo. Achte auf den zus\xE4tzlichen Schlag. Hinter den Zwillingen h\xE4lt Malrec die letzte Schicht fest.\u201C "+(n.N09?"Der Lehrling schl\xE4gt Veyrs alten Takt. Der H\xFCter z\xF6gert. ":"")+"Mit J bildest du eine Gruppe f\xFCr f\xFCnf Pl\xE4tze. Freie Pl\xE4tze k\xF6nnen Gef\xE4hrten \xFCbernehmen.",steps:[{label:"Den Chor bis zum Sieg \xFCber Malrec durchqueren \xB7 J",kill:"dungeon",count:1}],end:"Die Stimme im Zahnkranz verstummt. Ilva kann endlich die Hand vom Rad nehmen. Sieben Namen sind abgemeldet, die achte Marke sitzt im Brett. Veyr zieht Ilva \xFCber die Schwelle. Ein Riegel h\xE4lt das Wehr bis zur letzten Umleitung.",xp:100,coins:15},H17:{title:"Wer morgen Arbeit hat",owner:"Lysa",intro:"Ilva sitzt neben ihrer Schwester. Ihre Finger schlie\xDFen sich immer wieder um ein unsichtbares Rad. \u201EAlle sind drau\xDFen. Jetzt kannst du entscheiden. Ich komme mit bis zum Steg.\u201C",steps:[Ge(Zl,"Ilva am Steg treffen",n=>(n.H08==="watch"?"Eine Wache rollt die Strickleiter auf.":"Der Fuhrmann leert den letzten Verbandskorb.")+" Ilva zeigt auf zwei Gest\xE4nge. \u201EDas untere f\xFChrt ins Erz. Das obere l\xF6st den Balken. Beide halten die Flut vom Tal fern.\u201C"),Ge(Jl,"Die letzte Umleitung festlegen","Deine Wahl bleibt bestehen. Beide Wege retten Ilva und das Tal. Welchen Verlust nimmst du in Kauf?",{choices:[ct("flood","Erzstollen fluten \xB7 der gro\xDFe Hammer bleibt","Du ziehst den unteren Hebel. Das Wasser verschluckt einen Kreidestrich nach dem anderen. Aus dem Tal antwortet ein einzelner tiefer Hammerschlag."),ct("beam","Hammerbaum opfern \xB7 der Stollen bleibt trocken","Du schl\xE4gst die Sicherung aus dem Lager. Der Balken rutscht vor die Klappe. Ein letztes Mal dreht das Rad leer.")]}),Ge("Falk","Mit den sieben Bergleuten sprechen","Sie sitzen auf ihren Werkzeugkisten. Falk breitet eine Karte der alten K\xF6hlerei aus. \u201EWei\xDFt du, ob sie noch Leute brauchen?\u201C Du tr\xE4gst die Frage als erstes Vorhaben f\xFCr den Winter ein.",{when:cn("H17","flood")}),Ge("Bram","Die Lehrlinge am Handamboss besuchen","Die kleinen H\xE4mmer klingen heller. Bram teilt die Arbeit in kurze Schichten. Am S\xFCdtor knarrt der erste Wagen unter der Last der Erzs\xE4cke.",{when:cn("H17","beam")}),Ot([1,4],"Das Schichtbuch am Markt schlie\xDFen",n=>(n.H12==="public"?"Die Stellvertreterin nimmt das Protokoll an.":"Elric legt vor Lysa sein Abzeichen ab. Der Umschlag wird vor den sieben ge\xF6ffnet.")+" "+{Bram:"Bram dr\xFCckt die Kerbe in der Acht flach.",Falk:"Falk zieht den Riemen der Spange nach.",Mara:"Mara reibt das Messing blank."}[n.H05]+(n.N10?" Am Ofen wartet ein achter Hocker.":""))],end:n=>(n.H17==="flood"?"Morgen wird Bram sein Erz von jenseits des Passes holen.":"\xDCber der stillen Halle spannt Lysa eine Plane auf. Du erkennst den Stoff deines ersten Dachs.")+" Ilva steckt dir die gekerbte Acht an die Naht. \u201EWer hat dir das denn so schief gen\xE4ht?\u201C \u2013 \u201EDeine Schwester.\u201C \u2013 \u201EDann h\xE4lt\u2019s.\u201C",xp:0,coins:0},N01:{title:"Bittere Medizin",owner:"Mara",after:"H03",intro:"\u201EZwei M\xE4nner liegen im Fieber. F\xFCr eine volle Dosis reicht es noch. Nimm das Kraut mit den glatten R\xE4ndern. Wenn es nach Harz riecht, wasch dir sofort die H\xE4nde.\u201C",steps:[Fu([3,15],"Am S\xFCdtor Mondkraut von Pechblatt trennen","Beide Pflanzen sind silbern. Pr\xFCfe erst den Blattrand, reib das glatte Blatt zwischen den Fingern und pfl\xFCcke das mit dem bitteren Duft.",{sequence:["Blattrand pr\xFCfen","Glattes Blatt reiben","Bitteres Kraut pfl\xFCcken"]}),Ot([3,9],"Den Trunk am Krankenlager verteilen","Der Tr\xE4ger kennt den Weg zu den trockenen Speichern. Der Maultiertreiber wei\xDF, wie er die scheuen Tiere an den Wagen vorbeibringt. F\xFCr den anderen bleiben kalte Umschl\xE4ge.",{choices:[ct("porter","Dem Tr\xE4ger die Schale reichen","Seine Hand zittert, aber er leert die Schale. \u201EDie Verb\xE4nde geh\xF6ren nach oben. Ich zeige ihnen den Weg.\u201C"),ct("driver","Dem Maultiertreiber helfen","\u201EDie Graue zuerst\u201C, fl\xFCstert er. \u201EDann folgen alle anderen von selbst.\u201C")]})],end:n=>(n.N01==="porter"?"Der Tr\xE4ger probiert die Schulterriemen.":"Der Treiber legt die Hand auf die Stirn der Grauen.")+" Mara wechselt dem anderen den Umschlag. \u201EDie n\xE4chste Portion koche ich selbst. Hier hast du etwas f\xFCr unterwegs.\u201C",xp:30,coins:3},N02:{title:"Kein Ma\xDF f\xFCr Kinder",owner:"Lysa",after:"H03",intro:"\u201ESchon wieder hei\xDFt es, ich soll den Mantel wegwerfen, weil er keinem Erwachsenen passt. Halt mal die \xC4rmel nebeneinander. Was, wenn jemand den Stoff selbst k\xFCrzer gemacht hat?\u201C",steps:[Ot([6.2,6.8],"Am Speicher die alten N\xE4hte \xF6ffnen","Unter der Naht steckt eine Handbreit Stoff. Der R\xFCcken ist genau dort blank gerieben, wo sich ein breiter Tragriemen kreuzt. Das Futter darf in keine Winde geraten."),Ge([1,4],"Im Hof die Trageweisen vergleichen","Am Schichttisch h\xE4ngt eine Kraxe. Daneben steht ein schmaler Junge mit einem viel zu langen Schurz. Wem zeigst du den Mantel zuerst?",{choices:[ct("worker","Eno die blanken Stellen zeigen","\u201EMeine Kraxe!\u201C Eno legt die Gurte \xFCber den R\xFCcken. Sie decken die hellen Stellen genau ab."),ct("helper","Jost die \xC4rmel anhalten","\u201EIch binde die hinten zu. Eno dagegen h\xE4ngt st\xE4ndig \xFCber dem Seilzug.\u201C Jost sucht dir Enos Kraxe heraus.")]}),Ot([3,6.5],"Den Mantel f\xFCr Eno abstecken","Erst die Falte im R\xFCcken \xF6ffnen, dann die Kraxe auflegen. Zuletzt die \xC4rmel oberhalb der H\xE4nde s\xE4umen, damit sie am Seilzug frei bleiben.",{sequence:["R\xFCckenfalte \xF6ffnen","Kraxe auflegen","\xC4rmel s\xE4umen"]})],end:"Auf dem R\xFCcken von Enos Mantel sitzt jetzt ein blauer Flicken. Lysa n\xE4ht ein kleines St\xFCck vom alten Saum hinein. \u201EWenn er sich b\xFCckt, hat er endlich wieder Luft.\u201C",xp:30,coins:4},N03:{title:"Ein leerer K\xE4fig",owner:"Falk",after:"H03",intro:"\u201EAn der Falle sitzt ein Wolf, sagt der Wilderer. Ich geh mit dir jede Wette ein, dass dieser Wolf Stiefel tr\xE4gt.\u201C",steps:[Ot([-7,-16],"Den K\xE4fig am Seeweg untersuchen","Die Gitterst\xE4be sind nach au\xDFen gebogen. In der Schlinge h\xE4ngt grauer Faden. Die vier Pfotenabdr\xFCcke vor dem K\xE4fig sind genau gleich tief."),Ge([-9,-20],"Die r\xFCckw\xE4rts gesetzten Spuren verfolgen","Die Abdr\xFCcke enden an einem St\xFCck geschnitztem Holz. Dahinter f\xFChren schmale Stiefelspuren weg. Ein Kind hat sich befreit. Der Wilderer sieht die F\xE4den in deiner Hand und schluckt.",{choices:[ct("sign","Die Schlinge ausl\xF6sen und den Pfad markieren","Ein langer Ast f\xE4ngt den Schlag. Du bindest das verbogene Eisen an den Pfosten, gut sichtbar f\xFCr die Kinder."),ct("feed","Den Wilderer die Falle abbauen lassen","Er \xF6ffnet die Schlinge mit beiden H\xE4nden. \u201EIch stell ihnen am Grat eine Raufe hin. Dann bleiben sie vom Ufer weg.\u201C")]})],end:n=>n.N03==="sign"?"Falk schneidet ein Warnzeichen ins Holz. \u201EEin Wolf h\xE4tte sich wenigstens gesch\xE4mt.\u201C":"Falk schultert einen Sack Heu f\xFCr den Futterplatz. Den falschen Pfotenstempel wirft er ins Feuer.",xp:30,coins:4},N04:{title:"Auf den Spuren der Schmuggler",owner:"Nero",after:"H06",intro:"\u201EBeim Zoll fehlen sechs Lampen. Der Keller hat kein Fenster. Nimm diesen Spiegel. F\xFCr das, was du darin siehst, brauch ich deine Unterschrift.\u201C",steps:[Ot([5,-5],"Am Kellerfenster einen Spiegel ausrichten","Der Hof wirft Licht auf den T\xFCrsturz. Fange es dort ein, kippe das Glas zum Boden und richte den Lichtfleck auf das Siegel.",{sequence:["Licht einfangen","Glas abw\xE4rts neigen","Siegel beleuchten"]}),Ot([-8,-17],"Den Lieferschein am zweiten Ausgang pr\xFCfen","Sechs Lampen aus dem Zollbestand. Jede tr\xE4gt den Namen eines Bergmanns. Ein Lieferschein erkl\xE4rt sie zur Nothilfe, doch die Unterschrift fehlt.",{choices:[ct("customs","Den Fehlbestand beim Zoll melden","Der Z\xF6llner stellt am Durchgang eine Bank auf. Bis er alle Namen gepr\xFCft hat, soll jede Lampe dort abgezeichnet werden."),ct("hatch","F\xFCr die Hilfslieferung b\xFCrgen","Du unterschreibst. Ein Tr\xE4ger zeigt dir den Riegel unter der letzten Diele am Steg.")]})],end:n=>n.N04==="customs"?"Nero setzt eine kleine Zollbank auf seinen Plan. \u201EJetzt haben sie endlich ein Buch f\xFCr die Lampen.\u201C":"Nero markiert die geheime Klappe mit einem winzigen Punkt. Die sechs Lampen gehen in die Nachtschicht.",xp:35,coins:5},N05:{title:"Ein Trunk f\xFCr den Winter",owner:"Mara",after:"H06",intro:"\u201EEine Nacht lang h\xE4lt mein Sud. F\xFCr den Winter muss er den Wechsel von Frost und Feuer aushalten. Und wenn es klappt, braucht er einen Namen.\u201C",steps:[Fu([-3.5,-4.7],"Am Zulauf den Wurzelsaft gewinnen","Kalte Wurzeln geben einen klaren Saft. Beim ersten Tropfen auf dem warmen Eisen bildet sich ein feiner roter Rand."),Ge([-4,1.5],"Die Mischung an der Esse pr\xFCfen","Zwei Gl\xE4ser stehen bereit. Im ersten bleibt der Bodensatz nach raschem Abk\xFChlen zur\xFCck. Im zweiten l\xF6st er sich beim langsamen Erw\xE4rmen.",{choices:[ct("winter","Hei\xDF ansetzen, kalt abschlie\xDFen \xB7 Winterklar","Durch die Abk\xFChlung bleibt der Sud hell. \u201EWinterklar\u201C ritzt du in den Stopfen."),ct("ember","Kalt ansetzen, langsam w\xE4rmen \xB7 Herdglut","Der Saft bekommt die Farbe von Bernstein. \u201EHerdglut\u201C ritzt du in den Stopfen.")]}),Ot([4,8],"Das Glas im Lazarett einlagern",n=>"Du stellst \u201E"+(n.N05==="winter"?"Winterklar":"Herdglut")+"\u201C auf das obere Brett. Die Flasche bleibt selbst beim Umdrehen dicht.")],end:n=>"\u201E"+(n.N05==="winter"?"Winterklar":"Herdglut")+" also. In drei Monaten sag ich dir, ob der Name h\xE4lt.\u201C Mara f\xFCllt dir eine Probe ab.",xp:35,coins:4},N06:{title:"Die leere Esse",owner:"Bram",after:"H06",intro:"\u201EJost hat ein Scharnier aus drei N\xE4geln gebaut. Einer klingt falsch. Wie soll der Junge mit dem L\xE4rm der Esse im Ohr jemals h\xF6ren, welcher?\u201C",steps:[Ge([-3,2],"Mit Jost die N\xE4gel nach Tonh\xF6he ordnen","Der l\xE4ngste Nagel brummt tief. Der k\xFCrzeste klingt hell. Beim mittleren zittert ein Riss im Eisen. Klopfe vom tiefsten zum h\xF6chsten Ton.",{sequence:["Langer Nagel","Mittlerer Nagel","Kurzer Nagel"]}),Ot([-4,6],"Die Seitent\xFCr an der Rinne richten","Der mittlere Nagel hat einen Haarriss. Entlaste zuerst den T\xFCrfl\xFCgel, dann tausche den Stift. Wenn du das Holz losl\xE4sst, sollte es frei schwingen.",{sequence:["T\xFCr anheben","Stift ersetzen","Fl\xFCgel freigeben"]})],end:"Jost st\xF6\xDFt die T\xFCr mit einem Finger auf. Vom Hof aus ist die Rinne jetzt zum Greifen nah. Bram hebt den gerissenen Nagel f\xFCr den n\xE4chsten Lehrling auf.",xp:35,coins:6},N07:{title:"Kopfgeld der Wache",owner:"Elric",after:"H09",intro:"\u201EEin Fuhrmann fordert Ersatz f\xFCr einen Wolfsriss. Der Wagen ist noch da. Schau unter die Achse, bevor die Wache wieder f\xFCrs falsche Tier bezahlt.\u201C",steps:[Ot([2,14],"Unter dem Wagen die Achse abtasten","Drei parallele Schnitte, alle gleich tief. In einer Rille klemmt ein Span mit einem kleinen Grat. Ein Zahn h\xE4tte ihn herausgerissen."),Ge([-6,-12],"Die Schnitte mit einer Wolfsspur vergleichen","Ein Kratzer am Zaun wird zum Ende hin immer flacher. Der Fuhrmann sieht den Span. \u201EIch habe ges\xE4gt. Der Zeuge unter dem Wagen hat nichts davon gewusst.\u201C",{choices:[ct("pay","Die Kaution an den Verletzten auszahlen lassen","Die Kaution reicht f\xFCr Verb\xE4nde und die ausgefallene Woche."),ct("work","Den Schaden im Hof abarbeiten lassen","Der Fuhrmann legt seine S\xE4ge ab. Morgen wird er die Arbeit des Verletzten \xFCbernehmen.")]})],end:n=>(n.H12==="public"?"Elric reicht den Fall an seine Stellvertreterin weiter. ":"Elric streicht das Kopfgeld aus dem Buch. ")+(n.N07==="pay"?"Der Zeuge bekommt seine Entsch\xE4digung.":"Der Fuhrmann bekommt die Fr\xFChschicht, bis das Bein des Zeugen geheilt ist."),xp:40,coins:7},N08:{title:"Aus dem Rahmen",owner:"Lysa",after:"H09",intro:"\u201EOben klemmt der Webrahmen zwischen den Balken. Ich will das gute Tuch \xFCber den Hof spannen, bevor noch ein Regen kommt.\u201C",steps:[Ge(Du,"Den Lastenkran am oberen Lager sichern","Der Rahmen h\xE4ngt an einer m\xFCrben Schlaufe. Unten steht Jost. Am Mast liegt die Sperrklinke in Reichweite.",{choices:[ct("rope","Jost das F\xFChrungsseil halten lassen","Jost legt das Seil mit zwei Schl\xE4gen um den Pfosten. \u201EIch hab ihn!\u201C"),ct("catch","Die Sperrklinke selbst einlegen","Mit einem trockenen Klicken rastet die Klinke ein. Die Winde h\xE4lt auch allein.")]}),Ot([5.8,8],"Den Webrahmen durch die Luke holen","L\xF6se die alte Schlaufe. Dreh den Rahmen hochkant, ehe du die Winde nachl\xE4sst. Die beiden l\xE4ngsten Balken passen so durch die \xD6ffnung.",{sequence:["Schlaufe l\xF6sen","Rahmen kippen","Winde nachlassen"]}),Ge([1,3],"Das Segeltuch am Markttisch festbinden",n=>(n.N08==="rope"?"Jost wickelt das Seil vom Pfosten. ":"Die Klinke f\xE4llt mit einem Knacken zur\xFCck. ")+"Die erste Ecke sitzt. Lysa wirft die Leine \xFCber den Hof. Ein Rest vom Muster bleibt f\xFCr die n\xE4chste ausgebesserte Jacke.")],end:"Die H\xE4ndler r\xFCcken ihre Tische unters Tuch. Lysa h\xE4lt den Stoffrest hoch. \u201EDieses Muster findet man auch im dichtesten Gedr\xE4nge.\u201C",xp:40,coins:6},N09:{title:"Der stumme K\xFCster",owner:"Lysa",after:"H12",intro:"\u201EVeyr schickte den Lehrlingen fr\xFCher kleine Tafeln mit dem Schichttakt. An meiner fehlen die letzten Kerben. Vielleicht tragen die Glocken noch die richtigen Zeichen.\u201C",steps:[Ge(Lu,"Veyrs stumme Glocken pr\xFCfen","Die Kl\xF6ppel fehlen. Ein Zeiger am Rand hebt sich zuerst am kurzen Seil, dann am langen. Der R\xFCcklauf bewegt den kleinen Ring in der Mitte.",{sequence:["Kurzes Seil","Langes Seil","Mittlerer Ring"]}),Ge(Nu,"Jost den Antwortschlag zeigen","Die Glocken schweigen. Jost versteht den Ausschlag trotzdem. Womit soll er dem H\xFCter ein Zeichen geben?",{choices:[ct("ring","Den Messingring an die Leitung halten","Jost schl\xE4gt den Ring gegen das Rohr. Einen Schlag mehr, als das Echo kennt."),ct("knock","Mit dem Griff des Hammers klopfen","Jost wartet auf den R\xFCcklauf. Erst dann klopft er mit dem Holzgriff eine zus\xE4tzliche Kerbe.")]})],end:"Durch das Rohr spricht eine heisere M\xE4nnerstimme. \u201EDen Takt hab ich einem Kind beigebracht.\u201C Lysa presst die Hand gegen die Leitung. Veyr h\xF6rt noch zu.",xp:40,coins:5},N10:{title:"Ein Platz am Feuer",owner:"Bram",after:"H12",intro:"\u201EJost will am Ofen sieben Schlafstellen herrichten. Als ich ihn gefragt habe, wie viele Menschen in einer Schicht sind, ist er kreidebleich geworden. Schau mal nach ihm.\u201C",steps:[Ot([-4,6],"Jost eine trockene Stelle zeigen","Am Boden steht das Wasser noch. Oberhalb der Backsteinkante ist das Holz trocken. Jost z\xE4hlt sieben Decken und einen leeren Sack.",{choices:[ct("stool","Aus der leeren Kiste einen Hocker bauen","Du l\xF6st die Seitenbretter und nagelst zwei Querstreben unter den Deckel. Jost schreibt eine Acht an das k\xFCrzere Bein."),ct("table","Den Tisch verk\xFCrzen und einen Sitz freimachen","Das Brett reicht f\xFCr eine Sitzfl\xE4che. Jost findet vier Beine unter der Werkbank und setzt sie darunter.")]}),Ge([1,4],"Die sieben R\xFCckkehrer nach ihren Pl\xE4tzen ordnen","Vorne sa\xDFen die beiden am Bohrer. Dahinter standen drei mit Schaufeln. Ganz hinten warteten zwei am Wagen. H\xE4ng ihre Arbeitszeichen in dieser Reihenfolge auf.",{sequence:["Zwei Bohrer","Drei Schaufeln","Zwei Wagenf\xFChrer"]}),Ge([-3,2],"Den achten Hocker an den Ofen stellen",n=>(n.N02?"Eno h\xE4ngt den Mantel mit dem blauen Flicken \xFCber die Lehne seiner Bank. ":"Eno r\xFCckt seine Bank zur Seite. ")+"Jost dreht den freien Hocker so, dass man von dort die T\xFCr im Blick hat.")],end:"\u201EJetzt stimmt die Zahl.\u201C Bram legt das letzte Scheit nach. F\xFCr Ilva bleibt ein Platz am Feuer frei.",xp:40,coins:5}}});function Rp(){return{version:1,open:{},done:{},choices:{},tracked:"H01",cover:!1,carry:!1,coat:"leinen",pin:!1}}function la(n){return Ep.find(e=>!n.done[e])}function Is(n){return Math.min(5,Math.floor(Ep.indexOf(la(n)??"H17")/3))}function Ps(n,e){let t=n.open[e];if(t)return Cs[e].steps.filter(i=>!i.when||i.when(n.choices))[t.step]}function zu(n,e){let t=Cs[e];return!t||!n?"locked":n.done[e]?"done":n.open[e]?Ps(n,e)?"active":"ready":e===la(n)||e.startsWith("N")&&n.done[t.after]?"available":"locked"}function bg(n,e){let t=zu(n,e);if(t==="locked"||t==="done")return;let i=Cs[e],r=Ps(n,e),s=r?.kill?{wolf:[0,-15],boss:[0,-39],dungeon:null}[r.kill]:r?.at??i.owner,a=yg(s),o=r?Uu(r.label,n.choices)+(r.kill?" \xB7 "+n.open[e].count+"/"+r.count:""):(t==="ready"?"Zur\xFCck zu ":"Sprich mit ")+i.owner;return{id:e,q:i,state:t,step:r,at:s,pos:a,label:o}}function Cp(n){return n?[...new Set([n.tracked,la(n),...Ap])].map(e=>bg(n,e)).filter(Boolean):[]}function Ip(n,e){return zu(n,e)!=="available"?!1:(n.open[e]={step:0,count:0},n.tracked=e,!0)}function Bu(n,e,t,i){if(!t||t!==Ps(n,e))return!1;if(t.choices){if(!t.choices.some(s=>s.value===i))return!1;n.choices[e]=i}let r=n.open[e];return t.kill&&++r.count<t.count||(r.count=0,r.step++,e==="H02"&&(n.carry=r.step<3)),!0}function ku(n,e){if(!n)return!1;let t=!1;for(let i of Object.keys(n.open)){let r=Ps(n,i);r?.kill===e&&(t=Bu(n,i,r)||t)}return t}function Pp(n,e){return zu(n,e)!=="ready"?!1:(n.done[e]=!0,delete n.open[e],n.tracked=la(n)||Object.keys(n.open)[0]||"",!0)}function Lp(n){return!n.carry||!n.open.H02?!1:(n.carry=!1,n.open.H02.step=0,delete n.choices.H02,n.tracked="H02",!0)}function Np(n){return{coverOpen:n.cover,drained:!!(n.open.H01?.step||n.done.H01),carried:n.carry,delivered:n.done.H02||n.open.H02?.step===3,doorOpen:n.choices.H02==="door"&&(n.done.H02||n.open.H02?.step>=2),wheel:n.open.H03?.step===3,lowWater:!!(n.done.H09||n.open.H09?.step>=2),permanent:n.done.H17&&n.choices.H17==="flood"}}var Cs,Ap,Ep,Ro,vg,yg,Uu,Sg,Dp,Ou,Hu=ai(()=>{Tp();Cs={H01:{title:"Etwas im Gitter",owner:"Lysa",xp:20,coins:0,intro:"Sieh dich an. Dein Hemd tropft noch. Hilfst du mir, den Ablauf am S\xFCdtor freizubekommen? Sonst geht mir der ganze Stoff drauf.",steps:[{at:[-1,13.8],label:"Den Ablauf am S\xFCdtor \xF6ffnen",text:"Das Gitter klappert. Ein abgerissener Deckel steckt zwischen Kiste und Pfosten. Wie l\xF6st du ihn?",choices:[{value:"crate",label:"Kiste zur Seite stemmen",text:"Das Wasser rei\xDFt den Deckel los. Etwas klopft von innen."},{value:"rope",label:"Zugseil \xFCber den Pfosten legen",text:"Das Seil strafft sich. Ein St\xFCck Holz schl\xE4gt gegen das Gitter."}]},{at:[-2,13.8],label:"Holz aus dem Gitter ziehen",text:"Aus dem Rohr kommen zwei Schl\xE4ge. An einem St\xFCck Holz h\xE4ngt eine Messingmarke mit einer Acht. Blauer Faden h\xE4lt sie fest."}],end:"Lass den Faden dran. Meine Schwester Ilva bindet so, wenn sie den Knoten im Dunkeln wiederfinden muss. Nimm die Decke, bis du etwas Trockenes hast."},H02:{title:"Ein trockener Platz",owner:"Lysa",xp:35,coins:0,intro:"Bring mir den letzten Ballen vom Wagen durch den Speicher. Nimm die Lastentreppe oder versuch es mit der Seitent\xFCr. Das gute Ende vom Stoff reicht noch f\xFCr eine Jacke.",steps:[{at:[3,13.4],label:"Stoffballen beim Wagen aufnehmen",text:"Der Ballen ist schwer. W\xE4hle einen Weg. Mit X kannst du die Last absetzen und sp\xE4ter wieder aufnehmen.",choices:[{label:"\xDCber die Lastentreppe",value:"stairs",text:"Halte dich rechts und folge den Stufen nach oben."},{label:"Mit dem Hebel durch die Seitent\xFCr",value:"door",text:"Das flache Ende passt unter die Klinke."}]},{when:n=>n.H02==="stairs",at:[5.8,7.8],label:"Den Ballen \xFCber die Treppe tragen",text:"\xDCber dir quietscht die Winde. Vom Absatz aus siehst du die D\xE4cher bis zum Turm."},{when:n=>n.H02==="door",at:[4.8,4],label:"Seitent\xFCr aufhebeln",text:"Der Splint im Holz ist gebrochen. Im Spalt stecken blasse Fasern."},{at:[6.5,2],label:"Ballen am Hakenbrett ablegen",text:"Sieben feuchte Hemden, acht Haken. Der freie Haken hat die gleiche Kerbe wie deine Marke."}],end:"Der achte Haken geh\xF6rt Ilva. Sie ist nicht zur\xFCckgekommen. Hier, gib mir die Decke. Den Riss am R\xFCcken habe ich dir mit ihrem Garn gestopft."},H03:{title:"Ein Schlag zu viel",owner:"Bram",xp:45,coins:6,intro:"Einen Probehub. Mehr h\xE4lt die Welle nicht aus. Erst den Riemen pr\xFCfen, dann die Bremse l\xF6sen. Ganz zuletzt lassen wir einen Schwall Wasser ein. Hast du das?",steps:[{at:[-3.2,-2.5],label:"Riemen am Rad pr\xFCfen",text:"Das Leder liegt an. Der Sperrkeil ist frisch gesplittert."},{at:[-3.2,0],label:"Sperre am Bremshebel pr\xFCfen",text:"Drei Handgriffe, genau in Brams Reihenfolge.",sequence:["Riemen spannen","Bremse l\xF6sen","Einlass \xF6ffnen"]},{at:[-3.5,-4.7],label:"Wasser zum Probehub einlassen",text:"Das Rad setzt sich in Bewegung. Der Hammer f\xE4llt einmal. Aus dem Berg kommt ein zweiter Schlag. Im Ablauf schwimmt blaues Garn."}],end:"Den zweiten Schlag hast du auch geh\xF6rt? Hier sind sechs Silber und der Schl\xFCssel zum Werkhof. Such das Lohnbuch. Ich will wissen, wer gestern am Rad war."},...wp},Ap=Object.keys(Cs).sort(),Ep=Ap.filter(n=>n.startsWith("H")),Ro=["Nach dem Sturm","Sieben L\xF6hne","Der trockene Fall","Der Preis der Wache","Vor der Flut","Die letzte Schicht"],vg={Bram:[-4.85,3.8],Lysa:[4.85,3.8],Elric:[-2.8,-1],Falk:[-6,-15],Mara:[5,11],Nero:[-5.1,13.8]},yg=n=>typeof n=="string"?vg[n]:n,Uu=(n,e)=>typeof n=="function"?n(e):n;Sg=["H03","H05","H06","H08","H09","H11","H12","H15","H16"],Dp=n=>1+Sg.filter(e=>n.done[e]).length,Ou=n=>n?n.done.H16?10:[2,4,6,8,9,9][Is(n)]:1/0});function Fp(n,e){let t=n.story;if(!t)return null;let i=[],r,s,a,o=[],l=f=>e.distance(f),h=f=>f?.pos&&!e.away()&&l(f.pos)<(typeof f.at=="string"?3.25:2.05),c=(f,y)=>Uu(f,Object.fromEntries(Object.entries(t.choices).filter(([A])=>A===y||A[0]!=="N"||t.done[A])));function d(){i=Cp(t),r=i[0],e.setWorkshop({...Np(t),permanent:t.done.H17&&t.choices.H17==="flood"}),t.cover||(r={id:"start",pos:[0,15],q:{title:"Nach dem Sturm"},label:"Die Plane anheben"}),t.carry&&(r=i.find(f=>f.id==="H02")),a=r?.pos,e.hud(r,Ro[Is(t)])}let u=()=>{if(!e.away())return h(r)&&!r.step?.kill?r:i.find(f=>f.step&&!f.step.kill&&h(f))||i.find(f=>f.state==="ready"&&h(f))},p=(f,y,A)=>f(y,()=>{e.away()||A()}),g=f=>'<div class="chapterId">'+(f.id[0]==="H"?"Hauptgeschichte":"Nebengeschichte")+"  \xB7  "+f.id+"</div>";function M(f,y){if(!h(f)||!Bu(t,f.id,f.step,y))return;f.id==="H06"&&y&&(n.spec=n.chosen??{club:0,bow:2,staff:4}[y],e.message("Deine Waffe ist bereit. Mit Tab ein Ziel w\xE4hlen, mit 1 angreifen.")),f.id==="H01"&&t.open.H01.step===2&&mn(n,"marke"),f.id==="H02"&&e.act(t.carry?y?"lift":"carry":"drop"),f.id==="H03"&&t.open.H03.step===3&&e.act("work"),f.step.kind==="herb"&&mn(n,"kraut"),e.complete(0,0);let A=f.step.choices?.find(I=>I.value===y)?.text;A?e.report(f.q.title,c(A,f.id)):e.message(f.label+" \u2713")}function x(f){if(!h(f)||!Pp(t,f.id))return;let y=t.choices,A=f.id,I={H01:"decke",H02:"jacke",H03:"schlussel",H05:"riemen",H09:"wams",H15:"panzer",H17:"spange",N05:"potion"}[A];if(I&&mn(n,I),A==="H02"&&mn(n,"decke",-1),A==="H05"){let L=["Bram","Falk","Mara"].indexOf(y.H05);L>=0&&(n.journal[14+L]="closed")}A==="H08"&&!n.route&&(n.route=y.H08,n.route==="guild"&&(n.coins+=35)),A==="H17"&&(mn(n,"marke",-1),t.pin=!0),A==="N01"&&mn(n,"potion"),A==="H06"&&(n.potions+=2),A==="H12"&&e.message("Deine Spezialisierung ist frei \xB7 H"),e.complete(f.q.xp||0,f.q.coins||0,Dp(t)),e.report(A==="H17"?"Der Morgen danach":f.q.title,c(f.q.end,A),I&&Rt[I].look!=null?I:null,[I&&Rt[I].name,(f.q.xp||0)+" EP",(f.q.coins||0)+" Silber",A==="H12"&&"Spezialisierungen \xB7 H",A==="H06"&&"2 Heiltr\xE4nke"].filter(Boolean).join("  \xB7  "))}function m(f,y,A){let I=f.step;if(y(g(f)+"<h3>"+f.label+"</h3><p>"+c(I.text,f.id)+"</p>"),I.choices)for(let L of I.choices.filter(P=>f.id!=="H06"||n.chosen==null||P.value===["club","bow","staff"][Math.floor(n.chosen/2)]))p(A,L.label,()=>M(f,L.value));else if(I.sequence){let L=document.createElement("p");L.className="storyHint",L.textContent="Finde die richtige Reihenfolge.";let P=document.getElementById("panel");P.append(L);let E=[...I.sequence];for(let O=E.length-1;O>0;O--){let H=Math.floor(Math.random()*(O+1));[E[O],E[H]]=[E[H],E[O]]}E[0]===I.sequence[0]&&E.reverse();let F=[];o=[];for(let O of E)p(A,O,()=>{if(!(!h(f)||Ps(t,f.id)!==I)){if(O!==I.sequence[o.length]){L.textContent=f.id==="H03"?"Wasser zischt in der Esse. Erst den Riemen spannen.":"Das war zu fr\xFCh. Versuch es noch einmal.",o=[],F.forEach(H=>H.disabled=!1),e.miss();return}F[E.indexOf(O)].disabled=!0,o.push(O),L.textContent=o.join("  \u203A  "),o.length===E.length&&M(f)}}),F.push(P.lastElementChild)}else p(A,f.label,()=>M(f))}function _(){let f=u();return f?(f.id==="start"?(t.cover=!0,e.act("rise"),e.save(),e.message("Da klopft etwas im Rohr. Such Lysa am Speicher rechts hinter dem Tor.")):typeof f.at=="string"?e.npc(f.at):(s=f,e.panel(20)),!0):!1}function S(f,y){s&&h(s)&&s.step===Ps(t,s.id)&&m(s,f,y)}function v(f){let y=i.find(A=>A.at===f);return y?y.state==="ready"?"?":y.state==="available"?"!":"\u25C6":""}function T(f,y,A){if(f||(y('<div class="chapterId">Die achte Marke \xB7 Kapitel '+(1+Is(t))+"</div><h3>"+Ro[Is(t)]+"</h3>"),t.done.H17&&y("<p>"+c(Cs.H17.end,"H17")+"</p>"),t.carry&&A("Ballen beim Wagen absetzen [X]",w)),f&&e.away())return;let I=f?i.filter(L=>L.at===f):i;for(let L of I){let{id:P,q:E}=L;if(f&&L.state==="active"){m(L,y,A);continue}let F=f?c(L.state==="ready"?E.end:E.intro,P):L.label;y('<section class="questCard chronicle">'+g(L)+"<strong>"+E.title+"</strong><p>"+F+"</p><small>"+(f?"":(L.state==="active"?"In Arbeit":L.state==="ready"?"Zur Abgabe":"Verf\xFCgbar")+" \xB7 "+E.owner+" \xB7 ")+E.xp+" EP \xB7 "+E.coins+" Silber</small></section>"),f?L.state==="available"?p(A,"Annehmen \xB7 "+E.title,()=>{!h(L)||!Ip(t,P)||(t.cover=!0,e.complete(0,0),e.message("Angenommen \xB7 "+E.title))}):L.state==="ready"&&p(A,"Abgeben \xB7 "+E.title,()=>x(L)):(L.state==="available"||L.state==="active"||L.state==="ready")&&A(L.step?.kill==="dungeon"?"Zum Verlies [J]":L.id===r?.id?"Auf Karte zeigen":"Verfolgen und Karte \xF6ffnen",()=>{t.tracked=P,e.save(),e.panel(L.step?.kill==="dungeon"?10:4)})}if(f&&!I.length){let L=i.find(P=>P.q.owner===f&&P.step);L&&y("<p>\u201E"+L.label+". Dann komm wieder zu mir.\u201C</p>")}if(!f&&Object.keys(t.done).length){y("<h3>Erinnerungen</h3>");for(let L of Object.keys(t.done).reverse()){let P=Cs[L];P&&y("<details><summary>\u2713 "+P.title+"</summary><p>"+c(P.end,L)+"</p></details>")}}}function w(){Lp(t)&&(e.act("drop"),e.complete(0,0),e.message("Du hast die Last abgesetzt. Am Wagen kannst du sie wieder aufnehmen."))}return{sync:d,marker:v,action:u,panel:S,journal:T,talk:_,drop:w,get target(){return r},get point(){return a},get task(){return la(t)},prompt(){let f=u();return f?f.id==="start"?f.label:typeof f.at=="string"?"Mit "+f.at+" sprechen":f.label:""}}}var Up=ai(()=>{Hu();Yl()});function Mg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function a1(){let n=Pa("canvas");return n.style.display="block",n}function Xo(...n){let e="THREE."+n.shift();La?La("log",e,...n):console.log(e,...n)}function o1(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=o1(n);let e="THREE."+n.shift();if(La)La("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=o1(n);let e="THREE."+n.shift();if(La)La("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wr(...n){let e=n.join(" ");e in zp||(zp[e]=!0,Xe(...n))}function l1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function Ag(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Eg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ho(n,e,t){return(1-t)*n+t*e}function Rg(n,e,t,i){return Ho(n,e,1-Math.exp(-t*i))}function Cg(n,e=1){return e-Math.abs($d(n,e*2)-e)}function Ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dg(n,e){return n+Math.random()*(e-n)}function Ng(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(Bp=n);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ug(n){return n*Oo}function zg(n){return n*Da}function Bg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ml(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Og(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+i)/2),c=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*c,l*d,l*u,o*h);break;case"YZY":n.set(l*u,o*c,l*d,o*h);break;case"ZXZ":n.set(l*d,l*u,o*c,o*h);break;case"XZX":n.set(o*c,l*g,l*p,o*h);break;case"YXY":n.set(l*p,o*c,l*g,o*h);break;case"ZYZ":n.set(l*g,l*p,o*c,o*h);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Hg(){let n={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Nt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(r.r=Ra(r.r),r.g=Ra(r.g),r.b=Ra(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===lr?Wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vo]:{primaries:e,whitePoint:i,transfer:Wo,toXYZ:Op,fromXYZ:Hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:Op,fromXYZ:Hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}function kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Wu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function Zu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function id(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ns.fromArray(n,s);let o=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),h=t.dot(Ns),c=i.dot(Ns);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function Jp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Wr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function oc(n,e,t,i,r,s){Sa.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(No.x=s*Sa.x-r*Sa.y,No.y=r*Sa.x+s*Sa.y):No.copy(Sa),n.copy(e),n.x+=No.x,n.y+=No.y,n.applyMatrix4(u1)}function r2(n,e,t,i,r,s,a,o){let l;if(e.side===Hn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ds,o),l===null)return null;_c.copy(o),_c.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(_c);return h<t.near||h>t.far?null:{distance:h,point:_c.clone(),object:n}}function vc(n,e,t,i,r,s,a,o,l,h){n.getVertexAttribute("position",o,uc),n.getVertexAttribute("position",l,dc),n.getVertexAttribute("position",h,fc);let c=r2(n,e,t,i,uc,dc,fc,r0);if(c){let d=new X;ka.getBarycoord(r0,uc,dc,fc,d),r&&(n.getVertexAttribute("uv",o,pc),n.getVertexAttribute("uv",l,mc),n.getVertexAttribute("uv",h,gc),c.uv=new qe().addScaledVector(pc,d.x).addScaledVector(mc,d.y).addScaledVector(gc,d.z)),s&&(n.getVertexAttribute("uv1",o,pc),n.getVertexAttribute("uv1",l,mc),n.getVertexAttribute("uv1",h,gc),c.uv1=new qe().addScaledVector(pc,d.x).addScaledVector(mc,d.y).addScaledVector(gc,d.z)),a&&(n.getVertexAttribute("normal",o,t0),n.getVertexAttribute("normal",l,n0),n.getVertexAttribute("normal",h,i0),c.normal=new X().addScaledVector(t0,d.x).addScaledVector(n0,d.y).addScaledVector(i0,d.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new X,materialIndex:0};ka.getNormal(uc,dc,fc,u.normal),c.face=u,c.barycoord=d}return c}function p0(n,e,t,i,r,s,a){let o=bd.distanceSqToPoint(n);if(o<t){let l=new X;bd.closestPointToPoint(n,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function ef(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,c,d){let u=(a-s)/h-(o-s)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+d)+(l-o)/d;u*=c,p*=c,r(a,o,u,p)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(x0(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(x0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let r in i)e[r]=i[r]}return e}function x0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function l2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}function wa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function f1(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function u2(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function d2(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=f1(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=u2(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function _0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function v0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function y0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function A0(n,e){return n.distance-e.distance}function Td(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Td(s[a],e,t,!0)}}function sf(n,e,t,i){let r=b2(i);switch(t){case Wd:return n*e;case uh:return n*e/r.components*r.byteLength;case dh:return n*e/r.components*r.byteLength;case ps:return n*e*2/r.components*r.byteLength;case fh:return n*e*2/r.components*r.byteLength;case Xd:return n*e*3/r.components*r.byteLength;case Ui:return n*e*4/r.components*r.byteLength;case ph:return n*e*4/r.components*r.byteLength;case gl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _l:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:case _h:return Math.max(n,16)*Math.max(e,8)/4;case mh:case xh:return Math.max(n,8)*Math.max(e,8)/2;case vh:case yh:case Sh:case Mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bh:case yl:case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kh:case Oh:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bl:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b2(n){switch(n){case ci:case Od:return{byteLength:1,components:1};case to:case Hd:case or:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case ar:case lh:case $n:return{byteLength:4,components:1};case Gd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var E0,Ed,R0,Gs,C0,Qa,ds,Hn,tn,Vs,eo,dl,Rd,Cd,I0,Ws,P0,L0,D0,N0,F0,U0,z0,B0,Id,Pd,k0,O0,H0,G0,V0,W0,X0,q0,K0,Lc,Dc,Nc,Ca,Fc,Uc,zc,Bc,ah,Y0,Z0,Cr,Ld,Dd,Nd,Fd,Ud,zd,Bd,gd,J0,kd,Gr,fs,fl,pl,Or,Mr,kc,jt,oh,ml,kn,$0,Vr,ci,Od,Hd,to,lh,ar,$n,or,ch,hh,Xs,Gd,Vd,Wd,Xd,Ui,Tr,Ir,uh,dh,ps,fh,ph,gl,xl,_l,vl,mh,gh,xh,_h,vh,yh,bh,Sh,Mh,yl,wh,Th,Ah,Eh,Rh,Ch,Ih,Ph,Lh,Dh,Nh,Fh,Uh,zh,Bh,kh,Oh,Hh,Gh,Vh,bl,Wh,Go,Oc,Cc,xd,_d,vd,yd,j0,Sl,Q0,lr,Bn,Vo,Wo,Nt,Ic,e1,t1,n1,i1,qd,r1,s1,Kd,Yd,Zd,Jd,Li,Ia,wg,zp,La,c1,Ar,Kn,Bp,Oo,Da,cr,qe,Di,X,Gu,kp,et,Vu,Op,Hp,bt,ca,Hc,Gg,Na,Vg,Xu,Jn,Ct,Gc,ni,qo,Vc,ot,ha,Qi,Wg,Xg,es,$l,xi,Gp,Vp,Ni,Fa,qg,Wp,ua,Nr,jl,Co,Kg,Yg,Xp,qp,Kp,Yp,Zg,da,qu,Ku,Yu,Rn,ti,Jg,Ua,h1,er,Ls,Ze,Yn,za,Ba,tr,Fr,Ju,Ur,fa,pa,Zp,$u,ju,Qu,ed,td,nd,ka,vi,zr,nr,Ql,ma,ga,xa,ts,ns,Ds,Io,ec,tc,Ns,$g,Sn,nc,jg,oi,rs,Oa,nt,Qg,Po,rd,yi,e2,Pi,sd,_a,_i,Lo,br,ic,rc,Ht,Ko,ei,Ha,ad,t2,n2,ir,i2,rr,ss,va,Do,ya,ba,Sa,No,u1,sc,Fo,ac,$p,od,jp,zs,Br,ld,lc,cc,Bs,gn,Qp,Fs,hc,e0,uc,dc,fc,t0,n0,i0,pc,mc,gc,cd,xc,r0,_c,Qt,Uo,s0,a0,o0,zo,yc,hd,l0,ud,Yo,Ga,as,c0,s2,Zo,Va,Ma,h0,bc,u0,a2,Bo,ko,Wa,Us,o2,Sc,os,d0,Wc,Xa,f0,bd,Mc,wc,Jo,$o,jo,Hr,Qo,el,Fi,ks,ls,tl,qa,Ka,Xc,m0,g0,dd,fd,pd,nl,il,rl,sr,sl,Ya,Er,d1,c2,h2,li,qc,On,al,Kc,Yc,cs,Zc,Jc,$c,jc,bi,hs,Qc,eh,th,ol,us,nh,Pc,ih,qh,Za,Ta,rh,ll,Ja,Os,md,b0,S0,cl,Ac,Ec,Sr,hl,is,M0,w0,Zn,Sd,Rr,Hs,Md,$a,Aa,Ea,ja,sh,nf,f2,rf,p2,m2,g2,x2,_2,v2,y2,Rc,wd,$t,Ry,T0,ul,Ad,af=ai(()=>{E0=0,Ed=1,R0=2,Gs=1,C0=2,Qa=3,ds=0,Hn=1,tn=2,Vs=0,eo=1,dl=2,Rd=3,Cd=4,I0=5,Ws=100,P0=101,L0=102,D0=103,N0=104,F0=200,U0=201,z0=202,B0=203,Id=204,Pd=205,k0=206,O0=207,H0=208,G0=209,V0=210,W0=211,X0=212,q0=213,K0=214,Lc=0,Dc=1,Nc=2,Ca=3,Fc=4,Uc=5,zc=6,Bc=7,ah=0,Y0=1,Z0=2,Cr=0,Ld=1,Dd=2,Nd=3,Fd=4,Ud=5,zd=6,Bd=7,gd="attached",J0="detached",kd=300,Gr=301,fs=302,fl=303,pl=304,Or=1e3,Mr=1001,kc=1002,jt=1003,oh=1004,ml=1005,kn=1006,$0=1007,Vr=1008,ci=1009,Od=1010,Hd=1011,to=1012,lh=1013,ar=1014,$n=1015,or=1016,ch=1017,hh=1018,Xs=1020,Gd=35902,Vd=35899,Wd=1021,Xd=1022,Ui=1023,Tr=1026,Ir=1027,uh=1028,dh=1029,ps=1030,fh=1031,ph=1033,gl=33776,xl=33777,_l=33778,vl=33779,mh=35840,gh=35841,xh=35842,_h=35843,vh=36196,yh=37492,bh=37496,Sh=37488,Mh=37489,yl=37490,wh=37491,Th=37808,Ah=37809,Eh=37810,Rh=37811,Ch=37812,Ih=37813,Ph=37814,Lh=37815,Dh=37816,Nh=37817,Fh=37818,Uh=37819,zh=37820,Bh=37821,kh=36492,Oh=36494,Hh=36495,Gh=36283,Vh=36284,bl=36285,Wh=36286,Go=2300,Oc=2301,Cc=2302,xd=2303,_d=2400,vd=2401,yd=2402,j0=3200,Sl=0,Q0=1,lr="",Bn="srgb",Vo="srgb-linear",Wo="linear",Nt="srgb",Ic=7680,e1=519,t1=512,n1=513,i1=514,qd=515,r1=516,s1=517,Kd=518,Yd=519,Zd=35044,Jd="300 es",Li=2e3,Ia=2001;wg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wg.Float16Array=Float16Array);zp={},La=null;c1={[Lc]:Lc,[Nc]:zc,[Fc]:Fc,[Ca]:Uc,[Dc]:Dc,[zc]:Nc,[Bc]:Bc,[Uc]:Ca},Ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,Oo=Math.PI/180,Da=180/Math.PI;cr={DEG2RAD:Oo,RAD2DEG:Da,generateUUID:Wr,clamp:dt,euclideanModulo:$d,mapLinear:Ag,inverseLerp:Eg,lerp:Ho,damp:Rg,pingpong:Cg,smoothstep:Ig,smootherstep:Pg,randInt:Lg,randFloat:Dg,randFloatSpread:Ng,seededRandom:Fg,degToRad:Ug,radToDeg:zg,isPowerOfTwo:Bg,ceilPowerOfTwo:kg,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:Og,normalize:Qd,denormalize:jd},qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Di=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],c=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],M=s[a+3];if(d!==M||l!==u||h!==p||c!==g){let x=l*u+h*p+c*g+d*M;x<0&&(u=-u,p=-p,g=-g,M=-M,x=-x);let m=1-o;if(x<.9995){let _=Math.acos(x),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+u*o,h=h*m+p*o,c=c*m+g*o,d=d*m+M*o}else{l=l*m+u*o,h=h*m+p*o,c=c*m+g*o,d=d*m+M*o;let _=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=_,h*=_,c*=_,d*=_}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],h=i[r+2],c=i[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+c*d+l*p-h*u,e[t+1]=l*g+c*u+h*d-o*p,e[t+2]=h*g+c*p+o*u-l*d,e[t+3]=c*g-o*d-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*c*d+h*p*g,this._y=h*p*d-u*c*g,this._z=h*c*g+u*p*d,this._w=h*c*d-u*p*g;break;case"YXZ":this._x=u*c*d+h*p*g,this._y=h*p*d-u*c*g,this._z=h*c*g-u*p*d,this._w=h*c*d+u*p*g;break;case"ZXY":this._x=u*c*d-h*p*g,this._y=h*p*d+u*c*g,this._z=h*c*g+u*p*d,this._w=h*c*d-u*p*g;break;case"ZYX":this._x=u*c*d-h*p*g,this._y=h*p*d+u*c*g,this._z=h*c*g-u*p*d,this._w=h*c*d+u*p*g;break;case"YZX":this._x=u*c*d+h*p*g,this._y=h*p*d+u*c*g,this._z=h*c*g-u*p*d,this._w=h*c*d-u*p*g;break;case"XZY":this._x=u*c*d-h*p*g,this._y=h*p*d-u*c*g,this._z=h*c*g+u*p*d,this._w=h*c*d+u*p*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+r*h-s*l,this._y=r*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-r*o,this._w=a*c-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),c=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*h+a*d-o*c,this.y=i+l*c+o*h-s*d,this.z=r+l*d+s*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gu=new X,kp=new Di,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],p=i[5],g=i[8],M=r[0],x=r[3],m=r[6],_=r[1],S=r[4],v=r[7],T=r[2],w=r[5],f=r[8];return s[0]=a*M+o*_+l*T,s[3]=a*x+o*S+l*w,s[6]=a*m+o*v+l*f,s[1]=h*M+c*_+d*T,s[4]=h*x+c*S+d*w,s[7]=h*m+c*v+d*f,s[2]=u*M+p*_+g*T,s[5]=u*x+p*S+g*w,s[8]=u*m+p*v+g*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*s*c+i*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,u=o*l-c*s,p=h*s-a*l,g=t*d+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=d*M,e[1]=(r*h-c*i)*M,e[2]=(o*i-r*a)*M,e[3]=u*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=p*M,e[7]=(i*l-h*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new et,Op=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt=Hg();Hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ca===void 0&&(ca=Pa("canvas")),ca.width=e.width,ca.height=e.height;let r=ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=kr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kr(t[i]/255)*255):t[i]=kr(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gg=0,Na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Wu(r[a].image)):s.push(Wu(r[a]))}else s=Wu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Vg=0,Xu=new X,Jn=class n extends Ar{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mr,r=Mr,s=kn,a=Vr,o=Ui,l=ci,h=n.DEFAULT_ANISOTROPY,c=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Wr(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=kd;Jn.DEFAULT_ANISOTROPY=1;Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],p=l[5],g=l[9],M=l[2],x=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+x)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,v=(p+1)/2,T=(m+1)/2,w=(c+u)/4,f=(d+M)/4,y=(g+x)/4;return S>v&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=f/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=y/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=f/s,r=y/s),this.set(i,r,s,t),this}let _=Math.sqrt((x-g)*(x-g)+(d-M)*(d-M)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(d-M)/_,this.z=(u-c)/_,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends Ar{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Jn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Na(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Gc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qo=class extends Jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vc=class extends Jn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,h,c,d,u,p,g,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,c,d,u,p,g,M,x)}set(e,t,i,r,s,a,o,l,h,c,d,u,p,g,M,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),s=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*c,p=a*d,g=o*c,M=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=p+g*h,t[5]=u-M*h,t[9]=-o*l,t[2]=M-u*h,t[6]=g+p*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,p=l*d,g=h*c,M=h*d;t[0]=u+M*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=p*o-g,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,p=l*d,g=h*c,M=h*d;t[0]=u-M*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*c,t[9]=M-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,p=a*d,g=o*c,M=o*d;t[0]=l*c,t[4]=g*h-p,t[8]=u*h+M,t[1]=l*d,t[5]=M*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*h,g=o*l,M=o*h;t[0]=l*c,t[4]=M-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*d+g,t[10]=u-M*d}else if(e.order==="XZY"){let u=a*l,p=a*h,g=o*l,M=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+M,t[5]=a*c,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*c,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wg,e,Xg)}lookAt(e,t,i){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),es.crossVectors(i,xi),es.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),es.crossVectors(i,xi)),es.normalize(),$l.crossVectors(xi,es),r[0]=es.x,r[4]=$l.x,r[8]=xi.x,r[1]=es.y,r[5]=$l.y,r[9]=xi.y,r[2]=es.z,r[6]=$l.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],p=i[13],g=i[2],M=i[6],x=i[10],m=i[14],_=i[3],S=i[7],v=i[11],T=i[15],w=r[0],f=r[4],y=r[8],A=r[12],I=r[1],L=r[5],P=r[9],E=r[13],F=r[2],O=r[6],H=r[10],q=r[14],ie=r[3],D=r[7],k=r[11],Q=r[15];return s[0]=a*w+o*I+l*F+h*ie,s[4]=a*f+o*L+l*O+h*D,s[8]=a*y+o*P+l*H+h*k,s[12]=a*A+o*E+l*q+h*Q,s[1]=c*w+d*I+u*F+p*ie,s[5]=c*f+d*L+u*O+p*D,s[9]=c*y+d*P+u*H+p*k,s[13]=c*A+d*E+u*q+p*Q,s[2]=g*w+M*I+x*F+m*ie,s[6]=g*f+M*L+x*O+m*D,s[10]=g*y+M*P+x*H+m*k,s[14]=g*A+M*E+x*q+m*Q,s[3]=_*w+S*I+v*F+T*ie,s[7]=_*f+S*L+v*O+T*D,s[11]=_*y+S*P+v*H+T*k,s[15]=_*A+S*E+v*q+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],p=e[14],g=e[3],M=e[7],x=e[11],m=e[15],_=l*p-h*u,S=o*p-h*d,v=o*u-l*d,T=a*p-h*c,w=a*u-l*c,f=a*d-o*c;return t*(M*_-x*S+m*v)-i*(g*_-x*T+m*w)+r*(g*S-M*T+m*f)-s*(g*v-M*w+x*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-i*(s*c-o*l)+r*(s*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],p=e[11],g=e[12],M=e[13],x=e[14],m=e[15],_=t*o-i*a,S=t*l-r*a,v=t*h-s*a,T=i*l-r*o,w=i*h-s*o,f=r*h-s*l,y=c*M-d*g,A=c*x-u*g,I=c*m-p*g,L=d*x-u*M,P=d*m-p*M,E=u*m-p*x,F=_*E-S*P+v*L+T*I-w*A+f*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(o*E-l*P+h*L)*O,e[1]=(r*P-i*E-s*L)*O,e[2]=(M*f-x*w+m*T)*O,e[3]=(u*w-d*f-p*T)*O,e[4]=(l*I-a*E-h*A)*O,e[5]=(t*E-r*I+s*A)*O,e[6]=(x*v-g*f-m*S)*O,e[7]=(c*f-u*v+p*S)*O,e[8]=(a*P-o*I+h*y)*O,e[9]=(i*I-t*P-s*y)*O,e[10]=(g*w-M*v+m*_)*O,e[11]=(d*v-c*w-p*_)*O,e[12]=(o*A-a*L-l*y)*O,e[13]=(t*L-i*A+r*y)*O,e[14]=(M*S-g*T-x*_)*O,e[15]=(c*T-d*S+u*_)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,c*o+i,c*l-r*a,0,h*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,c=a+a,d=o+o,u=s*h,p=s*c,g=s*d,M=a*c,x=a*d,m=o*d,_=l*h,S=l*c,v=l*d,T=i.x,w=i.y,f=i.z;return r[0]=(1-(M+m))*T,r[1]=(p+v)*T,r[2]=(g-S)*T,r[3]=0,r[4]=(p-v)*w,r[5]=(1-(u+m))*w,r[6]=(x+_)*w,r[7]=0,r[8]=(g+S)*f,r[9]=(x-_)*f,r[10]=(1-(u+M))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ha.set(r[0],r[1],r[2]).length(),o=ha.set(r[4],r[5],r[6]).length(),l=ha.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Qi.copy(this);let h=1/a,c=1/o,d=1/l;return Qi.elements[0]*=h,Qi.elements[1]*=h,Qi.elements[2]*=h,Qi.elements[4]*=c,Qi.elements[5]*=c,Qi.elements[6]*=c,Qi.elements[8]*=d,Qi.elements[9]*=d,Qi.elements[10]*=d,t.setFromRotationMatrix(Qi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Li,l=!1){let h=this.elements,c=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===Li)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Ia)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Li,l=!1){let h=this.elements,c=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===Li)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===Ia)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ha=new X,Qi=new ot,Wg=new X(0,0,0),Xg=new X(1,1,1),es=new X,$l=new X,xi=new X,Gp=new ot,Vp=new Di,Ni=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],c=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,Wp=new X,ua=new Di,Nr=new ot,jl=new X,Co=new X,Kg=new X,Yg=new Di,Xp=new X(1,0,0),qp=new X(0,1,0),Kp=new X(0,0,1),Yp={type:"added"},Zg={type:"removed"},da={type:"childadded",child:null},qu={type:"childremoved",child:null},Ku=!0,Yu=!0,Rn=class n extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new Ni,i=new Di,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new et}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Ku,this.matrixWorldAutoUpdate=Yu,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Kp,e)}translateOnAxis(e,t){return Wp.copy(e).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jl.copy(e):jl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nr.lookAt(Co,jl,this.up):Nr.lookAt(jl,Co,this.up),this.quaternion.setFromRotationMatrix(Nr),r&&(Nr.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(Nr),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yp),da.child=e,this.dispatchEvent(da),da.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yp),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ku}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ku=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu=e}};Rn.DEFAULT_UP=new X(0,1,0);ti=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),m=this._getHandJoint(h,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},h1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Ls={h:0,s:0,l:0};Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=$d(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Zu(a,s,e+1/3),this.g=Zu(a,s,e),this.b=Zu(a,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Bn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let i=h1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return bt.workingToColorSpace(Yn.copy(this),e),Math.round(dt(Yn.r*255,0,255))*65536+Math.round(dt(Yn.g*255,0,255))*256+Math.round(dt(Yn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,r=Yn.g,s=Yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=Bn){bt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,r=Yn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(Ls),er.s===0&&(er.h=Ls.h),Ls.s===0&&(Ls.h=er.h);let i=Ho(er.h,Ls.h,t),r=Ho(er.s,Ls.s,t),s=Ho(er.l,Ls.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ze;Ze.NAMES=h1;za=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ba=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=new X,Fr=new X,Ju=new X,Ur=new X,fa=new X,pa=new X,Zp=new X,$u=new X,ju=new X,Qu=new X,ed=new Ct,td=new Ct,nd=new Ct,ka=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tr.subVectors(e,t),r.cross(tr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){tr.subVectors(r,t),Fr.subVectors(i,t),Ju.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(Fr),l=tr.dot(Ju),h=Fr.dot(Fr),c=Fr.dot(Ju),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*l-o*c)*u,g=(a*c-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ur)===null?!1:Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ur.x),l.addScaledVector(a,Ur.y),l.addScaledVector(o,Ur.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ed.setScalar(0),td.setScalar(0),nd.setScalar(0),ed.fromBufferAttribute(e,t),td.fromBufferAttribute(e,i),nd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ed,s.x),a.addScaledVector(td,s.y),a.addScaledVector(nd,s.z),a}static isFrontFacing(e,t,i,r){return tr.subVectors(i,t),Fr.subVectors(e,t),tr.cross(Fr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),tr.cross(Fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;fa.subVectors(r,i),pa.subVectors(s,i),$u.subVectors(e,i);let l=fa.dot($u),h=pa.dot($u);if(l<=0&&h<=0)return t.copy(i);ju.subVectors(e,r);let c=fa.dot(ju),d=pa.dot(ju);if(c>=0&&d<=c)return t.copy(r);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(fa,a);Qu.subVectors(e,s);let p=fa.dot(Qu),g=pa.dot(Qu);if(g>=0&&p<=g)return t.copy(s);let M=p*h-l*g;if(M<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(pa,o);let x=c*g-p*d;if(x<=0&&d-c>=0&&p-g>=0)return Zp.subVectors(s,r),o=(d-c)/(d-c+(p-g)),t.copy(r).addScaledVector(Zp,o);let m=1/(x+M+u);return a=M*m,o=u*m,t.copy(i).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nr):nr.fromBufferAttribute(s,a),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ql.copy(i.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Io),ec.subVectors(this.max,Io),ma.subVectors(e.a,Io),ga.subVectors(e.b,Io),xa.subVectors(e.c,Io),!id($g,ma,ga,xa,ec)))return!1;ts.subVectors(ga,ma),ns.subVectors(xa,ga),Ds.subVectors(ma,xa);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ds.z,Ds.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ds.z,0,-Ds.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ds.y,Ds.x,0];return id(t,ma,ga,xa,ec)?(tc.crossVectors(ts,ns),t=[tc.x,tc.y,tc.z],id(t,ma,ga,xa,ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zr=[new X,new X,new X,new X,new X,new X,new X,new X],nr=new X,Ql=new vi,ma=new X,ga=new X,xa=new X,ts=new X,ns=new X,Ds=new X,Io=new X,ec=new X,tc=new X,Ns=new X,$g=[1,0,0,0,1,0,0,0,1];Sn=new X,nc=new qe,jg=0,oi=class extends Ar{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}},rs=class extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Oa=class extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},nt=class extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qg=new vi,Po=new X,rd=new X,yi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(rd)),this.expandByPoint(Po.copy(e.center).sub(rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e2=0,Pi=new ot,sd=new Rn,_a=new X,_i=new vi,Lo=new vi,br=new X,ic=new X,rc=new X,Ht=class n extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mg(e)?Oa:rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return sd.lookAt(e),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,_i.min),rc.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Lo.setFromBufferAttribute(o),this.morphTargetsRelative?(ic.addVectors(_i.min,Lo.min),rc.addVectors(_i.max,Lo.max),_i.expandByPoint(ic),_i.expandByPoint(rc)):(_i.expandByPoint(Lo.min),_i.expandByPoint(Lo.max))}_i.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)br.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(br));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)br.fromBufferAttribute(o,h),l&&(_a.fromBufferAttribute(e,h),br.add(_a)),r=Math.max(r,i.distanceToSquared(br))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new X,l[A]=new X;let c=new X,d=new X,u=new X,p=new qe,g=new qe,M=new qe,x=new X,m=new X;function _(A,I,L){h[A]=h[I]=h[L]=1,c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,L),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,I),M.fromBufferAttribute(s,L),d.sub(c),u.sub(c),g.sub(p),M.sub(p);let P=1/(g.x*M.y-M.x*g.y);isFinite(P)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(P),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(P),o[A].add(x),o[I].add(x),o[L].add(x),l[A].add(m),l[I].add(m),l[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,I=S.length;A<I;++A){let L=S[A],P=L.start,E=L.count;for(let F=P,O=Math.min(e.count,P+E);F<O;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new X,T=new X,w=new X,f=new X;function y(A){w.fromBufferAttribute(r,A),f.copy(w);let I=o[A];v.copy(I),v.sub(w.multiplyScalar(w.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(f.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(f,v).normalize()),T.crossVectors(f,I);let P=T.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,I=i.count;A<I;++A)h[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new X,s=new X,a=new X,o=new X,l=new X,h=new X,c=new X,d=new X;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),M=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),h.fromBufferAttribute(i,x),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)br.fromBufferAttribute(e,t),br.normalize(),e.setXYZ(t,br.x,br.y,br.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),p=0,g=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*c;for(let m=0;m<c;m++)u[g++]=h[p++]}return new oi(u,c,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let c=r[h];this.setAttribute(h,c.clone(t))}let s=e.morphAttributes;for(let h in s){let c=[],d=s[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ei=new X,Ha=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Xh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new oi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.data.array)}},ad=new X,t2=new X,n2=new et,ir=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ad.subVectors(i,t).cross(t2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ad),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n2.getNormalMatrix(e),r=this.coplanarPoint(ad).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},i2=0,rr=class extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=eo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Pd,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ir().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Do=new X,ya=new X,ba=new X,Sa=new qe,No=new qe,u1=new ot,sc=new X,Fo=new X,ac=new X,$p=new qe,od=new qe,jp=new qe,zs=class extends Rn{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",va===void 0){va=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ko(t,5);va.setIndex([0,1,2,0,2,3]),va.setAttribute("position",new Ha(i,3,0,!1)),va.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=va,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),u1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-ba.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;oc(sc.set(-.5,-.5,0),ba,a,ya,r,s),oc(Fo.set(.5,-.5,0),ba,a,ya,r,s),oc(ac.set(.5,.5,0),ba,a,ya,r,s),$p.set(0,0),od.set(1,0),jp.set(1,1);let o=e.ray.intersectTriangle(sc,Fo,ac,!1,Do);if(o===null&&(oc(Fo.set(-.5,.5,0),ba,a,ya,r,s),od.set(0,1),o=e.ray.intersectTriangle(sc,ac,Fo,!1,Do),o===null))return;let l=e.ray.origin.distanceTo(Do);l<e.near||l>e.far||t.push({distance:l,point:Do.clone(),uv:ka.getInterpolation(Do,sc,Fo,ac,$p,od,jp,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Br=new X,ld=new X,lc=new X,cc=new X,Bs=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ld.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(ld);let s=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=cc.dot(this.direction),l=-cc.dot(lc),h=cc.lengthSq(),c=Math.abs(1-a*a),d,u,p,g;if(c>0)if(d=a*l-o,u=a*o-l,g=s*c,d>=0)if(u>=-g)if(u<=g){let M=1/c;d*=M,u*=M,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+h):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ld).addScaledVector(lc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Br.subVectors(e.center,this.origin);let i=Br.dot(this.direction),r=Br.dot(Br)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),c>=0?(s=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,M=t.y-a.y,x=t.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,v=Math.abs(l),T=Math.abs(h),w=Math.abs(c),f,y,A,I,L,P,E,F,O,H,q,ie;if(v>=T&&v>=w?(A=l,P=d,O=g,ie=m,l>=0?(f=h,y=c,I=u,L=p,E=M,F=x,H=_,q=S):(f=c,y=h,I=p,L=u,E=x,F=M,H=S,q=_)):T>=w?(A=h,P=u,O=M,ie=_,h>=0?(f=c,y=l,I=p,L=d,E=x,F=g,H=S,q=m):(f=l,y=c,I=d,L=p,E=g,F=x,H=m,q=S)):(A=c,P=p,O=x,ie=S,c>=0?(f=l,y=h,I=d,L=u,E=g,F=M,H=m,q=_):(f=h,y=l,I=u,L=d,E=M,F=g,H=_,q=m)),A===0)return null;let D=f/A,k=y/A,Q=1/A,le=I-D*P,Pe=L-k*P,ee=E-D*O,oe=F-k*O,ye=H-D*ie,Fe=q-k*ie,ge=ye*oe-Fe*ee,Le=le*Fe-Pe*ye,wt=ee*Pe-oe*le;if(r){if(ge<0||Le<0||wt<0)return null}else if((ge<0||Le<0||wt<0)&&(ge>0||Le>0||wt>0))return null;let Ue=ge+Le+wt;if(Ue===0)return null;let it=Q*(ge*P+Le*O+wt*ie);return(Ue>0?it<0:it>0)?null:this.at(it/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qp=new ot,Fs=new Bs,hc=new yi,e0=new X,uc=new X,dc=new X,fc=new X,t0=new X,n0=new X,i0=new X,pc=new qe,mc=new qe,gc=new qe,cd=new Ct,xc=new Ct,r0=new X,_c=new X,Qt=class extends Rn{constructor(e=new Ht,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){xc.setScalar(0);for(let h=0,c=a.length;h<c;h++){let d=l[h];d!==0&&(cd.fromBufferAttribute(a[h],t),o?xc.addScaledVector(cd,d):xc.addScaledVector(cd.sub(i),d))}i.add(xc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(hc.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(hc,e0)===null||Fs.origin.distanceToSquared(e0)>(e.far-e.near)**2))&&(Qp.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(Qp),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let x=u[g],m=a[x.materialIndex],_=Math.max(x.start,p.start),S=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let v=_,T=S;v<T;v+=3){let w=o.getX(v),f=o.getX(v+1),y=o.getX(v+2);r=vc(this,m,e,i,h,c,d,w,f,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let x=g,m=M;x<m;x+=3){let _=o.getX(x),S=o.getX(x+1),v=o.getX(x+2);r=vc(this,a,e,i,h,c,d,_,S,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let x=u[g],m=a[x.materialIndex],_=Math.max(x.start,p.start),S=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=_,T=S;v<T;v+=3){let w=v,f=v+1,y=v+2;r=vc(this,m,e,i,h,c,d,w,f,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let x=g,m=M;x<m;x+=3){let _=x,S=x+1,v=x+2;r=vc(this,a,e,i,h,c,d,_,S,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};Uo=new Ct,s0=new Ct,a0=new Ct,o0=new Ct,zo=new Ct,yc=new X,hd=new yi,l0=new ot,ud=new Bs,Yo=class extends Qt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gd,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hd.copy(this.boundingSphere),hd.applyMatrix4(r),e.ray.intersectsSphere(hd)!==!1&&(l0.copy(r).invert(),ud.copy(e.ray).applyMatrix4(l0),!(this.boundingBox!==null&&ud.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ud)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(zo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,zo),i.x=zo.x,i.y=zo.y,i.z=zo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===J0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;s0.fromBufferAttribute(r.attributes.skinIndex,e),a0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Uo.copy(t),t.set(0,0,0,0)):(Uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Uo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=a0.getComponent(s);if(a!==0){let o=s0.getComponent(s);o0.copy(Uo).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(o0,a)}}return t.isVector4&&(t.w=Uo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ga=class extends Rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},as=class extends Jn{constructor(e=null,t=1,i=1,r,s,a,o,l,h=jt,c=jt,d,u){super(null,a,o,l,h,c,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},c0=new ot,s2=new ot,Zo=class n{constructor(e=[],t=[]){this.uuid=Wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:s2;c0.multiplyMatrices(o,t[s]),c0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new as(t,e,e,Ui,$n);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],a=t[s];a===void 0&&(Xe("Skeleton: No bone found with UUID:",s),a=new Ga),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Va=class extends oi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ma=new ot,h0=new ot,bc=[],u0=new vi,a2=new ot,Bo=new Qt,ko=new yi,Wa=class extends Qt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,a2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ma),u0.copy(e.boundingBox).applyMatrix4(Ma),this.boundingBox.union(u0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ma),ko.copy(e.boundingSphere).applyMatrix4(Ma),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),e.ray.intersectsSphere(ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ma),h0.multiplyMatrices(i,Ma),Bo.matrixWorld=h0,Bo.raycast(e,bc);for(let a=0,o=bc.length;a<o;a++){let l=bc[a];l.instanceId=s,l.object=this,t.push(l)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(r*this.count),r,this.count,uh,$n));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new yi,o2=new qe(.5,.5),Sc=new X,os=class{constructor(e=new ir,t=new ir,i=new ir,r=new ir,s=new ir,a=new ir){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],h=s[3],c=s[4],d=s[5],u=s[6],p=s[7],g=s[8],M=s[9],x=s[10],m=s[11],_=s[12],S=s[13],v=s[14],T=s[15];if(r[0].setComponents(h-a,p-c,m-g,T-_).normalize(),r[1].setComponents(h+a,p+c,m+g,T+_).normalize(),r[2].setComponents(h+o,p+d,m+M,T+S).normalize(),r[3].setComponents(h-o,p-d,m-M,T-S).normalize(),i)r[4].setComponents(l,u,x,v).normalize(),r[5].setComponents(h-l,p-u,m-x,T-v).normalize();else if(r[4].setComponents(h-l,p-u,m-x,T-v).normalize(),t===Li)r[5].setComponents(h+l,p+u,m+x,T+v).normalize();else if(t===Ia)r[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=o2.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sc.x=r.normal.x>0?e.max.x:e.min.x,Sc.y=r.normal.y>0?e.max.y:e.min.y,Sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},d0=new ot,Wc=class n{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];d0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new os),i[r].setFromProjectionMatrix(d0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new os),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Xa=class extends rr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},f0=new ot,bd=new Bs,Mc=new yi,wc=new X,Jo=class extends Rn{constructor(e=new Ht,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(r),Mc.radius+=s,e.ray.intersectsSphere(Mc)===!1)return;f0.copy(r).invert(),bd.copy(e.ray).applyMatrix4(f0);let o=s/r.getMaxScaleOnAxis(),l=o*o,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,M=p;g<M;g++){let x=h.getX(g);wc.fromBufferAttribute(d,x),p0(wc,x,l,r,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,M=p;g<M;g++)wc.fromBufferAttribute(d,g),p0(wc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};$o=class extends Jn{constructor(e=[],t=Gr,i,r,s,a,o,l,h,c){super(e,t,i,r,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jo=class extends Jn{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends Jn{constructor(e,t,i=ar,r,s,a,o=jt,l=jt,h,c=Tr,d=1){if(c!==Tr&&c!==Ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qo=class extends Hr{constructor(e,t=ar,i=Gr,r,s,a=jt,o=jt,l,h=Tr){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fi=class n extends Ht{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(d,2));function g(M,x,m,_,S,v,T,w,f,y,A){let I=v/f,L=T/y,P=v/2,E=T/2,F=w/2,O=f+1,H=y+1,q=0,ie=0,D=new X;for(let k=0;k<H;k++){let Q=k*L-E;for(let le=0;le<O;le++){let Pe=le*I-P;D[M]=Pe*_,D[x]=Q*S,D[m]=F,h.push(D.x,D.y,D.z),D[M]=0,D[x]=0,D[m]=w>0?1:-1,c.push(D.x,D.y,D.z),d.push(le/f),d.push(1-k/y),q+=1}}for(let k=0;k<y;k++)for(let Q=0;Q<f;Q++){let le=u+Q+O*k,Pe=u+Q+O*(k+1),ee=u+(Q+1)+O*(k+1),oe=u+(Q+1)+O*k;l.push(le,Pe,oe),l.push(Pe,ee,oe),ie+=6}o.addGroup(p,ie,A),p+=ie,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ks=class n extends Ht{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],h=new X,c=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/e+1)/2,c.y=(a[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class n extends Ht{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let c=[],d=[],u=[],p=[],g=0,M=[],x=i/2,m=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(p,2));function _(){let v=new X,T=new X,w=0,f=(t-e)/i;for(let y=0;y<=s;y++){let A=[],I=y/s,L=I*(t-e)+e;for(let P=0;P<=r;P++){let E=P/r,F=E*l+o,O=Math.sin(F),H=Math.cos(F);T.x=L*O,T.y=-I*i+x,T.z=L*H,d.push(T.x,T.y,T.z),v.set(O,f,H).normalize(),u.push(v.x,v.y,v.z),p.push(E,1-I),A.push(g++)}M.push(A)}for(let y=0;y<r;y++)for(let A=0;A<s;A++){let I=M[A][y],L=M[A+1][y],P=M[A+1][y+1],E=M[A][y+1];(e>0||A!==0)&&(c.push(I,L,E),w+=3),(t>0||A!==s-1)&&(c.push(L,P,E),w+=3)}h.addGroup(m,w,0),m+=w}function S(v){let T=g,w=new qe,f=new X,y=0,A=v===!0?e:t,I=v===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,x*I,0),u.push(0,I,0),p.push(.5,.5),g++;let L=g;for(let P=0;P<=r;P++){let F=P/r*l+o,O=Math.cos(F),H=Math.sin(F);f.x=A*H,f.y=x*I,f.z=A*O,d.push(f.x,f.y,f.z),u.push(0,I,0),w.x=O*.5+.5,w.y=H*.5*I+.5,p.push(w.x,w.y),g++}for(let P=0;P<r;P++){let E=T+P,F=L+P;v===!0?c.push(F,F+1,E):c.push(F+1,F,E),y+=3}h.addGroup(m,y,v===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class n extends ls{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class n extends Ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),h(i),c(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new X,v=new X,T=new X;for(let w=0;w<t.length;w+=3)p(t[w+0],S),p(t[w+1],v),p(t[w+2],T),l(S,v,T,_)}function l(_,S,v,T){let w=T+1,f=[];for(let y=0;y<=w;y++){f[y]=[];let A=_.clone().lerp(v,y/w),I=S.clone().lerp(v,y/w),L=w-y;for(let P=0;P<=L;P++)P===0&&y===w?f[y][P]=A:f[y][P]=A.clone().lerp(I,P/L)}for(let y=0;y<w;y++)for(let A=0;A<2*(w-y)-1;A++){let I=Math.floor(A/2);A%2===0?(u(f[y][I+1]),u(f[y+1][I]),u(f[y][I])):(u(f[y][I+1]),u(f[y+1][I+1]),u(f[y+1][I]))}}function h(_){let S=new X;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(_),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function c(){let _=new X;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let v=x(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(v,1-T)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){let S=a[_+0],v=a[_+2],T=a[_+4],w=Math.max(S,v,T),f=Math.min(S,v,T);w>.9&&f<.1&&(S<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function p(_,S){let v=_*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){let _=new X,S=new X,v=new X,T=new X,w=new qe,f=new qe,y=new qe;for(let A=0,I=0;A<s.length;A+=9,I+=6){_.set(s[A+0],s[A+1],s[A+2]),S.set(s[A+3],s[A+4],s[A+5]),v.set(s[A+6],s[A+7],s[A+8]),w.set(a[I+0],a[I+1]),f.set(a[I+2],a[I+3]),y.set(a[I+4],a[I+5]),T.copy(_).add(S).add(v).divideScalar(3);let L=x(T);M(w,I+0,_,L),M(f,I+2,S,L),M(y,I+4,v,L)}}function M(_,S,v,T){T<0&&_.x===1&&(a[S]=_.x-1),v.x===0&&v.z===0&&(a[S]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ka=class n extends qa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let c=i[r],u=i[r+1]-c,p=(a-c)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new qe:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,r=[],s=[],a=[],o=new X,l=new ot;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new X)}s[0]=new X,a[0]=new X;let h=Number.MAX_VALUE,c=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(dt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};m0=new X,g0=new X,dd=new ef,fd=new ef,pd=new ef,nl=class extends Xc{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new X){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,c;this.closed||o>0?h=r[(o-1)%s]:(g0.subVectors(r[0],r[1]).add(r[0]),h=g0);let d=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(m0.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=m0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(c),p);M<1e-4&&(M=1),g<1e-4&&(g=M),x<1e-4&&(x=M),dd.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,g,M,x),fd.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,g,M,x),pd.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,g,M,x)}else this.curveType==="catmullrom"&&(dd.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),fd.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),pd.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return i.set(dd.calc(l),fd.calc(l),pd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},il=class n extends qa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rl=class n extends qa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sr=class n extends Ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,c=l+1,d=e/o,u=t/l,p=[],g=[],M=[],x=[];for(let m=0;m<c;m++){let _=m*u-a;for(let S=0;S<h;S++){let v=S*d-s;g.push(v,-_,0),M.push(0,0,1),x.push(S/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+h*m,v=_+h*(m+1),T=_+1+h*(m+1),w=_+1+h*m;p.push(S,v,w),p.push(v,T,w)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},sl=class n extends Ht{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],h=[],c=[],d=e,u=(t-e)/r,p=new X,g=new qe;for(let M=0;M<=r;M++){for(let x=0;x<=i;x++){let m=s+x/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,c.push(g.x,g.y)}d+=u}for(let M=0;M<r;M++){let x=M*(i+1);for(let m=0;m<i;m++){let _=m+x,S=_,v=_+i+1,T=_+i+2,w=_+1;o.push(S,v,w),o.push(v,T,w)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ya=class n extends Ht{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new X,u=new X,p=[],g=[],M=[],x=[];for(let m=0;m<=i;m++){let _=[],S=m/i,v=a+S*o,T=e*Math.cos(v),w=Math.sqrt(e*e-T*T),f=0;m===0&&a===0?f=.5/t:m===i&&l===Math.PI&&(f=-.5/t);for(let y=0;y<=t;y++){let A=y/t,I=r+A*s;d.x=-w*Math.cos(I),d.y=T,d.z=w*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),x.push(A+f,1-S),_.push(h++)}c.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let S=c[m][_+1],v=c[m][_],T=c[m+1][_],w=c[m+1][_+1];(m!==0||a>0)&&p.push(S,v,w),(m!==i-1||l<Math.PI)&&p.push(v,T,w)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Er=class n extends Ht{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],h=[],c=[],d=[],u=new X,p=new X,g=new X;for(let M=0;M<=i;M++){let x=a+M/i*o;for(let m=0;m<=r;m++){let _=m/r*s;p.x=(e+t*Math.cos(x))*Math.cos(_),p.y=(e+t*Math.cos(x))*Math.sin(_),p.z=t*Math.sin(x),h.push(p.x,p.y,p.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(p,u).normalize(),c.push(g.x,g.y,g.z),d.push(m/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=r;x++){let m=(r+1)*M+x-1,_=(r+1)*(M-1)+x-1,S=(r+1)*(M-1)+x,v=(r+1)*M+x;l.push(m,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};d1={clone:qs,merge:jn},c2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c2,this.fragmentShader=h2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=l2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},On=class extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},al=class extends rr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kc=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};cs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends cs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_d,endingEnd:_d}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vd:s=e,o=2*t-i;break;case yd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vd:a=e,l=2*i-t;break;case yd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),M=g*g,x=M*g,m=-u*x+2*u*M-u*g,_=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*g+1,S=(-1-p)*x+(1.5+p)*M+.5*g,v=p*x-p*M;for(let T=0;T!==o;++T)s[T]=m*a[c+T]+_*a[h+T]+S*a[l+T]+v*a[d+T];return s}},Jc=class extends cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(r-t),d=1-c;for(let u=0;u!==o;++u)s[u]=a[h+u]*d+a[l+u]*c;return s}},$c=class extends cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends cs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let g=(i-t)/(r-t),M=1-g;for(let x=0;x!==o;++x)s[x]=a[h+x]*M+a[l+x]*g;return s}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let M=a[h+g],x=a[l+g],m=p*u+g*2,_=d[m],S=d[m+1],v=e*u+g*2,T=c[v],w=c[v+1],f=d2(i,t,_,T,r);s[g]=f1(f,M,S,w,x)}return s}};bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Tc(e.settings)&&(i.settings={inTangents:wa(e.settings.inTangents,Array),outTangents:wa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Go:t=this.InterpolantFactoryMethodDiscrete;break;case Oc:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break;case xd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return xd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Tc(this.settings)&&(_0(this.settings.inTangents,e),_0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Tc(this.settings)&&(v0(this.settings.inTangents,e),v0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Tg(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){Ye("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Cc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(r)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let M=t[d+g];if(M!==t[u+g]||M!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Tc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Oc;hs=class extends bi{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Go;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;Qc=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};Qc.prototype.ValueTypeName="color";eh=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};eh.prototype.ValueTypeName="number";th=class extends cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),h=e*o;for(let c=h+o;h!==c;h+=4)Di.slerpFlat(s,0,a,h-o,a,h,l);return s}},ol=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;us=class extends bi{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Go;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;nh=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};nh.prototype.ValueTypeName="vector";Pc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(y0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!y0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};ih=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],g=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qh=new ih,Za=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";Ta=new WeakMap,rh=class extends Za{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Pc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Ta.get(a);d===void 0&&(d=[],Ta.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=Pa("img");function l(){c(),t&&t(this);let d=Ta.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}Ta.delete(this),s.manager.itemEnd(e)}function h(d){c(),r&&r(d),Pc.remove(`image:${e}`);let u=Ta.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(d)}Ta.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ll=class extends Za{constructor(e){super(e)}load(e,t,i,r){let s=new Jn,a=new rh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ja=class extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Os=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},md=new ot,b0=new X,S0=new X,cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;b0.setFromMatrixPosition(e.matrixWorld),t.position.copy(b0),S0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(S0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(md,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,h=r?r.y/s.y:0;e.coordinateSystem===Ia||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=new X,Ec=new Di,Sr=new X,hl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Ec,Sr),Sr.x===1&&Sr.y===1&&Sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Sr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ac,Ec,Sr),Sr.x===1&&Sr.y===1&&Sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Sr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},is=new X,M0=new qe,w0=new qe,Zn=class extends hl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,M0,w0),t.subVectors(w0,M0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends cl{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Ja{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends hl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Md=class extends cl{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$a=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Aa=-90,Ea=1,ja=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zn(Aa,Ea,e,t);r.layers=this.layers,this.add(r);let s=new Zn(Aa,Ea,e,t);s.layers=this.layers,this.add(s);let a=new Zn(Aa,Ea,e,t);a.layers=this.layers,this.add(a);let o=new Zn(Aa,Ea,e,t);o.layers=this.layers,this.add(o);let l=new Zn(Aa,Ea,e,t);l.layers=this.layers,this.add(l);let h=new Zn(Aa,Ea,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sh=class extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nf="\\[\\]\\.:\\/",f2=new RegExp("["+nf+"]","g"),rf="[^"+nf+"]",p2="[^"+nf.replace("\\.","")+"]",m2=/((?:WC+[\/:])*)/.source.replace("WC",rf),g2=/(WCOD+)?/.source.replace("WCOD",p2),x2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),_2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),v2=new RegExp("^"+m2+g2+x2+_2+"$"),y2=["material","materials","bones","map"],Rc=["__proto__","constructor","prototype"],wd=class{constructor(e,t,i){let r=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f2,"")}static parseTrackName(e){let t=v2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);y2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rc.includes(i)||Rc.includes(t.objectIndex)||Rc.includes(r)||Rc.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=wd;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ry=new Float32Array(1),T0=new ot,ul=class{constructor(e,t,i=0,r=1/0){this.ray=new Bs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return T0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T0),this}intersectObject(e,t=!0,i=[]){return Td(e,this,i,t),i.sort(A0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Td(e[r],this,i,t);return i.sort(A0),i}};Ad=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function F1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function A2(n){let e=new WeakMap;function t(l,h){let c=l.array,d=l.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,c,d),l.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,c){let d=h.array,u=h.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,d);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let M=u[p],x=u[g];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,M=u.length;g<M;g++){let x=u[g];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:s,remove:a,update:o}}function Jh(n,e,t){return new Al(n,{minFilter:Vr,generateMipmaps:e,type:or,colorSpace:Vo,depthBuffer:t})}function io(n,e,t){return new li({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Hn,blending:Vs,depthTest:!1,depthWrite:!1})}function p1(n){return io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function m1(n){return io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function l_(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function h_(n,e,t,i,r,s){let a=new Ze(0),o=r===!0?0:1,l,h,c=null,d=0,u=null,p=new WeakMap,g=null;function M(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let f=w.mapping;(f===Gr||f===fs||f===fl||f===pl)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(T):w=e.get(w)}return w}function x(T){let w=T.background,f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));let y=T.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==y){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new cf(n)),f.renderTarget=g.fromTexture(w,y,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function m(T){let w=!1,f=M(T);f===null?S(a,o):f&&f.isColor&&(S(f,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,w){let f=M(w);f&&f.isCubeTexture?(h===void 0&&(h=new Qt(new Fi(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:qs(Lr.backgroundCube.uniforms),vertexShader:Lr.backgroundCube.vertexShader,fragmentShader:Lr.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(U1),h.material.toneMapped=bt.getTransfer(f.colorSpace)!==Nt,(c!==f||d!==f.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=f,d=f.version,u=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Qt(new sr(2,2),new li({name:"BackgroundMaterial",uniforms:qs(Lr.background.uniforms),vertexShader:Lr.background.vertexShader,fragmentShader:Lr.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=bt.getTransfer(f.colorSpace)!==Nt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||d!==f.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=f,d=f.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,w){T.getRGB(Kh,tf(n)),t.buffers.color.setClear(Kh.r,Kh.g,Kh.b,w,s)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:m,addToRenderList:_,dispose:v}}function u_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(L,P,E,F,O){let H=!1,q=d(L,F,E,P);s!==q&&(s=q,h(s.object)),H=p(L,F,E,O),H&&g(L,F,E,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(L,P,E,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function d(L,P,E,F){let O=F.wireframe===!0,H=i[P.id];H===void 0&&(H={},i[P.id]=H);let q=L.isInstancedMesh===!0?L.id:0,ie=H[q];ie===void 0&&(ie={},H[q]=ie);let D=ie[E.id];D===void 0&&(D={},ie[E.id]=D);let k=D[O];return k===void 0&&(k=u(l()),D[O]=k),k}function u(L){let P=[],E=[],F=[];for(let O=0;O<t;O++)P[O]=0,E[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:E,attributeDivisors:F,object:L,attributes:{},index:null}}function p(L,P,E,F){let O=s.attributes,H=P.attributes,q=0,ie=E.getAttributes();for(let D in ie)if(ie[D].location>=0){let Q=O[D],le=H[D];if(le===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(le=L.instanceColor)),Q===void 0||Q.attribute!==le||le&&Q.data!==le.data)return!0;q++}return s.attributesNum!==q||s.index!==F}function g(L,P,E,F){let O={},H=P.attributes,q=0,ie=E.getAttributes();for(let D in ie)if(ie[D].location>=0){let Q=H[D];Q===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let le={};le.attribute=Q,Q&&Q.data&&(le.data=Q.data),O[D]=le,q++}s.attributes=O,s.attributesNum=q,s.index=F}function M(){let L=s.newAttributes;for(let P=0,E=L.length;P<E;P++)L[P]=0}function x(L){m(L,0)}function m(L,P){let E=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;E[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),O[L]!==P&&(n.vertexAttribDivisor(L,P),O[L]=P)}function _(){let L=s.newAttributes,P=s.enabledAttributes;for(let E=0,F=P.length;E<F;E++)P[E]!==L[E]&&(n.disableVertexAttribArray(E),P[E]=0)}function S(L,P,E,F,O,H,q){q===!0?n.vertexAttribIPointer(L,P,E,O,H):n.vertexAttribPointer(L,P,E,F,O,H)}function v(L,P,E,F){M();let O=F.attributes,H=E.getAttributes(),q=P.defaultAttributeValues;for(let ie in H){let D=H[ie];if(D.location>=0){let k=O[ie];if(k===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let Q=k.normalized,le=k.itemSize,Pe=e.get(k);if(Pe===void 0)continue;let ee=Pe.buffer,oe=Pe.type,ye=Pe.bytesPerElement,Fe=oe===n.INT||oe===n.UNSIGNED_INT||k.gpuType===lh;if(k.isInterleavedBufferAttribute){let ge=k.data,Le=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,wt=k.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ue=0;Ue<D.locationSize;Ue++)m(D.location+Ue,ge.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ue=0;Ue<D.locationSize;Ue++)x(D.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ue=0;Ue<D.locationSize;Ue++)S(D.location+Ue,le/D.locationSize,oe,Q,Le*ye,(wt+le/D.locationSize*Ue)*ye,Fe)}else{if(k.isInstancedBufferAttribute){for(let ge=0;ge<D.locationSize;ge++)m(D.location+ge,k.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ge=0;ge<D.locationSize;ge++)x(D.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ge=0;ge<D.locationSize;ge++)S(D.location+ge,le/D.locationSize,oe,Q,le*ye,le/D.locationSize*ge*ye,Fe)}}else if(q!==void 0){let Q=q[ie];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(D.location,Q);break;case 3:n.vertexAttrib3fv(D.location,Q);break;case 4:n.vertexAttrib4fv(D.location,Q);break;default:n.vertexAttrib1fv(D.location,Q)}}}}_()}function T(){A();for(let L in i){let P=i[L];for(let E in P){let F=P[E];for(let O in F){let H=F[O];for(let q in H)c(H[q].object),delete H[q];delete F[O]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let P=i[L.id];for(let E in P){let F=P[E];for(let O in F){let H=F[O];for(let q in H)c(H[q].object),delete H[q];delete F[O]}}delete i[L.id]}function f(L){for(let P in i){let E=i[P];for(let F in E){let O=E[F];if(O[L.id]===void 0)continue;let H=O[L.id];for(let q in H)c(H[q].object),delete H[q];delete O[L.id]}}}function y(L){for(let P in i){let E=i[P],F=L.isInstancedMesh===!0?L.id:0,O=E[F];if(O!==void 0){for(let H in O){let q=O[H];for(let ie in q)c(q[ie].object),delete q[ie];delete O[H]}delete E[F],Object.keys(E).length===0&&delete i[P]}}}function A(){I(),a=!0,s!==r&&(s=r,h(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:x,disableUnusedAttributes:_}}function d_(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=h[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function f_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(f){return!(f!==Ui&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==ci&&f!==$n&&!y&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(Xe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:T,samples:w}}function p_(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ir,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!x)s?c(null):h();else{let _=s?0:i,S=_*4,v=m.clippingState||null;l.value=v,v=c(g,u,S,p);for(let T=0;T!==S;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,p,g){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=l.value,g!==!0||x===null){let m=p+M*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,v=p;S!==M;++S,v+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function y_(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b_(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function S_(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function M_(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===fl||p===pl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new Al(g.height);return M.fromEquirectangularTexture(n,u),e.set(u,M),u.addEventListener("dispose",h),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===fl||p===pl,M=p===Gr||p===fs;if(g||M){let x=t.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new $h(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return g&&_&&_.height>0||M&&_&&l(_)?(i===null&&(i=new $h(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",c),x.texture):null}}}return u}function o(u,p){return p===fl?u.mapping=Gr:p===pl&&(u.mapping=fs),u}function l(u){let p=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function w_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&wr("WebGLRenderer: "+i+" extension not supported."),r}}}function T_(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function c(g){let M=g.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function d(g){let M=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let _=M!==null?M.count:x.count-1,S=x.count>=65535?Oa:rs,v=new S(Math.ceil(_/3)*6,1),T=v.array;if(M!==null){let f=M.array;m=M.version;for(let y=0,A=0;y<_;y+=3){let I=f[y+0],L=f[y+1],P=f[y+2];T[A++]=I,T[A++]=L,T[A++]=L,T[A++]=P,T[A++]=P,T[A++]=I}}else{m=x.version;for(let f=0,y=0;f<_;f+=3){let A=f+0,I=f+1,L=f+2;T[y++]=A,T[y++]=I,T[y++]=I,T[y++]=L,T[y++]=L,T[y++]=A}}v.version=m;let w=s.get(g);w&&e.remove(w),s.set(g,v)}function u(g){let M=s.get(g);if(M){let x=g.index;x!==null&&M.version<x.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in r){let M=r[g].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function A_(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function c(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let M=0;for(let x=0;x<p;x++)M+=u[x];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function E_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function R_(n,e,t){let i=new WeakMap,r=new Ct;function s(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let A=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),M===!0&&(S=3);let v=o.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*T*4*d),f=new qo(w,v,T,d);f.type=$n,f.needsUpdate=!0;let y=S*4;for(let I=0;I<d;I++){let L=x[I],P=m[I],E=_[I],F=v*T*4*I;for(let O=0;O<L.count;O++){let H=O*y;p===!0&&(r.fromBufferAttribute(L,O),w[F+H+0]=r.x,w[F+H+1]=r.y,w[F+H+2]=r.z,w[F+H+3]=0),g===!0&&(r.fromBufferAttribute(P,O),w[F+H+4]=r.x,w[F+H+5]=r.y,w[F+H+6]=r.z,w[F+H+7]=0),M===!0&&(r.fromBufferAttribute(E,O),w[F+H+8]=r.x,w[F+H+9]=r.y,w[F+H+10]=r.z,w[F+H+11]=E.itemSize===4?r.w:1)}}u={count:d,texture:f,size:new qe(v,T)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<h.length;M++)p+=h[M];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function C_(n,e,t,i,r){let s=new WeakMap;function a(h){let c=r.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}function P_(n,e,t,i,r,s){let a=new ni(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ht;c.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new nt([0,2,0,0,2,0],2));let d=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(c,d),p=new Hs(-1,1,1,-1,0,1),g=null,M=null,x=!1,m,_=null,S=[],v=!1,T=performance.now();this.setSize=function(w,f){a.setSize(w,f),o!==null&&o.setSize(w,f),l!==null&&l.setSize(w,f);for(let y=0;y<S.length;y++){let A=S[y];A.setSize&&A.setSize(w,f)}},this.setEffects=function(w){S=w,v=S.length>0&&S[0].isRenderPass===!0;let f=a.width,y=a.height;S.length>0&&o===null&&(o=new ni(f,y,{type:or,depthBuffer:!1,stencilBuffer:!1}),l=new ni(f,y,{type:or,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&S.some(I=>I.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&h===null&&(h=new Hr(f,y),s===!0&&(h.format=Ir,h.type=Xs)),a.dispose(),a.depthTexture=A?h:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let I=0;I<S.length;I++){let L=S[I];L.setSize&&L.setSize(f,y),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(w,f){if(x||w.toneMapping===Cr&&S.length===0)return!1;if(_=f,f!==null){let y=f.width,A=f.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Cr,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=m,x=!0;let f=performance.now(),y=(f-T)/1e3;T=f;let A=a,I=o;for(let L=0;L<S.length;L++){let P=S[L];P.enabled!==!1&&(P.render(w,I,A,y),P.needsSwap!==!1&&(A=I,I=I===o?l:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,d.defines={},bt.getTransfer(g)===Nt&&(d.defines.SRGB_TRANSFER="");let L=I_[M];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(_),w.render(u,p),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=_1[r];if(s===void 0&&(s=new Float32Array(r),_1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function In(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qh(n,e){let t=v1[e];t===void 0&&(t=new Int32Array(e),v1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),In(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),In(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),In(t,e)}}function U_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;S1.set(i),n.uniformMatrix2fv(this.addr,!1,S1),In(t,i)}}function z_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;b1.set(i),n.uniformMatrix3fv(this.addr,!1,b1),In(t,i)}}function B_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;y1.set(i),n.uniformMatrix4fv(this.addr,!1,y1),In(t,i)}}function k_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),In(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),In(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),In(t,e)}}function V_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),In(t,e)}}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),In(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),In(t,e)}}function eu(n){return n.version===0&&(n.compareFunction=Yd,n.needsUpdate=!0),n}function K_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=eu(O1):s=k1,t.setTexture2D(e||s,r)}function Y_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||V1,r)}function Z_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=eu(H1):s=W1,t.setTextureCube(e||s,r)}function J_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||G1,r)}function $_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return F_;case 35674:return U_;case 35675:return z_;case 35676:return B_;case 5124:case 35670:return k_;case 35667:case 35671:return O_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(n,e){n.uniform1fv(this.addr,e)}function Q_(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function e4(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function t4(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function n4(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i4(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r4(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s4(n,e){n.uniform1iv(this.addr,e)}function a4(n,e){n.uniform2iv(this.addr,e)}function o4(n,e){n.uniform3iv(this.addr,e)}function l4(n,e){n.uniform4iv(this.addr,e)}function c4(n,e){n.uniform1uiv(this.addr,e)}function h4(n,e){n.uniform2uiv(this.addr,e)}function u4(n,e){n.uniform3uiv(this.addr,e)}function d4(n,e){n.uniform4uiv(this.addr,e)}function f4(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=eu(O1):a=k1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function p4(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||V1,s[a])}function m4(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=eu(H1):a=W1;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function g4(n,e,t){let i=this.cache,r=e.length,s=Qh(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||G1,s[a])}function x4(n){switch(n){case 5126:return j_;case 35664:return Q_;case 35665:return e4;case 35666:return t4;case 35674:return n4;case 35675:return i4;case 35676:return r4;case 5124:case 35670:return s4;case 35667:case 35671:return a4;case 35668:case 35672:return o4;case 35669:case 35673:return l4;case 5125:return c4;case 36294:return h4;case 36295:return u4;case 36296:return d4;case 35678:case 36198:case 36298:case 36306:case 35682:return f4;case 35679:case 36299:case 36307:return p4;case 35680:case 36300:case 36308:case 36293:return m4;case 36289:case 36303:case 36311:case 36292:return g4}}function M1(n,e){n.seq.push(e),n.map[e.id]=e}function _4(n,e,t){let i=n.name,r=i.length;for(of.lastIndex=0;;){let s=of.exec(i),a=of.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){M1(t,h===void 0?new hf(o,n,e):new uf(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new df(o),M1(t,d)),t=d}}}function w1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function b4(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function S4(n){bt._getMatrix(T1,bt.workingColorSpace,n);let e=`mat3( ${T1.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case Wo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function A1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+b4(n.getShaderSource(e),o)}else return s}function M4(n,e){let t=S4(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function T4(n,e){let t=w4[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function A4(){bt.getLuminanceCoefficients(Yh);let n=Yh.x.toFixed(4),e=Yh.y.toFixed(4),t=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function R4(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function C4(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Tl(n){return n!==""}function E1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ff(n){return n.replace(I4,P4)}function P4(n,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ff(t)}function C1(n){return n.replace(L4,D4)}function D4(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function I1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function F4(n){return N4[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function z4(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U4[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function k4(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":B4[n.combine]||"ENVMAP_BLENDING_NONE"}function O4(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=F4(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=z4(t),d=k4(t),u=E4(t),p=R4(s),g=r.createProgram(),M,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Tl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Tl).join(`
`),x.length>0&&(x+=`
`)):(M=[I1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),x=[I1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Cr?T4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,M4("linearToOutputTexel",t.outputColorSpace),A4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),a=ff(a),a=E1(a,t),a=R1(a,t),o=ff(o),o=E1(o,t),o=R1(o,t),a=C1(a),o=C1(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=m+M+a,S=m+x+o,v=w1(r,r.VERTEX_SHADER,_),T=w1(r,r.FRAGMENT_SHADER,S);r.attachShader(g,v),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(I){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(g)||"",P=r.getShaderInfoLog(v)||"",E=r.getShaderInfoLog(T)||"",F=L.trim(),O=P.trim(),H=E.trim(),q=!0,ie=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,v,T);else{let D=A1(r,v,"vertex"),k=A1(r,T,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+D+`
`+k)}else F!==""?Xe("WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(ie=!1);ie&&(I.diagnostics={runnable:q,programLog:F,vertexShader:{log:O,prefix:M},fragmentShader:{log:H,prefix:x}})}r.deleteShader(v),r.deleteShader(T),f=new no(r,g),y=C4(r,g)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(g,v4)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y4++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}function G4(n){return n===ps||n===yl||n===bl}function V4(n,e,t,i,r,s){let a=new Fa,o=new pf,l=new Set,h=[],c=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,y,A,I,L,P){let E=I.fog,F=L.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,q=e.get(f.envMap||O,H),ie=u[f.type],D=i.precision;f.precision!==null&&(D=i.getMaxPrecision(f.precision),D!==f.precision&&Xe("WebGLProgram.getParameters:",f.precision,"not supported, using",D,"instead."));let k=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Q=k!==void 0?k.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let Pe,ee,oe,ye;if(ie){let we=Lr[ie];Pe=we.vertexShader,ee=we.fragmentShader}else{Pe=f.vertexShader,ee=f.fragmentShader;let we=o.getVertexShaderStage(f),lt=o.getFragmentShaderStage(f);o.update(f,we,lt),oe=we.id,ye=lt.id}let Fe=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,wt=L.isBatchedMesh===!0,Ue=!!f.map,it=!!f.matcap,Ce=!!q,tt=Ce&&q.isPMREMTexture===!0,Tt=!!f.aoMap,gt=!!f.lightMap,Oe=!!f.bumpMap&&f.wireframe===!1,xt=!!f.normalMap,An=!!f.displacementMap,Dt=!!f.emissiveMap,Zt=!!f.metalnessMap,rn=!!f.roughnessMap,on=f.anisotropy>0,W=f.clearcoat>0,vn=f.diffuseRoughness>0,Ut=f.dispersion>0,rt=f.retroreflectivity>0,pe=f.iridescence>0,N=f.sheen>0,G=f.transmission>0,ae=on&&!!f.anisotropyMap,R=W&&!!f.clearcoatMap,b=W&&!!f.clearcoatNormalMap,z=W&&!!f.clearcoatRoughnessMap,K=vn&&!!f.diffuseRoughnessMap,Y=pe&&!!f.iridescenceMap,re=pe&&!!f.iridescenceThicknessMap,se=N&&!!f.sheenColorMap,j=N&&!!f.sheenRoughnessMap,$=!!f.specularMap,fe=!!f.specularColorMap,Se=!!f.specularIntensityMap,U=G&&!!f.transmissionMap,ne=G&&!!f.thicknessMap,he=!!f.gradientMap,me=!!f.alphaMap,be=f.alphaTest>0,Me=!!f.alphaHash,$e=!!f.extensions,ue=Cr;f.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ue=n.toneMapping);let at=tt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Be={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:Pe,fragmentShader:ee,defines:f.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:D,batching:wt,batchingColor:wt&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ue,matcap:it,envMap:Ce,envMapMode:Ce&&q.mapping,envMapPMREM:tt,envMapMaxLod:tt?at.length-1:null,envMapSize:tt?at[0].width:null,aoMap:Tt,lightMap:gt,bumpMap:Oe,normalMap:xt,displacementMap:An,emissiveMap:Dt,normalMapObjectSpace:xt&&f.normalMapType===Q0,normalMapTangentSpace:xt&&f.normalMapType===Sl,packedNormalMap:xt&&f.normalMapType===Sl&&G4(f.normalMap.format),metalnessMap:Zt,roughnessMap:rn,anisotropy:on,anisotropyMap:ae,clearcoat:W,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:vn,diffuseRoughnessMap:K,dispersion:Ut,retroreflection:rt,iridescence:pe,iridescenceMap:Y,iridescenceThicknessMap:re,sheen:N,sheenColorMap:se,sheenRoughnessMap:j,specularMap:$,specularColorMap:fe,specularIntensityMap:Se,transmission:G,transmissionMap:U,thicknessMap:ne,gradientMap:he,opaque:f.transparent===!1&&f.blending===eo&&f.alphaToCoverage===!1,alphaMap:me,alphaTest:be,alphaHash:Me,combine:f.combine,mapUv:Ue&&p(f.map.channel),aoMapUv:Tt&&p(f.aoMap.channel),lightMapUv:gt&&p(f.lightMap.channel),bumpMapUv:Oe&&p(f.bumpMap.channel),normalMapUv:xt&&p(f.normalMap.channel),displacementMapUv:An&&p(f.displacementMap.channel),emissiveMapUv:Dt&&p(f.emissiveMap.channel),metalnessMapUv:Zt&&p(f.metalnessMap.channel),roughnessMapUv:rn&&p(f.roughnessMap.channel),anisotropyMapUv:ae&&p(f.anisotropyMap.channel),clearcoatMapUv:R&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:re&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:se&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(f.sheenRoughnessMap.channel),specularMapUv:$&&p(f.specularMap.channel),specularColorMapUv:fe&&p(f.specularColorMap.channel),specularIntensityMapUv:Se&&p(f.specularIntensityMap.channel),transmissionMapUv:U&&p(f.transmissionMap.channel),thicknessMapUv:ne&&p(f.thicknessMap.channel),alphaMapUv:me&&p(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(xt||on),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Ue||me),fog:!!E,useFog:f.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&xt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ue&&f.map.isVideoTexture===!0&&bt.getTransfer(f.map.colorSpace)===Nt,decodeVideoTextureEmissive:Dt&&f.emissiveMap.isVideoTexture===!0&&bt.getTransfer(f.emissiveMap.colorSpace)===Nt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===tn,flipSided:f.side===Hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:$e&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&f.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function M(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let A in f.defines)y.push(A),y.push(f.defines[A]);return f.isRawShaderMaterial===!1&&(x(y,f),m(y,f)),y.push(f.customProgramCacheKey),y.join()}function x(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function m(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function _(f){let y=u[f.type],A;if(y){let I=Lr[y];A=d1.clone(I.uniforms)}else A=f.uniforms;return A}function S(f,y){let A=c.get(y);return A!==void 0?++A.usedTimes:(A=new O4(n,y,f,r),h.push(A),c.set(y,A)),A}function v(f){if(--f.usedTimes===0){let y=h.indexOf(f);h[y]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:T,programs:h,dispose:w}}function W4(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function X4(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function P1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function L1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,M,x,m){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:x,group:m},n[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=g,_.materialVariant=a(u),_.groupOrder=M,_.renderOrder=u.renderOrder,_.z=x,_.group=m),e++,_}function l(u,p,g,M,x,m,_){_.reversedDepth===!0&&(x=-x);let S=o(u,p,g,M,x,m);g.transmission>0?i.push(S):g.transparent===!0?r.push(S):t.push(S)}function h(u,p,g,M,x,m){let _=o(u,p,g,M,x,m);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function c(u,p){t.length>1&&t.sort(u||X4),i.length>1&&i.sort(p||P1),r.length>1&&r.sort(p||P1)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:h,finish:d,sort:c}}function q4(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new L1,n.set(i,[a])):r>=s.length?(a=new L1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function K4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ze};break;case"SpotLight":t={position:new X,direction:new X,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Y4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function J4(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $4(n){let e=new K4,t=Y4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new X,s=new ot,a=new ot;function o(h){let c=0,d=0,u=0,p=0,g=0,M=0,x=0,m=0,_=0,S=0,v=0,T=0,w=0,f=0,y=0,A=0;h.sort(J4);for(let L=0,P=h.length;L<P;L++){let E=h[L],F=E.color,O=E.intensity,H=E.distance,q=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ps?q=E.shadow.map.texture:q=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)c+=F.r*O,d+=F.g*O,u+=F.b*O;else if(E.isSunLight){let ie=e.get(E);if(ie.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,k=t.get(E);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[g]=k,i.sunShadowMap[g]=q;let Q=D.getViewportCount();for(let le=0;le<Q;le++)i.sunShadowMatrix[M+le]=D.getMatrix(le),i.sunShadowCascade[M+le]=D._cascadeData[le];M+=Q,g++}i.sun[p]=ie,p++}else if(E.isDirectionalLight){let ie=e.get(E);if(ie.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,k=t.get(E);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,i.directionalShadow[x]=k,i.directionalShadowMap[x]=q,i.directionalShadowMatrix[x]=E.shadow.matrix,T++}i.directional[x]=ie,x++}else if(E.isSpotLight){let ie=e.get(E);ie.position.setFromMatrixPosition(E.matrixWorld),ie.color.copy(F).multiplyScalar(O),ie.distance=H,ie.coneCos=Math.cos(E.angle),ie.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),ie.decay=E.decay,i.spot[_]=ie;let D=E.shadow;if(E.map&&(i.spotLightMap[y]=E.map,y++,D.updateMatrices(E),E.castShadow&&A++),i.spotLightMatrix[_]=D.matrix,E.castShadow){let k=t.get(E);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=q,f++}_++}else if(E.isRectAreaLight){let ie=e.get(E);ie.color.copy(F).multiplyScalar(O),ie.halfWidth.set(E.width*.5,0,0),ie.halfHeight.set(0,E.height*.5,0),i.rectArea[S]=ie,S++}else if(E.isPointLight){let ie=e.get(E);if(ie.color.copy(E.color).multiplyScalar(E.intensity),ie.distance=E.distance,ie.decay=E.decay,E.castShadow){let D=E.shadow,k=t.get(E);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,k.shadowCameraNear=D.camera.near,k.shadowCameraFar=D.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=E.shadow.matrix,w++}i.point[m]=ie,m++}else if(E.isHemisphereLight){let ie=e.get(E);ie.skyColor.copy(E.color).multiplyScalar(O),ie.groundColor.copy(E.groundColor).multiplyScalar(O),i.hemi[v]=ie,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==p||I.directionalLength!==x||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==f||I.numSpotMaps!==y)&&(i.sun.length=p,i.directional.length=x,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,I.sunLength=p,I.directionalLength=x,I.pointLength=m,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=f,I.numSpotMaps=y,i.version=Z4++)}function l(h,c){let d=0,u=0,p=0,g=0,M=0,x=0,m=c.matrixWorldInverse;for(let _=0,S=h.length;_<S;_++){let v=h[_];if(v.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),u++}else if(v.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let T=i.rectArea[M];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function D1(n){let e=new $4(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function j4(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new D1(n),e.set(r,[o])):s>=a.length?(o=new D1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function iv(n,e,t){let i=new os,r=new qe,s=new qe,a=new Ct,o=new Kc,l=new Yc,h={},c=t.maxTextureSize,d={[ds]:Hn,[Hn]:ds,[tn]:tn},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Q4,fragmentShader:ev}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Qt(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(w,f,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===C0&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let A=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Vs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=m!==this.type;E&&f.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=w.length;F<O;F++){let H=w[F],q=H.shadow;if(q===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ie=q.getFrameExtents();r.multiply(ie),s.copy(q.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/ie.x),r.x=s.x*ie.x,q.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/ie.y),r.y=s.y*ie.y,q.mapSize.y=s.y));let D=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=D,q.map===null||E===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Qa){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ni(r.x,r.y,{format:ps,type:or,minFilter:kn,magFilter:kn,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new Hr(r.x,r.y,$n),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=Tr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=jt,q.map.depthTexture.magFilter=jt}else H.isPointLight?(q.map=new Al(r.x),q.map.depthTexture=new Qo(r.x,ar)):(q.map=new ni(r.x,r.y),q.map.depthTexture=new Hr(r.x,r.y,ar)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=Tr,this.type===Gs?(q.map.depthTexture.compareFunction=D?Kd:qd,q.map.depthTexture.minFilter=kn,q.map.depthTexture.magFilter=kn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=jt,q.map.depthTexture.magFilter=jt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let k=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,y);let Q=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let le=0;le<k;le++){let Pe=q.getCamera(le);if(H.isPointLight){let ee=q.camera,oe=q.matrix,ye=H.distance||ee.far;ye!==ee.far&&(ee.far=ye,ee.updateProjectionMatrix()),wl.setFromMatrixPosition(H.matrixWorld),ee.position.copy(wl),lf.copy(ee.position),lf.add(tv[le]),ee.up.copy(nv[le]),ee.lookAt(lf),ee.updateMatrixWorld(),oe.makeTranslation(-wl.x,-wl.y,-wl.z),N1.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(N1,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,le),n.clear();else{le===0&&(n.setRenderTarget(q.map),n.clear());let ee=q.getViewport(le);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),P.viewport(a)}i=q.getFrustum(le),v(f,y,Pe,H,Q,this.type)}q.isPointLightShadow!==!0&&this.type===Qa&&_(q,y),q.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(A,I,L)};function _(w,f){let y=e.update(M);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ni(r.x,r.y,{format:ps,type:or}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(f,null,y,u,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(f,null,y,p,M,null)}function S(w,f,y,A){let I=null,L=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)I=L;else if(I=y.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let P=I.uuid,E=f.uuid,F=h[P];F===void 0&&(F={},h[P]=F);let O=F[E];O===void 0&&(O=I.clone(),F[E]=O,f.addEventListener("dispose",T)),I=O}if(I.visible=f.visible,I.wireframe=f.wireframe,A===Qa?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:d[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=n.properties.get(I);P.light=y}return I}function v(w,f,y,A,I,L){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Qa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=e.update(w),O=w.material;if(Array.isArray(O)){let H=F.groups;for(let q=0,ie=H.length;q<ie;q++){let D=H[q],k=O[D.materialIndex];if(k&&k.visible){let Q=S(w,k,A,L);w.onBeforeShadow(n,w,f,y,F,Q,D),n.renderBufferDirect(y,null,F,Q,w,D),w.onAfterShadow(n,w,f,y,F,Q,D)}}}else if(O.visible){let H=S(w,O,A,L);w.onBeforeShadow(n,w,f,y,F,H,null),n.renderBufferDirect(y,null,F,H,w,null),w.onAfterShadow(n,w,f,y,F,H,null)}}let E=w.children;for(let F=0,O=E.length;F<O;F++)v(E[F],f,y,A,I,L)}function T(w){w.target.removeEventListener("dispose",T);for(let y in h){let A=h[y],I=w.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function rv(n,e){function t(){let U=!1,ne=new Ct,he=null,me=new Ct(0,0,0,0);return{setMask:function(be){he!==be&&!U&&(n.colorMask(be,be,be,be),he=be)},setLocked:function(be){U=be},setClear:function(be,Me,$e,ue,at){at===!0&&(be*=ue,Me*=ue,$e*=ue),ne.set(be,Me,$e,ue),me.equals(ne)===!1&&(n.clearColor(be,Me,$e,ue),me.copy(ne))},reset:function(){U=!1,he=null,me.set(-1,0,0,0)}}}function i(){let U=!1,ne=!1,he=null,me=null,be=null;return{setReversed:function(Me){if(ne!==Me){let $e=e.get("EXT_clip_control");Me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ne=Me;let ue=be;be=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(Me){Me?ge(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(Me){he!==Me&&!U&&(n.depthMask(Me),he=Me)},setFunc:function(Me){if(ne&&(Me=c1[Me]),me!==Me){switch(Me){case Lc:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case Nc:n.depthFunc(n.LESS);break;case Ca:n.depthFunc(n.LEQUAL);break;case Fc:n.depthFunc(n.EQUAL);break;case Uc:n.depthFunc(n.GEQUAL);break;case zc:n.depthFunc(n.GREATER);break;case Bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Me}},setLocked:function(Me){U=Me},setClear:function(Me){be!==Me&&(be=Me,ne&&(Me=1-Me),n.clearDepth(Me))},reset:function(){U=!1,he=null,me=null,be=null,ne=!1}}}function r(){let U=!1,ne=null,he=null,me=null,be=null,Me=null,$e=null,ue=null,at=null;return{setTest:function(Be){U||(Be?ge(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Be){ne!==Be&&!U&&(n.stencilMask(Be),ne=Be)},setFunc:function(Be,we,lt){(he!==Be||me!==we||be!==lt)&&(n.stencilFunc(Be,we,lt),he=Be,me=we,be=lt)},setOp:function(Be,we,lt){(Me!==Be||$e!==we||ue!==lt)&&(n.stencilOp(Be,we,lt),Me=Be,$e=we,ue=lt)},setLocked:function(Be){U=Be},setClear:function(Be){at!==Be&&(n.clearStencil(Be),at=Be)},reset:function(){U=!1,ne=null,he=null,me=null,be=null,Me=null,$e=null,ue=null,at=null}}}let s=new t,a=new i,o=new r,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,g=[],M=null,x=!1,m=null,_=null,S=null,v=null,T=null,w=null,f=null,y=new Ze(0,0,0),A=0,I=!1,L=null,P=null,E=null,F=null,O=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(D)[1]),q=ie>=1):D.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),q=ie>=2);let k=null,Q={},le=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),ee=new Ct().fromArray(le),oe=new Ct().fromArray(Pe);function ye(U,ne,he,me){let be=new Uint8Array(4),Me=n.createTexture();n.bindTexture(U,Me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<he;$e++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ne+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Me}let Fe={};Fe[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Ca),xt(!1),An(Ed),ge(n.CULL_FACE),gt(Vs);function ge(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function Le(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function wt(U,ne){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ne&&u[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),u[n.DRAW_FRAMEBUFFER]=ne,u[n.READ_FRAMEBUFFER]=ne,!0):u[U]===ne?!1:(n.bindFramebuffer(U,ne),u[U]=ne,!0)}function Ue(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function it(U,ne){let he=g,me=!1;if(U){he=p.get(ne),he===void 0&&(he=[],p.set(ne,he));let be=U.textures;if(he.length!==be.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,$e=be.length;Me<$e;Me++)he[Me]=n.COLOR_ATTACHMENT0+Me;he.length=be.length,me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,me=!0);me&&n.drawBuffers(he)}function Ce(U){return M!==U?(n.useProgram(U),M=U,!0):!1}let tt={[Ws]:n.FUNC_ADD,[P0]:n.FUNC_SUBTRACT,[L0]:n.FUNC_REVERSE_SUBTRACT};tt[D0]=n.MIN,tt[N0]=n.MAX;let Tt={[F0]:n.ZERO,[U0]:n.ONE,[z0]:n.SRC_COLOR,[Id]:n.SRC_ALPHA,[V0]:n.SRC_ALPHA_SATURATE,[H0]:n.DST_COLOR,[k0]:n.DST_ALPHA,[B0]:n.ONE_MINUS_SRC_COLOR,[Pd]:n.ONE_MINUS_SRC_ALPHA,[G0]:n.ONE_MINUS_DST_COLOR,[O0]:n.ONE_MINUS_DST_ALPHA,[W0]:n.CONSTANT_COLOR,[X0]:n.ONE_MINUS_CONSTANT_COLOR,[q0]:n.CONSTANT_ALPHA,[K0]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(U,ne,he,me,be,Me,$e,ue,at,Be){if(U===Vs){x===!0&&(Le(n.BLEND),x=!1);return}if(x===!1&&(ge(n.BLEND),x=!0),U!==I0){if(U!==m||Be!==I){if((_!==Ws||T!==Ws)&&(n.blendEquation(n.FUNC_ADD),_=Ws,T=Ws),Be)switch(U){case eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",U);break}else switch(U){case eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rd:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",U);break}S=null,v=null,w=null,f=null,y.set(0,0,0),A=0,m=U,I=Be}return}be=be||ne,Me=Me||he,$e=$e||me,(ne!==_||be!==T)&&(n.blendEquationSeparate(tt[ne],tt[be]),_=ne,T=be),(he!==S||me!==v||Me!==w||$e!==f)&&(n.blendFuncSeparate(Tt[he],Tt[me],Tt[Me],Tt[$e]),S=he,v=me,w=Me,f=$e),(ue.equals(y)===!1||at!==A)&&(n.blendColor(ue.r,ue.g,ue.b,at),y.copy(ue),A=at),m=U,I=!1}function Oe(U,ne){U.side===tn?Le(n.CULL_FACE):ge(n.CULL_FACE);let he=U.side===Hn;ne&&(he=!he),xt(he),U.blending===eo&&U.transparent===!1?gt(Vs):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(U){L!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),L=U)}function An(U){U!==E0?(ge(n.CULL_FACE),U!==P&&(U===Ed?n.cullFace(n.BACK):U===R0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),P=U}function Dt(U){U!==E&&(q&&n.lineWidth(U),E=U)}function Zt(U,ne,he){U?(ge(n.POLYGON_OFFSET_FILL),(F!==ne||O!==he)&&(F=ne,O=he,a.getReversed()&&(ne=-ne,he=-he),n.polygonOffset(ne,he))):Le(n.POLYGON_OFFSET_FILL)}function rn(U){U?ge(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function on(U){U===void 0&&(U=n.TEXTURE0+H-1),k!==U&&(n.activeTexture(U),k=U)}function W(U,ne,he){he===void 0&&(k===null?he=n.TEXTURE0+H-1:he=k);let me=Q[he];me===void 0&&(me={type:void 0,texture:void 0},Q[he]=me),(me.type!==U||me.texture!==ne)&&(k!==he&&(n.activeTexture(he),k=he),n.bindTexture(U,ne||Fe[U]),me.type=U,me.texture=ne)}function vn(){let U=Q[k];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(U){Ye("WebGLState:",U)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(U){Ye("WebGLState:",U)}}function pe(){try{n.texSubImage2D(...arguments)}catch(U){Ye("WebGLState:",U)}}function N(){try{n.texSubImage3D(...arguments)}catch(U){Ye("WebGLState:",U)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Ye("WebGLState:",U)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Ye("WebGLState:",U)}}function R(){try{n.texStorage2D(...arguments)}catch(U){Ye("WebGLState:",U)}}function b(){try{n.texStorage3D(...arguments)}catch(U){Ye("WebGLState:",U)}}function z(){try{n.texImage2D(...arguments)}catch(U){Ye("WebGLState:",U)}}function K(){try{n.texImage3D(...arguments)}catch(U){Ye("WebGLState:",U)}}function Y(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function re(U,ne){d[U]!==ne&&(n.pixelStorei(U,ne),d[U]=ne)}function se(U){ee.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function j(U){oe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function $(U,ne){let he=h.get(ne);he===void 0&&(he=new WeakMap,h.set(ne,he));let me=he.get(U);me===void 0&&(me=n.getUniformBlockIndex(ne,U.name),n.uniformBlockBinding(ne,me,me),he.set(U,me))}function fe(U,ne,he){let be=h.get(ne).get(U);l[be]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,he),l[be]=he)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},k=null,Q={},u={},l={},p=new WeakMap,g=[],M=null,x=!1,m=null,_=null,S=null,v=null,T=null,w=null,f=null,y=new Ze(0,0,0),A=0,I=!1,L=null,P=null,E=null,F=null,O=null,ee.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Le,bindFramebuffer:wt,getBoundFramebuffer:Ue,drawBuffers:it,useProgram:Ce,setBlending:gt,setMaterial:Oe,setFlipSided:xt,setCullFace:An,setLineWidth:Dt,setPolygonOffset:Zt,setScissorTest:rn,activeTexture:on,bindTexture:W,unbindTexture:vn,compressedTexImage2D:Ut,compressedTexImage3D:rt,texImage2D:z,texImage3D:K,pixelStorei:re,getParameter:Y,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:R,texStorage3D:b,texSubImage2D:pe,texSubImage3D:N,compressedTexSubImage2D:G,compressedTexSubImage3D:ae,scissor:se,viewport:j,reset:Se}}function sv(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new qe,c=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,M=new FinalizationRegistry(R=>g.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return x?new OffscreenCanvas(R,b):Pa("canvas")}function _(R,b,z){let K=1,Y=ae(R);if((Y.width>z||Y.height>z)&&(K=z/Math.max(Y.width,Y.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let re=Math.floor(K*Y.width),se=Math.floor(K*Y.height);u===void 0&&(u=m(re,se));let j=b?m(re,se):u;return j.width=re,j.height=se,j.getContext("2d").drawImage(R,0,0,re,se),Xe("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+re+"x"+se+")."),j}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),R;return R}function S(R){return R.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,z,K,Y,re=!1){if(R!==null){if(n[R]!==void 0)return n[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se;K&&(se=e.get("EXT_texture_norm16"),se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&se&&(j=se.R16_EXT),z===n.SHORT&&se&&(j=se.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),b===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&se&&(j=se.RG16_EXT),z===n.SHORT&&se&&(j=se.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&se&&(j=se.RGB16_EXT),z===n.SHORT&&se&&(j=se.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let $=re?Wo:bt.getTransfer(Y);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=$===Nt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&se&&(j=se.RGBA16_EXT),z===n.SHORT&&se&&(j=se.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function f(R,b){let z;return R?b===null||b===ar||b===Xs?z=n.DEPTH24_STENCIL8:b===$n?z=n.DEPTH32F_STENCIL8:b===to&&(z=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ar||b===Xs?z=n.DEPTH_COMPONENT24:b===$n?z=n.DEPTH_COMPONENT32F:b===to&&(z=n.DEPTH_COMPONENT16),z}function y(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),M.register(R,b,b)}function I(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),M.unregister(b))}function L(R){E(R.target)}function P(R){F(R.target)}function E(R){R.removeEventListener("dispose",L),I(R),H(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function F(R){R.removeEventListener("dispose",P),I(R),ie(R)}function O(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):E(b))}g.clear(),d.clear()}function H(R){let b=i.get(R);if(b.__webglInit===void 0)return;let z=R.source,K=p.get(z);if(K){let Y=K[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&q(R),Object.keys(K).length===0&&p.delete(z)}i.remove(R)}function q(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let z=R.source,K=p.get(z);delete K[b.__cacheKey],a.memory.textures--}function ie(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&E(z),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let re=0;re<b.__webglFramebuffer[Y].length;re++)n.deleteFramebuffer(b.__webglFramebuffer[Y][re]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let K=R.textures;for(let Y=0,re=K.length;Y<re;Y++){let se=i.get(K[Y]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),i.remove(K[Y])}i.remove(R)}let D=0;function k(){D=0}function Q(){return D}function le(R){D=R}function Pe(){let R=D;return R>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,R}function ee(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function oe(R,b){let z=i.get(R);if(R.isVideoTexture&&N(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let K=R.image;if(K===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function ye(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){gt(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Fe(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){gt(z,R,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function ge(R,b){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Oe(z,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let Le={[Or]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},wt={[jt]:n.NEAREST,[oh]:n.NEAREST_MIPMAP_NEAREST,[ml]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[$0]:n.LINEAR_MIPMAP_NEAREST,[Vr]:n.LINEAR_MIPMAP_LINEAR},Ue={[t1]:n.NEVER,[Yd]:n.ALWAYS,[n1]:n.LESS,[qd]:n.LEQUAL,[i1]:n.EQUAL,[Kd]:n.GEQUAL,[r1]:n.GREATER,[s1]:n.NOTEQUAL};function it(R,b){let z=b.magFilter,K=b.minFilter;if(b.type===$n&&b.format!==Tr&&b.format!==Ir&&e.has("OES_texture_float_linear")===!1&&((z!==jt||K!==jt&&K!==oh)&&wr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=jt,K=K!==jt&&K!==kn&&b.mipmaps.length>0?oh:jt),n.texParameteri(R,n.TEXTURE_WRAP_S,Le[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Le[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Le[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,wt[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,wt[K]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt||b.minFilter!==ml&&b.minFilter!==Vr||b.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),A(b));let K=b.source,Y=p.get(K);Y===void 0&&(Y={},p.set(K,Y));let re=ee(b);if(re!==R.__cacheKey){Y[re]===void 0&&(Y[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Y[re].usedTimes++;let se=Y[R.__cacheKey];se!==void 0&&(Y[R.__cacheKey].usedTimes--,se.usedTimes===0&&q(b)),R.__cacheKey=re,R.__webglTexture=Y[re].texture}return z}function tt(R,b,z){return Math.floor(Math.floor(R/z)/b)}function Tt(R,b,z,K){let re=R.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,K,b.data);else{re.sort((Se,U)=>Se.start-U.start);let se=0;for(let Se=1;Se<re.length;Se++){let U=re[se],ne=re[Se],he=U.start+U.count,me=tt(ne.start,b.width,4),be=tt(U.start,b.width,4);ne.start<=he+1&&me===be&&tt(ne.start+ne.count-1,b.width,4)===me?U.count=Math.max(U.count,ne.start+ne.count-U.start):(++se,re[se]=ne)}re.length=se+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Se=0,U=re.length;Se<U;Se++){let ne=re[Se],he=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),be=he%b.width,Me=Math.floor(he/b.width),$e=me,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,be,Me,$e,ue,z,K,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function gt(R,b,z){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);let Y=Ce(R,b),re=b.source;t.bindTexture(K,R.__webglTexture,n.TEXTURE0+z);let se=i.get(re);if(re.version!==se.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=bt.getPrimaries(bt.workingColorSpace),at=b.colorSpace===lr?null:bt.getPrimaries(b.colorSpace),Be=b.colorSpace===lr||ue===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let $=_(b.image,!1,r.maxTextureSize);$=G(b,$);let fe=s.convert(b.format,b.colorSpace),Se=s.convert(b.type),U=w(b.internalFormat,fe,Se,b.normalized,b.colorSpace,b.isVideoTexture);it(K,b);let ne,he=b.mipmaps,me=b.isVideoTexture!==!0,be=se.__version===void 0||Y===!0,Me=re.dataReady,$e=y(b,$);if(b.isDepthTexture)U=f(b.format===Ir,b.type),be&&(me?t.texStorage2D(n.TEXTURE_2D,1,U,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,U,$.width,$.height,0,fe,Se,null));else if(b.isDataTexture)if(he.length>0){me&&be&&t.texStorage2D(n.TEXTURE_2D,$e,U,he[0].width,he[0].height);for(let ue=0,at=he.length;ue<at;ue++)ne=he[ue],me?Me&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,Se,ne.data):t.texImage2D(n.TEXTURE_2D,ue,U,ne.width,ne.height,0,fe,Se,ne.data);b.generateMipmaps=!1}else me?(be&&t.texStorage2D(n.TEXTURE_2D,$e,U,$.width,$.height),Me&&Tt(b,$,fe,Se)):t.texImage2D(n.TEXTURE_2D,0,U,$.width,$.height,0,fe,Se,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,U,he[0].width,he[0].height,$.depth);for(let ue=0,at=he.length;ue<at;ue++)if(ne=he[ue],b.format!==Ui)if(fe!==null)if(me){if(Me)if(b.layerUpdates.size>0){let Be=sf(ne.width,ne.height,b.format,b.type);for(let we of b.layerUpdates){let lt=ne.data.subarray(we*Be/ne.data.BYTES_PER_ELEMENT,(we+1)*Be/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,we,ne.width,ne.height,1,fe,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,$.depth,fe,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,U,ne.width,ne.height,$.depth,0,ne.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,$.depth,fe,Se,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,U,ne.width,ne.height,$.depth,0,fe,Se,ne.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&be&&t.texStorage2D(n.TEXTURE_2D,$e,U,he[0].width,he[0].height);for(let ue=0,at=he.length;ue<at;ue++)ne=he[ue],b.format!==Ui?fe!==null?me?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,U,ne.width,ne.height,0,ne.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Me&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,Se,ne.data):t.texImage2D(n.TEXTURE_2D,ue,U,ne.width,ne.height,0,fe,Se,ne.data)}else if(b.isDataArrayTexture)if(me){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,U,$.width,$.height,$.depth),Me)if(b.layerUpdates.size>0){let ue=sf($.width,$.height,b.format,b.type);for(let at of b.layerUpdates){let Be=$.data.subarray(at*ue/$.data.BYTES_PER_ELEMENT,(at+1)*ue/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,$.width,$.height,1,fe,Se,Be)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Se,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,$.width,$.height,$.depth,0,fe,Se,$.data);else if(b.isData3DTexture)me?(be&&t.texStorage3D(n.TEXTURE_3D,$e,U,$.width,$.height,$.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Se,$.data)):t.texImage3D(n.TEXTURE_3D,0,U,$.width,$.height,$.depth,0,fe,Se,$.data);else if(b.isFramebufferTexture){if(be)if(me)t.texStorage2D(n.TEXTURE_2D,$e,U,$.width,$.height);else{let ue=$.width,at=$.height;for(let Be=0;Be<$e;Be++)t.texImage2D(n.TEXTURE_2D,Be,U,ue,at,0,fe,Se,null),ue>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ue){ue.appendChild($),d.add(b),ue.onpaint=lt=>{let yn=lt.changedElements;for(let Ji of d)yn.includes(Ji.image)&&(Ji.needsUpdate=!0)},ue.requestPaint();return}let at;try{at=ue.getElementImageDefaultSize($)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ue.requestPaint();return}let Be=Math.ceil(at.width),we=Math.ceil(at.height);if(Be===0||we===0)return;(be||R.__width!==Be||R.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,we,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Be,R.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Be,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&be){let ue=ae(he[0]);t.texStorage2D(n.TEXTURE_2D,$e,U,ue.width,ue.height)}for(let ue=0,at=he.length;ue<at;ue++)ne=he[ue],me?Me&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,fe,Se,ne):t.texImage2D(n.TEXTURE_2D,ue,U,fe,Se,ne);b.generateMipmaps=!1}else if(me){if(be){let ue=ae($);t.texStorage2D(n.TEXTURE_2D,$e,U,ue.width,ue.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Se,$)}else t.texImage2D(n.TEXTURE_2D,0,U,fe,Se,$);S(b)&&b.mipmapsAutoUpdate===!0&&v(K),se.__version=re.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Oe(R,b,z){if(b.image.length!==6)return;let K=Ce(R,b),Y=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let re=i.get(Y);if(Y.version!==re.__version||K===!0){t.activeTexture(n.TEXTURE0+z);let se=bt.getPrimaries(bt.workingColorSpace),j=b.colorSpace===lr?null:bt.getPrimaries(b.colorSpace),$=b.colorSpace===lr||se===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,Se=b.image[0]&&b.image[0].isDataTexture,U=[];for(let we=0;we<6;we++)!fe&&!Se?U[we]=_(b.image[we],!0,r.maxCubemapSize):U[we]=Se?b.image[we].image:b.image[we],U[we]=G(b,U[we]);let ne=U[0],he=s.convert(b.format,b.colorSpace),me=s.convert(b.type),be=w(b.internalFormat,he,me,b.normalized,b.colorSpace),Me=b.isVideoTexture!==!0,$e=re.__version===void 0||K===!0,ue=Y.dataReady,at=y(b,ne);it(n.TEXTURE_CUBE_MAP,b);let Be;if(b.isDepthTexture){if(be=f(b.format===Ir,b.type),$e)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,ne.width,ne.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,ne.width,ne.height,0,he,me,null)}else if(fe){Me&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,be,ne.width,ne.height);for(let we=0;we<6;we++){Be=U[we].mipmaps;for(let lt=0;lt<Be.length;lt++){let yn=Be[lt];b.format!==Ui?he!==null?Me?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,yn.width,yn.height,he,yn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,be,yn.width,yn.height,0,yn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,yn.width,yn.height,he,me,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,be,yn.width,yn.height,0,he,me,yn.data)}}}else{if(Be=b.mipmaps,Me&&$e){Be.length>0&&at++;let we=ae(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,be,we.width,we.height)}for(let we=0;we<6;we++)if(Se){Me?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,U[we].width,U[we].height,he,me,U[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,U[we].width,U[we].height,0,he,me,U[we].data);for(let lt=0;lt<Be.length;lt++){let Ji=Be[lt].image[we].image;Me?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,Ji.width,Ji.height,he,me,Ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,be,Ji.width,Ji.height,0,he,me,Ji.data)}}else{Me?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,he,me,U[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,he,me,U[we]);for(let lt=0;lt<Be.length;lt++){let yn=Be[lt];Me?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,he,me,yn.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,be,he,me,yn.image[we])}}}S(b)&&b.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),re.__version=Y.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function xt(R,b,z,K,Y,re){let se=s.convert(z.format,z.colorSpace),j=s.convert(z.type),$=w(z.internalFormat,se,j,z.normalized,z.colorSpace),fe=i.get(b),Se=i.get(z);if(Se.__renderTarget=b,!fe.__hasExternalTextures){let U=Math.max(1,b.width>>re),ne=Math.max(1,b.height>>re);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,re,$,U,ne,b.depth,0,se,j,null):t.texImage2D(Y,re,$,U,ne,0,se,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Y,Se.__webglTexture,0,rt(b)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Y,Se.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(R,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let K=b.depthTexture,Y=K&&K.isDepthTexture?K.type:null,re=f(b.stencilBuffer,Y),se=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(b),re,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(b),re,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,re,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,R)}else{let K=b.textures;for(let Y=0;Y<K.length;Y++){let re=K[Y],se=s.convert(re.format,re.colorSpace),j=s.convert(re.type),$=w(re.internalFormat,se,j,re.normalized,re.colorSpace);pe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(b),$,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(b),$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(R,b,z){let K=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(b.depthTexture);Y.__renderTarget=b;let re=K?b.depthTexture.image[0]:b.depthTexture.image;(!Y.__webglTexture||re.width!==b.width||re.height!==b.height)&&(re.width=b.width,re.height=b.height,b.depthTexture.needsUpdate=!0),K?ge(b.depthTexture,0):oe(b.depthTexture,0);let se=Y.__webglTexture,j=rt(b),$=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,fe=b.depthTexture.format===Ir?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Tr)pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,$,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,$,se,0);else if(b.depthTexture.format===Ir)pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,$,se,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,fe,$,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(R){let b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Y)};K.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let K=0;K<6;K++)Dt(b.__webglFramebuffer[K],R,K);else R.texture.mipmaps.length>0?Dt(b.__webglFramebuffer[0],R,0):Dt(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),An(b.__webglDepthbuffer[K],R,!1);else{let Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,re)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),An(b.__webglDepthbuffer,R,!1);else{let Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(R,b,z){let K=i.get(R);b!==void 0&&xt(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Zt(R)}function on(R){let b=R.texture,z=i.get(R),K=i.get(b);R.addEventListener("dispose",P),A(R);let Y=R.textures,re=R.isWebGLCubeRenderTarget===!0,se=Y.length>1;if(se||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,a.memory.textures++),re){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let $=0;$<b.mipmaps.length;$++)z.__webglFramebuffer[j][$]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(se)for(let j=0,$=Y.length;j<$;j++){let fe=i.get(Y[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<Y.length;j++){let $=Y[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let fe=s.convert($.format,$.colorSpace),Se=s.convert($.type),U=w($.internalFormat,fe,Se,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),ne=rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,U,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),An(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),it(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)xt(z.__webglFramebuffer[j][$],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else xt(z.__webglFramebuffer[j],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(b)?v(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(se){for(let j=0,$=Y.length;j<$;j++){let fe=Y[j],Se=i.get(fe),U=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Se.__webglTexture),it(U,fe),xt(z.__webglFramebuffer,R,fe,n.COLOR_ATTACHMENT0+j,U,0),S(fe)&&v(U)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,K.__webglTexture),it(j,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)xt(z.__webglFramebuffer[$],R,b,n.COLOR_ATTACHMENT0,j,$);else xt(z.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,j,0);S(b)?v(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Zt(R)}function W(R){let b=R.textures;for(let z=0,K=b.length;z<K;z++){let Y=b[z];if(S(Y)&&Y.mipmapsAutoUpdate===!0){let re=T(R),se=i.get(Y).__webglTexture;t.bindTexture(re,se),v(re),t.unbindTexture()}}}let vn=[];function Ut(R){if(R.samples>0){if(pe(R)===!1){let b=R.textures,z=R.width,K=R.height,Y=n.COLOR_BUFFER_BIT,re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(R),j=b.length>1;if(j)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let Se=i.get(b[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,z,K,0,0,z,K,Y,n.NEAREST),l===!0&&(vn.length=0,vn.push(n.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&vn.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let Se=i.get(b[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function rt(R){return Math.min(r.maxSamples,R.samples)}function pe(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function N(R){let b=a.render.frame;c.get(R)!==b&&(c.set(R,b),R.update())}function G(R,b){let z=R.colorSpace,K=R.format,Y=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Vo&&z!==lr&&(bt.getTransfer(z)===Nt?(K!==Ui||Y!==ci)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",z)),b}function ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Pe,this.resetTextureUnits=k,this.getTextureUnits=Q,this.setTextureUnits=le,this.setTexture2D=oe,this.setTexture2DArray=ye,this.setTexture3D=Fe,this.setTextureCube=ge,this.rebindTextures=rn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=pe,this.dispose=O}function av(n,e){function t(i,r=lr){let s,a=bt.getTransfer(r);if(i===ci)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Od)return n.BYTE;if(i===Hd)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===Wd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===Ui)return n.RGBA;if(i===Tr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===dh)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===gl||i===xl||i===_l||i===vl)if(a===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mh||i===gh||i===xh||i===_h)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===mh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===yh||i===bh||i===Sh||i===Mh||i===yl||i===wh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vh||i===yh)return a===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sh)return s.COMPRESSED_R11_EAC;if(i===Mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===yl)return s.COMPRESSED_RG11_EAC;if(i===wh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===Ah||i===Eh||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Dh||i===Nh||i===Fh||i===Uh||i===zh||i===Bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Th)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ph)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kh||i===Oh||i===Hh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===kh)return a===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===Vh||i===bl||i===Wh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function hv(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,tf(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,_,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),d(x,m)):m.isMeshPhongMaterial?(s(x,m),c(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,v)):m.isMeshMatcapMaterial?(s(x,m),g(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),M(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,S):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Hn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Hn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,v=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(X1),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=S*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,_){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){let _=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uv(n,e,t,i){let r={},s={};function a(_,S){let v=S.program;i.uniformBlockBinding(_,v,r[_.id])}function o(_,S){let v=r[_.id];v===void 0&&(g(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",x));let T=S.program;i.updateUBOMapping(_,T);let w=e.render.frame;s[_.id]!==w&&(h(_),s[_.id]=w)}function l(_){let S=n.createBuffer(),v=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function h(_){let S=r[_.id],v=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,f=v.length;w<f;w++){let y=v[w];if(Array.isArray(y))for(let A=0,I=y.length;A<I;A++)c(y[A],w,A,T);else c(y,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,S,v,T){if(u(_,S,v,T)===!0){let w=_.__offset,f=_.value;if(Array.isArray(f)){let y=0;for(let A=0;A<f.length;A++){let I=f[A],L=M(I,!0);d(I,_.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function u(_,S,v,T){let w=_.value,f=S+"_"+v;if(Array.isArray(w)){T[f]===void 0&&(T[f]=[]);let y=T[f],A=!1;for(let I=0;I<w.length;I++)p(w[I],y,I)===!0&&(A=!0);return A}return p(w,T,f)}function p(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let T=S[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let S=_.uniforms,v=0,T=16;for(let f=0,y=S.length;f<y;f++){let A=Array.isArray(S[f])?S[f]:[S[f]];for(let I=0,L=A.length;I<L;I++){let P=A[I],E=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(S[f])||Array.isArray(P.value),O=v;for(let q=0,ie=E.length;q<ie;q++){let D=E[q],k=M(D,F),Q=v%T,le=Q%k.boundary,Pe=Q+le;v+=le,Pe!==0&&T-Pe<k.storage&&(v+=T-Pe),q===0&&(O=v),v+=k.storage}let H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((v-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let w=v%T;return w>0&&(v+=T-w),_.__size=v,_.__cache={},this}function M(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(_){let S=_.target;S.removeEventListener("dispose",x),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}function fv(){return Pr===null&&(Pr=new as(dv,16,16,ps,or),Pr.name="DFG_LUT",Pr.minFilter=kn,Pr.magFilter=kn,Pr.wrapS=Mr,Pr.wrapT=Mr,Pr.generateMipmaps=!1,Pr.needsUpdate=!0),Pr}var E2,R2,C2,I2,P2,L2,D2,N2,F2,U2,z2,B2,k2,O2,H2,G2,V2,W2,X2,q2,K2,Y2,Z2,J2,$2,j2,Q2,e3,t3,n3,i3,r3,s3,a3,o3,l3,c3,h3,u3,d3,f3,p3,m3,g3,x3,_3,v3,y3,b3,S3,M3,w3,T3,A3,E3,R3,C3,I3,P3,L3,D3,N3,F3,U3,z3,B3,k3,O3,H3,G3,V3,W3,X3,q3,K3,Y3,Z3,J3,$3,j3,Q3,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,vx,yx,bx,Sx,Mx,wx,Tx,Ax,Ex,Rx,Cx,Ix,Px,Lx,Dx,Nx,Fx,Ux,zx,Bx,kx,Ox,Hx,Gx,Vx,Wx,Xx,qx,Kx,Yx,Zx,Jx,$x,jx,Qx,e_,t_,n_,i_,r_,s_,ht,Al,Zh,a_,g1,o_,cf,Te,Lr,Kh,c_,U1,x1,m_,g_,z1,B1,x_,__,v_,$h,I_,k1,O1,H1,G1,V1,W1,_1,v1,y1,b1,S1,hf,uf,df,of,no,v4,y4,T1,w4,Yh,I4,L4,N4,U4,B4,H4,pf,mf,Z4,Q4,ev,tv,nv,N1,wl,lf,ov,lv,gf,xf,cv,X1,dv,Pr,jh,so=ai(()=>{af();af();E2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,N2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,U2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,O2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,H2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,j2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n3="gl_FragColor = linearToOutputTexel( gl_FragColor );",i3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,s3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,T3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,C3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,J3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ux=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:E2,alphahash_pars_fragment:R2,alphamap_fragment:C2,alphamap_pars_fragment:I2,alphatest_fragment:P2,alphatest_pars_fragment:L2,aomap_fragment:D2,aomap_pars_fragment:N2,batching_pars_vertex:F2,batching_vertex:U2,begin_vertex:z2,beginnormal_vertex:B2,bsdfs:k2,iridescence_fragment:O2,bumpmap_pars_fragment:H2,clipping_planes_fragment:G2,clipping_planes_pars_fragment:V2,clipping_planes_pars_vertex:W2,clipping_planes_vertex:X2,color_fragment:q2,color_pars_fragment:K2,color_pars_vertex:Y2,color_vertex:Z2,common:J2,defaultnormal_vertex:$2,displacementmap_pars_vertex:j2,displacementmap_vertex:Q2,emissivemap_fragment:e3,emissivemap_pars_fragment:t3,colorspace_fragment:n3,colorspace_pars_fragment:i3,envmap_fragment:r3,envmap_common_pars_fragment:s3,envmap_pars_fragment:a3,envmap_pars_vertex:o3,envmap_physical_pars_fragment:_3,envmap_vertex:l3,fog_vertex:c3,fog_pars_vertex:h3,fog_fragment:u3,fog_pars_fragment:d3,gradientmap_pars_fragment:f3,lightmap_pars_fragment:p3,lights_lambert_fragment:m3,lights_lambert_pars_fragment:g3,lights_pars_begin:x3,lights_toon_fragment:v3,lights_toon_pars_fragment:y3,lights_phong_fragment:b3,lights_phong_pars_fragment:S3,lights_physical_fragment:M3,lights_physical_pars_fragment:w3,lights_fragment_begin:T3,lights_fragment_maps:A3,lights_fragment_end:E3,lightprobes_pars_fragment:R3,logdepthbuf_fragment:C3,logdepthbuf_pars_fragment:I3,logdepthbuf_pars_vertex:P3,logdepthbuf_vertex:L3,map_fragment:D3,map_pars_fragment:N3,map_particle_fragment:F3,map_particle_pars_fragment:U3,metalnessmap_fragment:z3,metalnessmap_pars_fragment:B3,morphinstance_vertex:k3,morphcolor_vertex:O3,morphnormal_vertex:H3,morphtarget_pars_vertex:G3,morphtarget_vertex:V3,normal_fragment_begin:W3,normal_fragment_maps:X3,normal_pars_fragment:q3,normal_pars_vertex:K3,normal_vertex:Y3,normalmap_pars_fragment:Z3,clearcoat_normal_fragment_begin:J3,clearcoat_normal_fragment_maps:$3,clearcoat_pars_fragment:j3,iridescence_pars_fragment:Q3,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:rx,dithering_pars_fragment:sx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:_x,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:bx,uv_pars_fragment:Sx,uv_pars_vertex:Mx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ax,background_frag:Ex,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Ix,cube_frag:Px,depth_vert:Lx,depth_frag:Dx,distance_vert:Nx,distance_frag:Fx,equirect_vert:Ux,equirect_frag:zx,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:Ox,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Kx,meshphong_vert:Yx,meshphong_frag:Zx,meshphysical_vert:Jx,meshphysical_frag:$x,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:e_,points_frag:t_,shadow_vert:n_,shadow_frag:i_,sprite_vert:r_,sprite_frag:s_},Al=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Fi(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Vs});s.uniforms.tEquirect.value=t;let a=new Qt(r,s),o=t.minFilter;return t.minFilter===Vr&&(t.minFilter=kn),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Zh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ja(1,10,null),this._boxMesh=new Qt(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Gr||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=m1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};a_=256,g1=256,o_=512,cf=class{constructor(e){this._cubeMapGenerator=new Zh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ml(6/s),16),a_),o=Math.min(2*a,g1),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(s*s-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Jh(a,!1,!1),i.texture.minFilter=kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=l_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Gr||e.mapping===fs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ml(r),g1),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Lr={basic:{uniforms:jn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:jn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:jn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:jn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:jn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:jn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:jn([Te.points,Te.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:jn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:jn([Te.common,Te.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:jn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:jn([Te.sprite,Te.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:jn([Te.common,Te.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:jn([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Lr.physical={uniforms:jn([Lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};Kh={r:0,b:0,g:0},c_=new ot,U1=new et;U1.set(-1,0,0,0,1,0,0,0,1);x1=256,m_=3,g_=20,z1=256,B1=16,x_=3,__=new X,v_=new Ze,$h=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=__}=s,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(v_));let x=new ja(i,r,c);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x1,Ml(e))}_fromTexture(e,t){e.mapping===Gr||e.mapping===fs?this._setSize(e.image.length===0?x1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Jh(e,!1,!1),i=Math.log2(e)-m_;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=b_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/B1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-x_)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(z1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=S_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};I_={[Ld]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Nd]:"CINEON_TONE_MAPPING",[Fd]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Ud]:"CUSTOM_TONE_MAPPING"};k1=new Jn,O1=new Hr(1,1),H1=new Qo(1),G1=new qo,V1=new Vc,W1=new $o,_1=[],v1=[],y1=new Float32Array(16),b1=new Float32Array(9),S1=new Float32Array(4);hf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}},uf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x4(t.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_4(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};v4=37297,y4=0;T1=new et;w4={[Ld]:"Linear",[Dd]:"Reinhard",[Nd]:"Cineon",[Fd]:"ACESFilmic",[zd]:"AgX",[Bd]:"Neutral",[Ud]:"Custom"};Yh=new X;I4=/^[ \t]*#include +<([\w\d./]+)>/gm;L4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;N4={[Gs]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};U4={[fs]:"ENVMAP_MODE_REFRACTION"};B4={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Y0]:"ENVMAP_BLENDING_MIX",[Z0]:"ENVMAP_BLENDING_ADD"};H4=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mf(e),t.set(e,i)),i}},mf=class{constructor(e){this.id=H4++,this.code=e,this.usedTimes=0}};Z4=0;Q4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],nv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],N1=new ot,wl=new X,lf=new X;ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new li({vertexShader:ov,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Ar{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,p=null,g=null,M=typeof XRWebGLBinding<"u",x=new gf,m={},_=t.getContextAttributes(),S=null,v=null,T=[],w=[],f=new qe,y=null,A=null,I=new Zn;I.viewport=new Ct;let L=new Zn;L.viewport=new Ct;let P=[I,L],E=new sh,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=T[ee];return oe===void 0&&(oe=new Ua,T[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=T[ee];return oe===void 0&&(oe=new Ua,T[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=T[ee];return oe===void 0&&(oe=new Ua,T[ee]=oe),oe.getHandSpace()};function H(ee){let oe=w.indexOf(ee.inputSource);if(oe===-1)return;let ye=T[oe];ye!==void 0&&(ye.update(ee.inputSource,ee.frame,h||a),ye.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<T.length;ee++){let oe=w[ee];oe!==null&&(w[ee]=null,T[ee].disconnect(oe))}F=null,O=null,x.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(S),p=null,u=null,d=null,r=null,v=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(f.width,f.height,!1),A!==null){let ee=A.camera;ee.fov=A.fov,ee.zoom=A.zoom,ee.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Fe=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Ir:Tr,Fe=_.stencil?Xs:ar);let Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new ni(u.textureWidth,u.textureHeight,{format:Ui,type:ci,depthTexture:new Hr(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ni(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(ee){for(let oe=0;oe<ee.removed.length;oe++){let ye=ee.removed[oe],Fe=w.indexOf(ye);Fe>=0&&(w[Fe]=null,T[Fe].disconnect(ye))}for(let oe=0;oe<ee.added.length;oe++){let ye=ee.added[oe],Fe=w.indexOf(ye);if(Fe===-1){for(let Le=0;Le<T.length;Le++)if(Le>=w.length){w.push(ye),Fe=Le;break}else if(w[Le]===null){w[Le]=ye,Fe=Le;break}if(Fe===-1)break}let ge=T[Fe];ge&&ge.connect(ye)}}function D(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let oe=ee.near,ye=ee.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),E.near=L.near=I.near=oe,E.far=L.far=I.far=ye,(F!==E.near||O!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),F=E.near,O=E.far),E.layers.mask=ee.layers.mask|6,I.layers.mask=E.layers.mask&-5,L.layers.mask=E.layers.mask&-3;let Fe=ee.parent,ge=E.cameras;D(E,Fe);for(let Le=0;Le<ge.length;Le++)D(ge[Le],Fe);E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&ee.isPerspectiveCamera&&(A={camera:ee,fov:ee.fov,zoom:ee.zoom}),k(ee,E,Fe)};function k(ee,oe,ye){ye===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(ye.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Da*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(ee){return m[ee]};let Q=null;function le(ee,oe){if(c=oe.getViewerPose(h||a),g=oe,c!==null){let ye=c.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Fe=!1;ye.length!==E.cameras.length&&(E.cameras.length=0,Fe=!0);for(let Ue=0;Ue<ye.length;Ue++){let it=ye[Ue],Ce=null;if(p!==null)Ce=p.getViewport(it);else{let Tt=d.getViewSubImage(u,it);Ce=Tt.viewport,Ue===0&&(e.setRenderTargetTextures(v,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(v))}let tt=P[Ue];tt===void 0&&(tt=new Zn,tt.layers.enable(Ue),tt.viewport=new Ct,P[Ue]=tt),tt.matrix.fromArray(it.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(it.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Ue===0&&(E.matrix.copy(tt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Fe===!0&&E.cameras.push(tt)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let Ue=d.getDepthInformation(ye[0]);Ue&&Ue.isValid&&Ue.texture&&x.init(Ue,r.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let Ue=0;Ue<ye.length;Ue++){let it=ye[Ue].camera;if(it){let Ce=m[it];Ce||(Ce=new el,m[it]=Ce);let tt=d.getCameraImage(it);Ce.sourceTexture=tt}}}}for(let ye=0;ye<T.length;ye++){let Fe=w[ye],ge=T[ye];Fe!==null&&ge!==void 0&&ge.update(Fe,oe,h||a)}Q&&Q(ee,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Pe=new F1;Pe.setAnimationLoop(le),this.setAnimationLoop=function(ee){Q=ee},this.dispose=function(){}}},cv=new ot,X1=new et;X1.set(-1,0,0,0,1,0,0,0,1);dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pr=null;jh=class{constructor(e={}){let{canvas:t=a1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ci}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let M=p,x=new Set([ph,fh,dh]),m=new Set([ci,ar,to,Xs,ch,hh]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,f=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,P=null,E=null,F=null,O=null;this._outputColorSpace=Bn;let H=0,q=0,ie=null,D=-1,k=null,Q=new Ct,le=new Ct,Pe=null,ee=new Ze(0),oe=0,ye=t.width,Fe=t.height,ge=1,Le=null,wt=null,Ue=new Ct(0,0,ye,Fe),it=new Ct(0,0,ye,Fe),Ce=!1,tt=new os,Tt=new Wc,gt=!1,Oe=!1,xt=new ot,An=new X,Dt=new Ct,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return ie===null?ge:1}let W=i;function vn(C,V){return t.getContext(C,V)}let Ut,rt,pe,N,G,ae,R,b,z,K,Y,re,se,j,$,fe,Se,U,ne,he,me,be,Me;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",we,!1),W===null){let V="webgl2";if(W=vn(V,C),W===null)throw vn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(C){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ye("WebGLRenderer: "+C.message),C}function $e(){Ut=new w_(W),Ut.init(),me=new av(W,Ut),rt=new f_(W,Ut,e,me),pe=new rv(W,Ut),rt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),E=W.createFramebuffer(),F=W.createFramebuffer(),O=W.createFramebuffer(),N=new E_(W),G=new W4,ae=new sv(W,Ut,pe,G,rt,me,N),R=new M_(I),b=new A2(W),be=new u_(W,b),z=new T_(W,b,N,be),K=new C_(W,z,b,be,N),U=new R_(W,rt,ae),$=new p_(G),Y=new V4(I,R,Ut,rt,be,$),re=new hv(I,G),se=new q4,j=new j4(Ut),Se=new h_(I,R,pe,K,g,l),fe=new iv(I,K,rt),Me=new uv(W,N,rt,pe),ne=new d_(W,Ut,N),he=new A_(W,Ut,N),N.programs=Y.programs,I.capabilities=rt,I.extensions=Ut,I.properties=G,I.renderLists=se,I.shadowMap=fe,I.state=pe,I.info=N}M!==ci&&(A=new P_(M,t.width,t.height,o,r,s));let ue=new xf(I,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C===void 0||C===ge||(ge=C,this.setSize(ye,Fe,!1))},this.getSize=function(C){return C.set(ye,Fe)},this.setSize=function(C,V,te=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=C,Fe=V,t.width=Math.floor(C*ge),t.height=Math.floor(V*ge),te===!0&&(t.style.width=C+"px",t.style.height=V+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(ye*ge,Fe*ge).floor()},this.setDrawingBufferSize=function(C,V,te){ye=C,Fe=V,ge=te,t.width=Math.floor(C*te),t.height=Math.floor(V*te),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(M===ci){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,V,te,Z){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,V,te,Z),pe.viewport(Q.copy(Ue).multiplyScalar(on()).round())},this.getScissor=function(C){return C.copy(it)},this.setScissor=function(C,V,te,Z){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,V,te,Z),pe.scissor(le.copy(it).multiplyScalar(on()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){pe.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){Le=C},this.setTransparentSort=function(C){wt=C},this.getClearColor=function(C){return C.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,te=!0){let Z=0;if(C){let J=!1;if(ie!==null){let _e=ie.texture.format;J=x.has(_e)}if(J){let _e=ie.texture.type,De=m.has(_e),ve=Se.getClearColor(),Ae=Se.getClearAlpha(),Ve=ve.r,je=ve.g,yt=ve.b;De?(_[0]=Ve,_[1]=je,_[2]=yt,_[3]=Ae,W.clearBufferuiv(W.COLOR,0,_)):(S[0]=Ve,S[1]=je,S[2]=yt,S[3]=Ae,W.clearBufferiv(W.COLOR,0,S))}else Z|=W.COLOR_BUFFER_BIT}V&&(Z|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),A!==null&&A.dispose(),Se.dispose(),se.dispose(),j.dispose(),ae.dispose(),G.dispose(),R.dispose(),K.dispose(),z.dispose(),be.dispose(),Me.dispose(),Y.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",lp),ue.removeEventListener("sessionend",cp),As.stop()};function at(C){C.preventDefault(),Xo("WebGLRenderer: Context Lost."),L=!0}function Be(){Xo("WebGLRenderer: Context Restored."),L=!1;let C=N.autoReset,V=fe.enabled,te=fe.autoUpdate,Z=fe.needsUpdate,J=fe.type;$e(),N.autoReset=C,fe.enabled=V,fe.autoUpdate=te,fe.needsUpdate=Z,fe.type=J}function we(C){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){let V=C.target;V.removeEventListener("dispose",lt),yn(V)}function yn(C){Ji(C),G.remove(C)}function Ji(C){let V=G.get(C).programs;V!==void 0&&(V.forEach(function(te){Y.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,te,Z,J,_e){V===null&&(V=Zt);let De=J.isMesh&&J.matrixWorld.determinantAffine()<0,ve=cg(C,V,te,Z,J);pe.setMaterial(Z,De);let Ae=te.index,Ve=1;if(Z.wireframe===!0){if(Ae=z.getWireframeAttribute(te),Ae===void 0)return;Ve=2}let je=te.drawRange,yt=te.attributes.position,ze=je.start*Ve,mt=(je.start+je.count)*Ve;_e!==null&&(ze=Math.max(ze,_e.start*Ve),mt=Math.min(mt,(_e.start+_e.count)*Ve)),Ae!==null?(ze=Math.max(ze,0),mt=Math.min(mt,Ae.count)):yt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,yt.count));let ln=mt-ze;if(ln<0||ln===1/0)return;be.setup(J,Z,ve,te,Ae);let Xt,kt=ne;if(Ae!==null&&(Xt=b.get(Ae),kt=he,kt.setIndex(Xt)),J.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*on()),kt.setMode(W.LINES)):kt.setMode(W.TRIANGLES);else if(J.isLine){let Wn=Z.linewidth;Wn===void 0&&(Wn=1),pe.setLineWidth(Wn*on()),J.isLineSegments?kt.setMode(W.LINES):J.isLineLoop?kt.setMode(W.LINE_LOOP):kt.setMode(W.LINE_STRIP)}else J.isPoints?kt.setMode(W.POINTS):J.isSprite&&kt.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))kt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Wn=J._multiDrawStarts,Ne=J._multiDrawCounts,Qn=J._multiDrawCount,Lt=Ae?b.get(Ae).bytesPerElement:1,Es=G.get(Z).currentProgram.getUniforms();for(let Xn=0;Xn<Qn;Xn++)Es.setValue(W,"_gl_DrawID",Xn),kt.render(Wn[Xn]/Lt,Ne[Xn])}else if(J.isInstancedMesh)kt.renderInstances(ze,ln,J.count);else if(te.isInstancedBufferGeometry){let Wn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,Wn);kt.renderInstances(ze,ln,Ne)}else kt.render(ze,ln)};function op(C,V,te,Z){P!==null&&C.isNodeMaterial&&P.setObject(Z,C),gt===!0&&$.setState(C,te,!1),C.transparent===!0&&C.side===tn&&C.forceSinglePass===!1?(C.side=Hn,C.needsUpdate=!0,To(C,V,Z),C.side=ds,C.needsUpdate=!0,To(C,V,Z),C.side=tn):To(C,V,Z)}this.compile=function(C,V,te=null){te===null&&(te=C),P!==null&&P.renderStart(C,V,te),w=j.get(te),w.init(V),y.push(w),te.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),C!==te&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,gt=$.init(this.clippingPlanes,Oe),gt===!0&&$.setGlobalState(this.clippingPlanes,V),P!==null&&fe.render(w.state.shadowsArray,te,V);let Z=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _e=J.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){let ve=_e[De];op(ve,te,V,J),Z.add(ve)}else op(_e,te,V,J),Z.add(_e)}),w=y.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(C,V,te=null){let Z=this.compile(C,V,te);return new Promise(J=>{function _e(){if(Z.forEach(function(De){let Ae=G.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&Z.delete(De)}),Z.size===0){J(C);return}setTimeout(_e,10)}Ut.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ru=null;function og(C){Ru&&Ru(C)}function lp(){As.stop()}function cp(){As.start()}let As=new F1;As.setAnimationLoop(og),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(C){Ru=C,ue.setAnimationLoop(C),C===null?As.stop():As.start()},ue.addEventListener("sessionstart",lp),ue.addEventListener("sessionend",cp),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(C,V);let te=ue.enabled===!0&&ue.isPresenting===!0,Z=A!==null&&(ie===null||te)&&A.begin(I,ie);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(V),V=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,V,ie),w=j.get(C,y.length),w.init(V),w.state.textureUnits=ae.getTextureUnits(),y.push(w),xt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Tt.setFromArrayCamera(V):tt.setFromProjectionMatrix(xt,Li,V.reversedDepth),Oe=this.localClippingEnabled,gt=$.init(this.clippingPlanes,Oe),T=se.get(C,f.length),T.init(),f.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let De=I.xr.getDepthSensingMesh();De!==null&&Cu(De,V,-1/0,I.sortObjects)}Cu(C,V,0,I.sortObjects),T.finish(),P!==null&&P.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(Le,wt),rn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,rn&&Se.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),gt===!0&&$.beginShadows();let J=w.state.shadowsArray;if(fe.render(J,C,V),gt===!0&&$.endShadows(),(Z&&A.hasRenderPass())===!1){let De=T.opaque,ve=T.transmissive;if(w.setupLights(),V.isArrayCamera){let Ae=V.cameras;if(ve.length>0)for(let Ve=0,je=Ae.length;Ve<je;Ve++){let yt=Ae[Ve];up(De,ve,C,yt)}rn&&Se.render(C);for(let Ve=0,je=Ae.length;Ve<je;Ve++){let yt=Ae[Ve];hp(T,C,yt,yt.viewport)}}else ve.length>0&&up(De,ve,C,V),rn&&Se.render(C),hp(T,C,V)}ie!==null&&q===0&&(ae.updateMultisampleRenderTarget(ie),ae.updateRenderTargetMipmap(ie)),Z&&A.end(I),C.isScene===!0&&C.onAfterRender(I,C,V),be.resetDefaultState(),D=-1,k=null,y.pop(),y.length>0?(w=y[y.length-1],ae.setTextureUnits(w.state.textureUnits),gt===!0&&$.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,P!==null&&P.renderEnd()};function Cu(C,V,te,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let De=V.isArrayCamera?Tt:tt;if(!C.frustumCulled||C.intersectsFrustum(De)){Z&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xt);let ve=K.update(C),Ae=C.material;Ae.visible&&T.push(C,ve,Ae,te,Dt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let De=V.isArrayCamera?Tt:tt;if(!C.frustumCulled||C.intersectsFrustum(De)){let ve=K.update(C),Ae=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Dt.copy(ve.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(xt)),Array.isArray(Ae)){let Ve=ve.groups;for(let je=0,yt=Ve.length;je<yt;je++){let ze=Ve[je],mt=Ae[ze.materialIndex];mt&&mt.visible&&T.push(C,ve,mt,te,Dt.z,ze,V)}}else Ae.visible&&T.push(C,ve,Ae,te,Dt.z,null,V)}}}let _e=C.children;for(let De=0,ve=_e.length;De<ve;De++)Cu(_e[De],V,te,Z)}function hp(C,V,te,Z){let{opaque:J,transmissive:_e,transparent:De}=C;w.setupLightsView(te),gt===!0&&$.setGlobalState(I.clippingPlanes,te),Z&&pe.viewport(Q.copy(Z)),J.length>0&&Wl(J,V,te),_e.length>0&&Wl(_e,V,te),De.length>0&&Wl(De,V,te),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function up(C,V,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let ze=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new ni(1,1,{generateMipmaps:!0,type:ze?or:ci,minFilter:Vr,samples:Math.max(4,rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let _e=w.state.transmissionRenderTarget[Z.id],De=Z.viewport||Q;_e.setSize(De.z*I.transmissionResolutionScale,De.w*I.transmissionResolutionScale);let ve=I.getRenderTarget(),Ae=I.getActiveCubeFace(),Ve=I.getActiveMipmapLevel();I.setRenderTarget(_e),I.getClearColor(ee),oe=I.getClearAlpha(),oe<1&&I.setClearColor(16777215,.5),I.clear(),rn&&Se.render(te);let je=I.toneMapping;I.toneMapping=Cr;let yt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),gt===!0&&$.setGlobalState(I.clippingPlanes,Z),Wl(C,te,Z),ae.updateMultisampleRenderTarget(_e),ae.updateRenderTargetMipmap(_e),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,ln=V.length;mt<ln;mt++){let Xt=V[mt],{object:kt,geometry:Wn,material:Ne,group:Qn}=Xt;if(Ne.side===tn&&kt.layers.test(Z.layers)){let Lt=Ne.side;Ne.side=Hn,Ne.needsUpdate=!0,dp(kt,te,Z,Wn,Ne,Qn),Ne.side=Lt,Ne.needsUpdate=!0,ze=!0}}ze===!0&&(ae.updateMultisampleRenderTarget(_e),ae.updateRenderTargetMipmap(_e))}I.setRenderTarget(ve,Ae,Ve),I.setClearColor(ee,oe),yt!==void 0&&(Z.viewport=yt),I.toneMapping=je}function Wl(C,V,te){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,_e=C.length;J<_e;J++){let De=C[J],{object:ve,geometry:Ae,group:Ve}=De,je=De.material;je.allowOverride===!0&&Z!==null&&(je=Z),ve.layers.test(te.layers)&&dp(ve,V,te,Ae,je,Ve)}}function dp(C,V,te,Z,J,_e){P!==null&&J.isNodeMaterial&&P.setObject(C,J),C.onBeforeRender(I,V,te,Z,J,_e),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(I,V,te,Z,C,_e),J.transparent===!0&&J.side===tn&&J.forceSinglePass===!1?(J.side=Hn,J.needsUpdate=!0,I.renderBufferDirect(te,V,Z,J,C,_e),J.side=ds,J.needsUpdate=!0,I.renderBufferDirect(te,V,Z,J,C,_e),J.side=tn):I.renderBufferDirect(te,V,Z,J,C,_e),C.onAfterRender(I,V,te,Z,J,_e)}function fp(C){let V=0;for(let te of C)te.texture!==null&&V++;return V}function To(C,V,te){V.isScene!==!0&&(V=Zt);let Z=G.get(C),J=w.state.lights,_e=w.state.shadowsArray,De=J.state.version,ve=Y.getParameters(C,J.state,_e,V,te,w.state.lightProbeGridArray),Ae=Y.getProgramCacheKey(ve),Ve=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=R.get(C.envMap||Z.environment,je),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",lt),Ve=new Map,Z.programs=Ve,Z.programVariants=new Map);let yt=Ve.get(Ae);if(yt!==void 0){if(Z.currentProgram===yt&&Z.lightsStateVersion===De)return mp(C,ve),yt}else ve.uniforms=Y.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,te,ve),C.onBeforeCompile(ve,I),yt=Y.acquireProgram(ve,Ae),Ve.set(Ae,yt),Z.uniforms=ve.uniforms;let ze=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=$.uniform),mp(C,ve),Z.needsLights=ug(C),Z.lightsStateVersion=De,Z.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.sunLights.value=J.state.sun,ze.sunLightShadows.value=J.state.sunShadow,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.sunShadowMatrix.value=J.state.sunShadowMatrix,ze.sunShadowCascade.value=J.state.sunShadowCascade,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=fp(w.state.lightProbeGridArray),Z.currentProgram=yt,Z.uniformsList=null,yt}function lg(C,V,te,Z,J){let _e=G.get(C),De=_e.currentProgram.id+","+Z+","+J,ve=_e.programVariants.get(De);return ve===void 0?(ve=To(C,V,te),_e.programVariants.set(De,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=Z,_e.toneMapping=J),ve}function pp(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=no.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function mp(C,V){let te=G.get(C);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function cg(C,V,te,Z,J){V.isScene!==!0&&(V=Zt),ae.resetTextureUnits();let _e=V.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,ve=ie===null?I.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:bt.workingColorSpace,Ae=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ve=R.get(Z.envMap||De,Ae),je=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,yt=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,ln=!!te.morphAttributes.color,Xt=Cr;Z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Xt=I.toneMapping);let kt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Wn=kt!==void 0?kt.length:0,Ne=G.get(Z),Qn=w.state.lights;if(gt===!0&&(Oe===!0||C!==k)){let Jt=C===k&&Z.id===D;$.setState(Z,C,Jt)}let Lt=!1,Es=!1;Z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Qn.state.version||J.isBatchedMesh&&Ne.batching===!1||!J.isBatchedMesh&&Ne.batching===!0||J.isBatchedMesh&&Ne.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ne.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ne.instancing===!1||!J.isInstancedMesh&&Ne.instancing===!0||J.isSkinnedMesh&&Ne.skinning===!1||!J.isSkinnedMesh&&Ne.skinning===!0||J.isInstancedMesh&&Ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ne.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ne.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ne.instancingMorph===!1&&J.morphTexture!==null||Ne.envMap!==Ve||Z.fog===!0&&Ne.fog!==_e||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==$.numPlanes||Ne.numIntersection!==$.numIntersection)||Ne.vertexAlphas!==je||Ne.vertexTangents!==yt||Ne.morphTargets!==ze||Ne.morphNormals!==mt||Ne.morphColors!==ln||Ne.morphTargetsCount!==Wn||Ne.numLightProbeGrids!==fp(w.state.lightProbeGridArray)?Lt=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==Xt)&&(Es=!0):(Lt=!0,Ne.__version=Z.version);let Xn=Ne.currentProgram;(Lt===!0||Es===!0)&&(Xn=Es===!0?lg(Z,V,J,ve,Xt):To(Z,V,J),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,Xn,Ne));let Xl=!1,Qr=!1,Rs=!1,Et=Xn.getUniforms(),Dn=Ne.uniforms;if(pe.useProgram(Xn.program)&&(Xl=!0,Qr=!0,Rs=!0),Z.id!==D&&(D=Z.id,Qr=!0),Xl||k!==C){pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",C.projectionMatrix),Et.setValue(W,"viewMatrix",C.matrixWorldInverse);let En=Et.map.cameraPosition;En!==void 0&&En.setValue(W,An.setFromMatrixPosition(C.matrixWorld)),rt.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),k!==C&&(k=C,Qr=!0,Rs=!0)}if(Ne.needsLights&&(Qn.state.sunShadowMap.length>0&&Et.setValue(W,"sunShadowMap",Qn.state.sunShadowMap,ae),Qn.state.directionalShadowMap.length>0&&Et.setValue(W,"directionalShadowMap",Qn.state.directionalShadowMap,ae),Qn.state.spotShadowMap.length>0&&Et.setValue(W,"spotShadowMap",Qn.state.spotShadowMap,ae),Qn.state.pointShadowMap.length>0&&Et.setValue(W,"pointShadowMap",Qn.state.pointShadowMap,ae)),J.isSkinnedMesh){Et.setOptional(W,J,"bindMatrix"),Et.setOptional(W,J,"bindMatrixInverse");let Jt=J.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(W,"boneTexture",Jt.boneTexture,ae))}J.isBatchedMesh&&(Et.setOptional(W,J,"batchingTexture"),Et.setValue(W,"batchingTexture",J._matricesTexture,ae),Et.setOptional(W,J,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",J._indirectTexture,ae),Et.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",J._colorsTexture,ae));let $i=te.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&U.update(J,te,Xn),(Qr||Ne.receiveShadow!==J.receiveShadow)&&(Ne.receiveShadow=J.receiveShadow,Et.setValue(W,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Dn.envMapIntensity.value=V.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=fv()),Qr){if(Et.setValue(W,"toneMappingExposure",I.toneMappingExposure),Ne.needsLights&&hg(Dn,Rs),_e&&Z.fog===!0&&re.refreshFogUniforms(Dn,_e),re.refreshMaterialUniforms(Dn,Z,ge,Fe,w.state.transmissionRenderTarget[C.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Jt=v,En=0;for(let yr of w.state.lightProbeGridArray)yr.texture!==null&&(Jt.textures[En]=yr.texture,Jt.min[En]=yr.boundingBox.min,Jt.max[En]=yr.boundingBox.max,Jt.resolution[En]=yr.resolution,Jt.intensity[En]=yr.intensity,En++);for(let yr in Jt)Jt[yr].length=En;Dn.probesSH.value=Jt.textures,Dn.probesMin.value=Jt.min,Dn.probesMax.value=Jt.max,Dn.probesResolution.value=Jt.resolution,Dn.probesIntensity.value=Jt.intensity}no.upload(W,pp(Ne),Dn,ae)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(no.upload(W,pp(Ne),Dn,ae),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(W,"center",J.center),Et.setValue(W,"modelViewMatrix",J.modelViewMatrix),Et.setValue(W,"normalMatrix",J.normalMatrix),Et.setValue(W,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Jt=Z.uniformsGroups;for(let En=0,yr=Jt.length;En<yr;En++){let xp=Jt[En];Me.update(xp,Xn),Me.bind(xp,Xn)}}return Xn}function hg(C,V){C.ambientLightColor.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function ug(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(C,V,te){let Z=G.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),G.get(C.texture).__webglTexture=V,G.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let te=G.get(C);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,te=0){ie=C,H=V,q=te;let Z=null,J=!1,_e=!1;if(C){let ve=G.get(C);if(ve.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(W.FRAMEBUFFER,ve.__webglFramebuffer),Q.copy(C.viewport),le.copy(C.scissor),Pe=C.scissorTest,pe.viewport(Q),pe.scissor(le),pe.setScissorTest(Pe),D=-1;return}else if(ve.__webglFramebuffer===void 0)ae.setupRenderTarget(C);else if(ve.__hasExternalTextures)ae.rebindTextures(C,G.get(C.texture).__webglTexture,G.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(ve.__boundDepthTexture!==je){if(je!==null&&G.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(C)}}let Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Ve=G.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?Z=Ve[V][te]:Z=Ve[V],J=!0):C.samples>0&&ae.useMultisampledRTT(C)===!1?Z=G.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?Z=Ve[te]:Z=Ve,Q.copy(C.viewport),le.copy(C.scissor),Pe=C.scissorTest}else Q.copy(Ue).multiplyScalar(ge).round(),le.copy(it).multiplyScalar(ge).round(),Pe=Ce;if(te!==0&&(Z=E),pe.bindFramebuffer(W.FRAMEBUFFER,Z)&&pe.drawBuffers(C,Z),pe.viewport(Q),pe.scissor(le),pe.setScissorTest(Pe),J){let ve=G.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,te)}else if(_e){let ve=V;for(let Ae=0;Ae<C.textures.length;Ae++){let Ve=G.get(C.textures[Ae]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ae,Ve.__webglTexture,te,ve)}}else if(C!==null&&te!==0){let ve=G.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ve.__webglTexture,te)}D=-1};function gp(C){let V=G.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=rt.textureFormatReadable(C.format),V.__typeReadable=rt.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,te,Z,J,_e,De,ve=0){if(!(C&&C.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ve=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);try{let je=C.textures[ve],yt=je.format,ze=je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ve);let mt=gp(je);if(mt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&te>=0&&te<=C.height-J&&W.readPixels(V,te,Z,J,me.convert(yt),me.convert(ze),_e)}finally{pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,V,te,Z,J,_e,De,ve=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(V>=0&&V<=C.width-Z&&te>=0&&te<=C.height-J){let Ve=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ae);let je=C.textures[ve],yt=je.format,ze=je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ve);let mt=gp(je);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ln),W.bufferData(W.PIXEL_PACK_BUFFER,_e.byteLength,W.STREAM_READ),W.readPixels(V,te,Z,J,me.convert(yt),me.convert(ze),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(W.READ_FRAMEBUFFER,Ve);let Xt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await l1(W,Xt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ln),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,_e),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ln),W.deleteSync(Xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,te=0){let Z=Math.pow(2,-te),J=Math.floor(C.image.width*Z),_e=Math.floor(C.image.height*Z),De=V!==null?V.x:0,ve=V!==null?V.y:0;ae.setTexture2D(C,0),pe.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,De,ve,J,_e),pe.unbindTexture()},this.copyTextureToTexture=function(C,V,te=null,Z=null,J=0,_e=0){let De,ve,Ae,Ve,je,yt,ze,mt,ln,Xt=C.isCompressedTexture?C.mipmaps[_e]:C.image;if(te!==null)De=te.max.x-te.min.x,ve=te.max.y-te.min.y,Ae=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,je=te.min.y,yt=te.isBox3?te.min.z:0;else{let Et=Math.pow(2,-J);De=Math.floor(C.width*Et),ve=Math.floor(C.height*Et),C.isDataArrayTexture?Ae=Xt.depth:C.isData3DTexture?Ae=Math.floor(Xt.depth*Et):Ae=1,Ve=0,je=0,yt=0}Z!==null?(ze=Z.x,mt=Z.y,ln=Z.z):(ze=0,mt=0,ln=0);let kt=me.convert(V.format),Wn=me.convert(V.type),Ne;V.isData3DTexture?(ae.setTexture3D(V,0),Ne=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ae.setTexture2DArray(V,0),Ne=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(V,0),Ne=W.TEXTURE_2D),pe.activeTexture(W.TEXTURE0),pe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let Qn=pe.getParameter(W.UNPACK_ROW_LENGTH),Lt=pe.getParameter(W.UNPACK_IMAGE_HEIGHT),Es=pe.getParameter(W.UNPACK_SKIP_PIXELS),Xn=pe.getParameter(W.UNPACK_SKIP_ROWS),Xl=pe.getParameter(W.UNPACK_SKIP_IMAGES);pe.pixelStorei(W.UNPACK_ROW_LENGTH,Xt.width),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Xt.height),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(W.UNPACK_SKIP_ROWS,je),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);let Qr=C.isDataArrayTexture||C.isData3DTexture,Rs=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Et=G.get(C),Dn=G.get(V),$i=G.get(Et.__renderTarget),Jt=G.get(Dn.__renderTarget);pe.bindFramebuffer(W.READ_FRAMEBUFFER,$i.__webglFramebuffer),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let En=0;En<Ae;En++)Qr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,G.get(C).__webglTexture,J,yt+En),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,G.get(V).__webglTexture,_e,ln+En)),W.blitFramebuffer(Ve,je,Ve+De,je+ve,ze,mt,ze+De,mt+ve,W.DEPTH_BUFFER_BIT,W.NEAREST);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||G.has(C)){let Et=G.get(C),Dn=G.get(V);pe.bindFramebuffer(W.READ_FRAMEBUFFER,F),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let $i=0;$i<Ae;$i++)Qr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.__webglTexture,J,yt+$i):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,J),Rs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dn.__webglTexture,_e,ln+$i):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dn.__webglTexture,_e),J!==0?W.blitFramebuffer(Ve,je,Ve+De,je+ve,ze,mt,ze+De,mt+ve,W.COLOR_BUFFER_BIT,W.NEAREST):Rs?W.copyTexSubImage3D(Ne,_e,ze,mt,ln+$i,Ve,je,De,ve):W.copyTexSubImage2D(Ne,_e,ze,mt,Ve,je,De,ve);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Rs?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ne,_e,ze,mt,ln,De,ve,Ae,kt,Wn,Xt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ne,_e,ze,mt,ln,Xt.width,Xt.height,Ae,kt,Xt.data):W.texSubImage3D(Ne,_e,ze,mt,ln,De,ve,Ae,kt,Wn,Xt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,_e,ze,mt,De,ve,kt,Wn,Xt.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,_e,ze,mt,Xt.width,Xt.height,kt,Xt.data):W.texSubImage2D(W.TEXTURE_2D,_e,ze,mt,De,ve,kt,Wn,Xt);pe.pixelStorei(W.UNPACK_ROW_LENGTH,Qn),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Es),pe.pixelStorei(W.UNPACK_SKIP_ROWS,Xn),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,Xl),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ne),pe.unbindTexture()},this.initRenderTarget=function(C){G.get(C).__webglFramebuffer===void 0&&ae.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ae.setTextureCube(C,0):C.isData3DTexture?ae.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ae.setTexture2DArray(C,0):ae.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){H=0,q=0,ie=null,pe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}});function q1(n){let e=new Map,t=new Map,i=n.clone();return K1(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function K1(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)K1(n.children[i],e.children[i],t)}var Y1=ai(()=>{});function tm(){if(nu)return nu;let n=5,e=()=>(n=n*16807%2147483647)/2147483647;function t(o,l,h,c,d,u=0){let p=new Uint8Array(l*l*4);for(let M=0;M<l;M++)for(let x=0;x<l;x++){let m=Ks(h(x,M,e())*255,0,255),_=4*(M*l+x);p[_]=p[_+1]=p[_+2]=m,p[_+3]=255}let g=new as(p,l,l);return g.name=o,g.wrapS=g.wrapT=Or,g.generateMipmaps=!0,g.magFilter=kn,g.minFilter=Vr,g.needsUpdate=!0,new On({name:o,map:g,bumpMap:g,bumpScale:c,metalness:u,roughness:d,vertexColors:!0,side:tn})}let i=t("Leinen und Wolle",256,(o,l,h)=>.53+.47*h+.082*We(o*ii*.5)+.07*xe(l*ii*.5)+.045*xe(o*ii/8+xe(l*ii/16))+.05*xe(l*ii/32)*We(o*ii/16),.005,.94),r=t("Leder",256,(o,l,h)=>.64+h*.35+.08*xe(.19635*l+xe(o*.14726)*3)*We(.14726*o+xe(l*.24544)*3),.003,.64),s=t("Geschmiedet",128,(o,l,h)=>.68+.26*h+.06*We(.34361*o),.0014,.42,.58),a=t("Haut und Haar",128,(o,l,h)=>.81+.19*h,55e-5,.8);return nu=[i,r,s,a],nu}function nm(n,e=1){let t=[],i=[[],[],[],[]],r=[],s=[],a=[],o=[],l=[],h=39,c=()=>(h=h*16807%2147483647)/2147483647;function d(_,S,v,T,w,f,y,A){let I=Z1.get(f);if(I||Z1.set(f,I=new Ze(f)),t.push(_,S,v),s.push(I.r*y,I.g*y,I.b*y),r.push(T,w),Array.isArray(A)){let[L,P,E]=A;a.push(n[L],n[P],0,0),o.push(1-E,E,0,0)}else a.push(n[A],0,0,0),o.push(1,0,0,0)}function u(_,S,v,T,w=!0){let f=t.length/3,y=i[v];for(let A=0;A<S;A++){let I=f+A*(_+1);w&&l.push(I,I+_);for(let L=0;L<=_;L++)if(T(A,L/_,L),L<_&&A<S-1){let P=I+L;y.push(P,P+1,P+_+1,P+_+1,P+1,P+_+2)}}}function p(_,S,v,T,w=20,f=null,y=0,A=Bi){w=qt(4,Math.round(w*e));let I=4.9,L=0;u(w,T.length,_,(P,E,F)=>{let O=zi(y,A,E),[H,q,ie=q,D=0,k=0,Q=1]=T[P];!F&&P&&(L+=Math.hypot(H-T[P-1][0],q-T[P-1][1])*I);let le={x:k+q*xe(O),y:H,z:D+ie*We(O),light:Q,col:S};f&&f(le,O,P,E);let Pe=typeof v=="function"?v(le.y,P,E,le):v;d(le.x,le.y,le.z,E*(A-y)*T[Math.floor(T.length/2)][1]*I,L,le.col,le.light,Pe)},A-y>Bi-1e-4)}function g(_,S,v,T,w,f,y,A,I,L=10,P=7,E=0){let F=[];for(let O=0;O<=P;O++){let H=O/P*ii,q=xe(H);F.push([w-We(H)*A,qt(1e-4,y*q),qt(1e-4,I*q),f,T,.94-.15*We(H)])}p(_,S,v,F,L,E?O=>{let H=O.x-T,q=O.y-w;O.x=T+We(E)*H-xe(E)*q,O.y=w+xe(E)*H+We(E)*q}:null)}function M(_,S,v,T,w=.004,f=6,y=0,A=1){let I=T.map(ie=>sn(...ie)),L=T.length-1;y&&(I=new nl(I).getPoints(y));let P,E,F,O,H,q=0;u(qt(3,Math.floor(f*e)),I.length,_,(ie,D,k)=>{if(!k){O=I[ie];let le=I[qt(0,ie-1)];P=I[Xr(ie+1,I.length-1)].clone().sub(le).normalize(),ie===0&&(E=Si(P.z)<.88?sn(0,0,1):sn(0,1,0)),F=P.clone().cross(E).normalize(),E=F.clone().cross(P).normalize(),q+=O.distanceTo(le);let ee=ie/(I.length-1)*L,oe=Math.floor(ee);H=zi(T[oe][3]??w,T[Xr(L,oe+1)][3]??w,ee-oe)}let Q=O.clone().addScaledVector(E,We(D*Bi)*H*A).addScaledVector(F,xe(D*Bi)*H);d(Q.x,Q.y,Q.z,D*H*30,q*5,S,1,typeof v=="function"?v(Q.y,ie,D):v)})}function x(_,S,v,T,w,f,y,A,I,L=0,P=0){let E=new Fi(y,A,I).rotateZ(L).rotateX(P).translate(T,w,f),F=E.attributes.position,O=t.length/3;for(let H=0;H<F.count;H++)d(F.getX(H),F.getY(H),F.getZ(H),E.attributes.uv.getX(H),E.attributes.uv.getY(H),S,1,v);for(let H of E.index.array)i[_].push(H+O);E.dispose()}function m(){let _=new Ht,S=[];i.forEach((T,w)=>{T.length&&(_.addGroup(S.length,T.length,w),S=S.concat(T))}),_.setIndex(S);for(let[T,w,f]of[["position",t,3],["uv",r,2],["color",s,3],["skinWeight",o,4]])_.setAttribute(T,new nt(w,f));_.setAttribute("skinIndex",new rs(a,4)),_.computeVertexNormals();let v=_.attributes.normal;for(let T=0;T<l.length;T+=2){let w=l[T],f=l[T+1],y=sn().fromBufferAttribute(v,w).add(sn().fromBufferAttribute(v,f)).normalize();v.setXYZ(w,y.x,y.y,y.z),v.setXYZ(f,y.x,y.y,y.z)}return _.boundingSphere=new yi(sn(0,.94,0),1.37),_}return{loft:p,oval:g,line:M,slab:x,rings:u,vertex:d,finish:m,rand:c}}function gv(n,e){let{npc:t,bram:i,female:r,lysa:s,skin:a,detail:o}=e,{line:l,loft:h,oval:c,rand:d}=n,u="head",p=i||t==="elric"||t==="nero",g=p?5589058:r?8865316:t==="falk"?7688503:[4336672,9977632,1578005,13146452][e.seed%4],M=p?8549996:r?11890745:7557433,x=i?1.12:r?.93:1;h(zt,a,u,[[1.507,.026,.037,-.054,0,.61],[1.516,.044,.058,-.04,0,.76],[1.534,r?.052:.063,.073,-.024,0,.9],[1.55,.069,.083,-.016],[1.57,.076,.087,-.008],[1.584,.082,.09,-.006],[1.598,.084,.093,-.002],[1.612,.083,.09,.003],[1.624,.082,.091,.004],[1.639,.084,.1,.002],[1.658,.085,.103,.005],[1.675,.085,.102,.008],[1.695,.082,.098,.01],[1.715,.074,.088,.011],[1.731,.06,.073,.011],[1.745,.039,.045,.009],[1.75,.004,.006,.007]],30,(S,v,T)=>{if(S.x*=x,S.z<-.035){let w=Si(S.x);S.z-=.012*qt(0,xe((T-2)*.24))*(w/.065)**1.5,S.z+=.009*Math.exp(-((T-7.5)**2+((w-.033)/.024)**2)),S.z-=.005*Math.exp(-((T-5.8)**2+((w-.043)/.02)**2)),(T===7||T===8)&&(S.light*=.61),T===6&&w>.032&&(S.col=p?11365713:12747880)}});let m=i?11036234:12550756;h(zt,a,u,[[1.566,.005,.01,-.096],[1.571,.012,.017,-.103],[1.579,.015,.022,-.107],[1.59,.011,.021,-.103],[1.61,.008,.016,-.097],[1.638,.012,.008,-.093],[1.646,.014,.004,-.089]],12,(S,v,T)=>{S.z*=r?.93:i?1:.965,r&&(S.x*=.8),T<3&&(S.light*=.85)});for(let S of[-1,1]){c(zt,m,u,S*.083*x,1.596,-.001,.015,.032,.021,10,7,S*-.17),c(zt,9653819,u,S*.089*x,1.598,-.016,.008,.019,.009),c(zt,m,u,S*.011,1.574,-.102,.009,.006,.011),c(zt,5515812,u,S*.01,1.571,-.116,.005,.0028,.003);let v=.033*S*x;c(zt,7686455,u,v,1.611,-.087,.021,.009,.007,12,6),c(zt,11902081,u,v,1.612,-.09,.015,.006,.0067,12,5),c(zt,3483423,u,v,1.612,-.096,.006,.006,.0025,10,5),c(zt,14143660,u,v+.002,1.614,-.098,.0013,.0013,.001,5,4),l(zt,5058595,u,[[.016*S,1.612,-.094],[v,1.617,-.097],[v*1.54,1.612,-.092]],.0018,4,5),l(zt,g,u,[[.012*S,1.627,-.099,r?.002:.004],[v,1.631,-.097,p?.007:.005],[.051*S,1.634,-.088,.004],[.065*S,1.628,-.074,.001]],.004,6,6),p&&l(zt,9854280,u,[[S*.024,1.597,-.094],[S*.049,1.595,-.089],[S*.061,1.601,-.077]],.0015,4,5)}l(zt,10049092,u,[[-.026,1.548,-.095,.0015],[-.008,1.551,-.103,.004],[0,1.55,-.103,.003],[.008,1.551,-.103,.004],[.026,1.548,-.095,.0015]],.003,6,10),l(zt,5582632,u,[[-.025,1.548,-.096],[0,1.547,-.106],[.025,1.548,-.096]],.0013,5,6),l(zt,11365464,u,[[-.02,1.546,-.097,.001],[0,1.543,-.104,.004],[.02,1.546,-.097,.001]],.002,6,6),h(zt,g,u,[[1.566,.069,.072,.036],[1.6,.083,.095,.023],[1.637,.089,.104,.013],[1.665,.092,.107,.006],[1.692,.088,.107,.006],[1.727,.076,.09,.008],[1.75,.055,.064,.005],[1.765,.005,.012,.004]],24,(S,v,T)=>{S.x*=x,T<6&&(S.y+=qt(0,-We(v))**2*(1-T/6)*.076),S.z+=qt(0,-We(v))*(p?.044:.029)*(1-T/6)});let _=!p&&!r;for(let S=0;S<Math.floor(43*o);S++){let v=S/(43*o)*Bi,T=xe(v)*x,w=We(v),f=1.583+qt(0,-w)*.095,y=1.739+d()*.028,A=p?.015:.017,I=S%6===0?M:g,L=[[T*.01,y,-.008,.012],[T*.068,1.737,w*.08+.007,A],[T*.093,1.685,w*.111+.007,A],[T*.09,1.635+qt(0,-w)*.04,w*.12+.013,A*.85],[T*.088,f,w*.114+.017,.003]];if(_&&w>-.42&&(L[3]=[T*.074,1.64,.101+w*.029,.017],L[4]=[T*.023,1.603,.122,.009]),w<-.15){let P=Ks(-w*1.35,0,1);L[4][1]+=P*(.022+d()*.014),L[3][1]+=P*.029,L[4][0]-=.032*P,L[3][0]-=.018*P,p&&(L[4][1]+=.021,L[3][1]+=.019,L[2][1]+=.009)}l(zt,I,u,L,.016,5,9)}if(_){for(let S=0;S<19;S++){let v=d()-.5;l(zt,[g,g,M][S%3],u,[[v*.088,1.654,.111,.011],[v*.048,1.599,.125,.01],[v*.067,1.551,.15,.014],[.014+v*.08,1.487+d()*.056,.127+d()*.02,65e-5]],.014,5,7)}c(_t,Fn,u,0,1.595,.129,.036,.012,.025)}if(r){for(let v of[-1,1])for(let T=0;T<6;T++){let w=.065+d()*.028;l(zt,T%2?g:M,u,[[v*.027,1.711,-.08,.007],[v*w,1.68,-.076,.01],[v*(w+.009),1.641,-.069,.008],[v*w,1.614,-.048,.006],[v*w,1.558+d()*.037,-.061,.001]],.008,5,11)}let S=s?Mi:6440541;h(St,S,u,[[1.654,.11,.14,.012],[1.666,.109,.137,.02],[1.69,.106,.133,.018],[1.73,.105,.144,.04],[1.748,.101,.142,.051],[1.776,.084,.109,.053],[1.785,.073,.09,.061],[1.8,.022,.036,.065],[1.803,.001,.001,.063]],30,(v,T,w)=>{v.y+=(.022*(-We(T)-.36)+xe(T*5)*.004)*(1-w/8),v.x+=.044*w/8,v.z+=.021*We(T),v.z+=.004*We(T*8+w*.24)}),c(St,S,u,.059,1.631,.139,.076,.073,.061),l(St,S,u,[[.063,1.629,.146,.029],[.08,1.57,.142,.028],[.068,1.516,.123,.02],[.073,1.482,.143,.002]],.028,9,7)}if(p||t==="falk"||t==="elric"){let S=i?.065:p?.046:.024;for(let v=0;v<47*o;v++){let T=v/(47*o)*2-1,w=T*.08*x,f=-.109+Si(T)**3*.092,y=1.535+T*T*.065;l(zt,v%3?g:M,u,[[w,y,f,.009],[w*.97,y-.016,f-.006,.012],[w*.85,y-S*(.7+d()*.4),f+.025,.001]],.006,5)}for(let v of[-1,1])l(zt,g,u,[[0,1.566,-.106,.008],[v*.021,1.555,-.111,.012],[v*.038,1.544,-.097,.006],[v*.044,1.532,-.092,9e-4]],.008,6,6)}}function hi(n,e,t,i){if(i&&n<.926&&Math.abs(i.x)>.01){let r=(1-Gn(n,.733,.936))*Gn(Math.abs(i.x),0,.085)*.95;return["hips","thigh"+Math.sign(i.x),r]}return["hips","chest",Gn(n,.986,1.21)]}function xv(n,e){let{npc:t,bram:i,lysa:r,female:s,stage:a,spec:o,width:l,skin:h,detail:c,steel:d,hunter:u,mage:p,jacket:g}=e,{line:M,loft:x,oval:m,slab:_,rand:S}=n,v=t||a>=2,T=t?{falk:5989186,nero:4739930,mara:7229761,elric:5267805,gegner:4468023,wachmann:4804681}[t]||Mi:a<3?iu:u?5005371:p?o===4?6895665:4086373:7945260,w="chest";x(zt,h,E=>["chest","head",Gn(E,1.471,1.58)],[[1.359,.103,.08],[1.435,.079,.08],[1.49,.059,.064],[1.567,.058,.068],[1.612,.061,.061]]);let f=i?1.12:s?.94:1,y=!t&&a===0,A=[[.788,.216,.147,.002,0,.54],[.794,.214,.145,0,0,.67],[.812,.21,.145],[.855,.204,.137],[.927,.186,.126],[.99,.163,.119],[1.015,.145,.116,0,0,.64],[1.027,.149,.115],[1.048,.18,.13],[1.062,.172,.12,0,0,.72],[1.082,.182,.128],[1.113,.173,.12],[1.166,.177,.118],[1.226,.19,.124],[1.308,.213,.137],[1.375,.224,.128],[1.413,.232,.111],[1.444,.207,.102],[1.459,.161,.093],[1.472,.121,.092],[1.476,.094,.084],[1.463,.064,.069]],I=Array.from({length:96},S);function L(E,F,O,H){let q=H?.37:1,D=(xe(F*16+.54*xe(8*F+E.y*14))*.006+xe(F*8-E.y*8)*.005)*q*(1.3-.79*Gn(E.y,1.13,1.43));H||(D*=1.24,E.light*=.89+.1*xe(F*7+E.y*7)+.09*xe(13*F+.21*xe(E.y*37))),E.x=E.x*l+xe(F)*D,E.z=E.z*f+We(F)*D,s&&E.z<0&&(E.z-=.029*Math.exp(-((E.y-1.304)**2/.007))),E.y<1.135&&(E.y+=q*.012*xe(F*7+E.y*20)+.013*xe(F*2)),E.light*=1+D*10,y&&E.y<.868&&(E.light*=.72+.54*xe(7*F+4*E.y)**2),(d||p)&&E.y<.941&&(E.x*=.8,E.z*=.81),(s||i)&&E.y<1.432&&(E.x*=.83,E.z*=.84),O<2&&!H&&(E.y+=.028*xe(F)**2+.021*(I[Math.round(F/Bi*93)%93]-.5),O===0&&(E.y-=.008*I[Math.round(F/Bi*93)%93]))}let P=g?A.slice(0,5).map(E=>[E[0],E[1]*.957,E[2]*.94,...E.slice(3)]):A;if(x(St,Mi,hi,P,76,(E,F,O)=>L(E,F,O,!1)),g){let O=function(k,Q,le,Pe){L(k,Q,le,!0),k.light*=.91+.094*We(Q*14+xe(k.y*8))+.09*We(Q*5)*xe(k.y*44),k.y<.85&&(k.light*=.76),k.y<.977&&!d&&!p&&(k.z*=1.061,k.x*=1.04),k.y>1.37&&Si(k.x)>.182&&(k.y-=.032*Gn(Si(k.x),.182,.25)),k.y>1.4&&a>=3&&(k.light*=.69),k.z<0&&k.y>1.3&&(k.y-=.083*qt(0,-We(Q))**22*Gn(k.y,1.3,1.45))},D=function(k,Q){return[H+.095*k,q+.022*k+Q,ie+.057*k-Q*.28]},E=a>=3?.014:.006,F=[[.832,.22,.151,0,0,.78],[.84,.221,.152],[.853,.22,.15],[.917,.201,.137],[.992,.176,.129],[1.07,.17,.126],[1.098,.171,.128],[1.184,.184,.131],[1.265,.207,.144],[1.348,.225,.151],[1.403,.242,.131],[1.434,.218,.109],[1.461,.153,.1],[1.476,.087,.084],[1.46,.074,.072]];if(a>=3)for(let k=1;k<F.length;k++)F[k][1]+=E,F[k][2]+=E;x(St,T,hi,F,52,O);for(let k of[0,ii,1.07,-1.07]){let Q=F.slice(1,-1).map(([le,Pe,ee],oe)=>{let ye={x:xe(k)*(Pe+.002),z:We(k)*(ee+.002),y:le,light:1};return O(ye,k,oe+1),[ye.x,ye.y,ye.z]});M(St,5123106,hi,Q,.0026,5)}if(a>=3)for(let k of[-1,1])for(let Q=-4;Q<=5;Q++){let le=[];for(let Pe=0;Pe<24;Pe++){let ee=1.048+Pe*.015,oe=F.findIndex(Ce=>Ce[0]>=ee),ye=F[oe],Fe=F[oe-1],ge=(ee-Fe[0])/(ye[0]-Fe[0]),Le=zi(Fe[1],ye[1],ge),wt=zi(Fe[2],ye[2],ge),Ue=k*((ee-1.226)*3.25+Q*.43);if(Si(Ue)>1.21)continue;let it={x:xe(Ue)*(Le+.001),y:ee,z:We(Ue)*(wt+.001),light:1};O(it,Ue,oe),le.push([it.x,it.y,it.z])}le.length>1&&M(St,5450788,hi,le,.0017,3)}for(let k=0;k<6;k++)m(ft,Mn,hi,-.01,1.103+k*.047,-.134-k*.006-(a>=3?.015:0),.007,.007,.004,7,5);let H=-.112*l,q=1.36,ie=a>=3?.153:.142;M(St,ru,"chest",[D(-.57,0),D(.57,0)],.0037,5);for(let k=0;k<7;k++){let Q=k/7-.428;M(St,ru,"chest",[D(Q+.023,-.013),D(Q-.026,.013+S()*.007)],.00285,5)}if(!t&&e.insignia)for(let k of[-1,1])m(ft,Mn,"chest",H+.019,q+k*.011,ie+.018,.013,.012,.008);if(a<=2&&!t){x(St,4536113,hi,[[.848,.229,.168],[.868,.228,.168],[.923,.222,.16],[.944,.221,.158]],12,(k,Q,le)=>{k.y+=.035*Q-.018+.002*xe(Q*34),k.z+=.003*xe(Q*11)},.35,.794);for(let k=0;k<8;k++)for(let Q of[-1,1])M(St,10651491,hi,[[.078+.011*k,.893+.045*Q+.0014*k,.174-.007*k],[.078+.011*k,.899+.045*Q+.0014*k,.174-.007*k]],.0015,4)}}if(x(St,Mi,w,[[1.441,.104,.101],[1.459,.121,.1],[1.47,.112,.098],[1.484,.102,.091],[1.49,.081,.082],[1.483,.067,.067]],29,(E,F,O)=>{E.y+=xe(F*4)*.005-.054*qt(0,-We(F))**13}),a>=3&&g){let E=d&&!e.enemy;x(E?ft:_t,E?ki:Fn,w,[[1.395,.243,.169],[1.41,.231,.169],[1.438,.176,.134],[1.485,.102,.104],[1.53,.1,.096],[1.536,.096,.092],[1.531,.09,.087]],36,(F,O,H)=>{F.y+=.043*Si(xe(O))*(1-H/6)-.043*qt(0,-We(O))**9}),M(ft,Mn,w,Array.from({length:36},(F,O)=>{let H=Bi*O/35;return[.241*xe(H),1.401+.043*Si(xe(H))-.043*qt(0,-We(H))**9,.168*We(H)]}),.003,5)}if(!v&&a===0){for(let E=0;E<2;E++)M(St,[5849388,9728585][E],hi,Array.from({length:49},(F,O)=>{let H=O*Bi/48;return[.174*xe(H),1.01+E*.011+xe(7*H+5)*.008+.012*xe(2*H),.135*We(H)]}),.007,7);for(let E of[-1,1])M(St,7558460,"hips",[[.035,1.02,-.134],[.021,.975,-.146],[E*.017,.912,-.16],[E*.019,.875+E*.029,-.171]],.005,6,9)}else if(v){let E=(a>=3?.195:.183)*l,F=i?.172:a>=3?.152:.143;x(_t,4928292,hi,[[.986,E,F],[.989,E+.003,F+.004],[1.047,E+.002,F+.004],[1.051,E,F]],34,(O,H)=>O.y+=.012*xe(H));for(let O of[1,-1]){let H=[[-.044,.993,O*F*1.04],[-.044,1.047,O*F*1.04],[.044,1.047,O*F*1.04],[.044,.993,O*F*1.04],[-.044,.993,O*F*1.04]];M(ft,Mn,"hips",H,.005,7),M(ft,Mn,"hips",[[0,1.02,O*F*1.06],[.048,1.02,O*F*1.06]],.004,6)}if(!d&&!r&&!i){for(let H of[1,-1]){let q=[[.164*l,1.451,H*.074],[.099*l,1.378,H*.141],[.025,1.313,H*.157],[-.068*l,1.218,H*.141],[-.151*l,1.116,H*.089],[-.182*l,1.025,H*.044]];q.forEach(ie=>ie[2]+=H*(a>=3?.016:.002)),M(_t,Fn,hi,q,.028,8,17,.245)}let O=-.21*l;for(let H of[-1,1])M(_t,Fn,"bag",[[O,1.04,H*.036],[O-.01,.932,H*.042]],.014,7);m(_t,7553834,"bag",O,.89,.036,.063,.095,.109,14),x(_t,6766890,"bag",[[.811,.036,.059,.03,O],[.834,.061,.099,.03,O],[.935,.07,.111,.03,O],[.954,.066,.094,.03,O],[.968,.039,.084,.03,O]],14),x(_t,4599329,"bag",[[.884,.067,.117,.03,O],[.952,.079,.114,.03,O],[.97,.048,.096,.03,O],[.974,.003,.011,.03,O]],18),_(_t,3284760,"bag",O-.022,.885,.117,.037,.139,.016),m(ft,Mn,"bag",O-.017,.89,.129,.012,.014,.006)}}}function _v(n,e){let{npc:t,bram:i,lysa:r,female:s,stage:a,spec:o,width:l,skin:h,detail:c,steel:d,hunter:u,mage:p,jacket:g}=e,{line:M,loft:x,oval:m,slab:_,rand:S}=n;for(let v of[-1,1]){let T="thigh"+v,w="calf"+v,f="foot"+v,y="arm"+v,A="elbow"+v,I="hand"+v,L=D=>[w,T,Gn(D,.443,.565)],P=D=>D>1.396?[y,"chest",Gn(D,1.396,1.487)]:[A,y,Gn(D,1.073,1.2)],E=.096*l*v;x(St,a>2?4207919:4798767,L,[[.307,.061],[.335,.078],[.345,.081],[.366,.063],[.38,.074],[.398,.079],[.422,.066],[.475,.081],[.489,.067],[.54,.08],[.63,.092],[.745,.106],[.815,.11],[.871,.111],[.941,.108],[.971,.083],[.977,.008]],18,(D,k,Q)=>{D.z=D.z*1.14+.005*xe(4*k+D.y*6)-.012*qt(0,1-Si(D.y-.487)/.09);let le=1-.33*Gn(D.y,.68,.86);D.z*=le,D.x=E+(D.x+.005*We(6*k-D.y*8))*le,(e.steel||e.mage)&&(D.x=E+(D.x-E)*.91,D.z*=.91),D.y<.35&&(D.y-=.036),D.y+=.018*We(k*2+D.y*23),[3,6,8].includes(Q)&&(D.light*=.57),D.light*=(1-.48*Gn(D.y,.647,.825))*(.91+.14*xe(6*k+D.y*4)),D.y<.38&&(D.light*=.72+.33*Gn(D.y,.304,.38)),s&&(D.x=E+(D.x-E)*.61,D.z*=.61)});for(let D=0;D<2;D++)x(_t,D?5454122:2629144,f,D?[[.023,.064,.148,-.045],[.04,.066,.148,-.045],[.069,.061,.14,-.045],[.078,.06,.114,-.033],[.094,.055,.091,-.011],[.118,.052,.061,.001],[.152,.049,.058],[.158,.032,.04]]:[[.002,.063,.149,-.046],[.012,.067,.153,-.046],[.024,.065,.151,-.047],[.028,.063,.147,-.046]],22,(le,Pe,ee)=>{le.x=E+le.x*(1-.15*We(Pe)),ee<2&&le.z<-.119&&(le.y+=.014*((le.z+.12)/.08)**2)});if(x(_t,Fn,w,[[.083,.054,.06],[.115,.056,.06],[.156,.057,.063],[.184,.054,.062]],15,D=>D.x+=E),a<2&&!t)for(let D=0;D<7;D++){let k=.121+D*.031,Q=.059+D*.003;x(St,D%2?10717804:12166794,w,[[k,Q,.009+Q,.003,0,.62],[k+.008,Q+.004,Q+.01],[k+.037,Q+.005,Q+.011],[k+.049,Q-.003,Q+.01]],15,(le,Pe)=>{le.x+=E,le.y+=.014*xe(Pe+D*.54)*v})}else{x(d?ft:_t,d?ki:Fn,w,[[.116,.061,.069],[.143,.055,.067],[.214,.062,.077,.003],[.32,.081,.092,.01],[.383,.086,.084,.013],[.398,.078,.084]],17,(D,k)=>{D.x+=E,D.y+=.01*We(k)});for(let D of[0,1]){let k=D?.085:.061,Q=D?.354:.146;x(_t,3679513,w,[[Q,k+.002,k+.012],[Q+.025,k+.002,k+.012]],18,le=>le.x+=E),m(ft,Mn,w,E+v*k,Q+.011,-.019,.008,.01,.011,7,5)}}E=.208*l*v;let F=i&&v===-1?Fn:t?{falk:6446656,nero:5398373,mara:7229761,elric:5267805,gegner:4468023,wachmann:4804681}[t]||Mi:a<3?iu:u?5005371:p?o===4?6895665:4086373:7945260,O=r||i&&v>0,H=[[.857,.042],[.89,.046],[.908,.059],[.944,.066],[.962,.059],[.985,.069],[1.046,.072],[1.074,.065],[1.095,.071],[1.13,.061],[1.17,.071],[1.192,.067],[1.221,.079],[1.286,.079],[1.362,.084],[1.412,.087],[1.448,.071],[1.464,.05],[1.477,.001]];if(O?(x(zt,h,P,[[.832,.036],[.892,.042],[1.008,.053],[1.092,.06],[1.17,.058],[1.205,.045]],15,D=>D.x+=E),x(St,Mi,P,[[1.093,.072],[1.109,.088],[1.133,.084],[1.161,.076],[1.171,.064]],18,(D,k)=>{D.x+=E,D.y+=.018*xe(k)})):x(St,Mi,A,[[.851,.039],[.855,.043],[.887,.045],[.892,.041]],16,D=>D.x+=E),x(i&&v<0?_t:St,g||i?F:Mi,P,H.slice(O?8:1),20,(D,k,Q)=>{let le=.004*We(6*k+D.y*7)+.003*We(k*13+D.y*3);D.x=E+D.x*(i?1.14:s?.94:1)+xe(k)*le,D.z=D.z*1.09+We(k)*le;let Pe=Ks((1.45-D.y)*8,0,1);D.y+=Pe*(.014*xe(2*k+D.y*21)-.017*We(k*3+4*D.y)),D.y>1.36&&(D.y-=.019*Gn(D.y,1.36,1.47),D.x-=v*.021*Gn(D.y,1.36,1.47)),D.y<1.07&&(a>=3&&!s||i&&v<0)&&(D.x=E+(D.x-E)*.74,D.z*=.72),D.light*=.97+.1*xe(D.y*86+xe(k*4))+.09*xe(k*7),D.y>1.416&&d&&(D.light*=.67),D.light*=.98+le*17}),!g&&!t&&v<0){m(zt,8868157,A,E-.018,1.117,.068,.024,.021,.009);for(let D=0;D<9;D++){let k=D*Bi/9;M(St,9204827,A,[[E-.018+.026*xe(k),1.116+.021*We(k),.067],[E-.018+.022*xe(k),1.111+.019*We(k),.078]],.002,4)}}if(d||i&&v<0||a>=3&&!s){let D=d;if(D||i){m(D?ft:_t,D?ki:Fn,y,E,1.398,0,.104,.073,.106,20,10);for(let k=0;k<(i?1:3);k++){let Q=1.343-k*.055,le=.114-k*.008,Pe=(ee,oe)=>{ee.x=E+ee.x*v,ee.y+=.046*qt(0,-xe(oe))+.01*xe(oe)};x(D?ft:_t,D?ki:5781029,y,[[Q,le,.119],[Q+.008,le+.002,.119],[Q+.068,le*.92,.096],[Q+.105,le*.63,.067],[Q+.124,.001,.001]],22,Pe,-.57,ii+.57),x(ft,D?11515573:Mn,y,[[Q-.002,le+.004,.12],[Q+.006,le+.004,.12]],22,Pe,-.57,ii+.57);for(let ee of[-1,1])m(ft,Mn,y,E+v*.068,Q+.026,ee*.097,.007,.007,.007,6,5)}}x(D?ft:_t,D?ki:Fn,A,[[.864,.052,.056],[.885,.056,.061],[1.033,.079,.084],[1.061,.079,.087],[1.073,.072,.077]],17,k=>k.x+=E);for(let k of[.893,1.028]){let Q=k<.96?.063:.082;x(_t,3679516,A,[[k,Q,Q+.005],[k+.023,Q+.001,Q+.006]],17,le=>le.x+=E),m(ft,Mn,A,E+v*Q,k+.014,-.012,.008,.008,.008,7,5)}}let q=t==="nero"||d||i&&v<0,ie=q?7227440:h;x(q?_t:zt,ie,I,[[.765,.023,.042],[.796,.027,.049],[.838,.029,.045],[.861,.035,.039],[.879,.036,.037]],13,D=>D.x+=E);for(let D=0;D<4;D++){let k=(D-1.5)*.021,Q=[.071,.079,.075,.061][D];M(q?_t:zt,ie,"finger"+v+"_"+D,[[E,.796,k,.012],[E+v*.004,.77,k,.011],[E-v*.004,.777-Q*.54,k*1.03,.01],[E-v*.015,.778-Q,k*1.11,.008],[E-v*.018,.775-Q,k*1.1,.003]],.01,6)}M(q?_t:zt,ie,"thumb"+v,[[E,.836,-.032,.018],[E-.019*v,.812,-.05,.017],[E-.029*v,.784,-.059,.013],[E-.037*v,.769,-.053,.009]],.014,7)}}function vv(n,e){let{loft:t,line:i,slab:r,oval:s,rand:a}=n,{width:o,stage:l,bram:h,lysa:c,female:d,steel:u,npc:p,mage:g,spec:M,hunter:x}=e;if(h||d){let m=h?5519916:c?6250045:4862792;if(d){t(St,m,hi,[[.19,.33,.31,0,0,.72],[.221,.331,.312],[.574,.287,.26],[.81,.238,.208],[.974,.198,.15],[1.099,.159,.129],[1.279,.197,.183,-.011],[1.364,.216,.16,-.01],[1.382,.215,.156,-.015]],38,(S,v)=>{let T=.013*We(v*13+S.y*4)*qt(.15,1-S.y);S.z+=We(v)*T,S.x+=xe(v)*T,S.y<.3&&(S.y+=.016*xe(v*8))}),t(St,c?12026418:7623283,"chest",[[1.293,.301,.175],[1.309,.309,.176],[1.336,.296,.169],[1.347,.302,.178],[1.383,.288,.169],[1.43,.273,.151],[1.471,.18,.113],[1.508,.102,.107],[1.502,.076,.078]],36,(S,v,T)=>{S.y+=.027*qt(0,-We(v))**4*(1-T/9)+.011*xe(3*v)-.029*qt(0,-We(v))**4,S.z*=1.12,S.x*=1.044});for(let S=0;S<4;S++)for(let v of[-1,1])i(_t,Fn,"chest",[[.029*v,1.209+S*.038,-.185-S*.003],[-.029*v,1.245+S*.038,-.188-S*.002]],.0033,5)}t(h?_t:St,h?m:Mi,hi,[[h?.51:.32,.314,.298],[.62,.29,.269],[.864,.267,.233],[.98,.232,.172],[1.02,.205,.157],[1.058,.222,.17],...h?[[1.259,.235,.185],[1.366,.247,.165],[1.382,.25,.165]]:[]],28,(_,S,v)=>{v===0&&(_.y+=a()*.026),d&&(_.z-=.032,_.x*=1.04),_.y+=.012*xe(S*7),_.z+=.008*xe(12*S),_.light*=.81+a()*.26},ii-(h?.86:.77),ii+(h?.86:.77));for(let _ of[-1,1])i(h?_t:St,h?yf:Mi,hi,[[_*.127,h?1.319:1.021,-.215],[_*.136,1.39,-.189],[_*.142,1.48,-.074],[_*.142,1.47,.085],[_*.122,1.358,.162],[_*.051,1.072,.141]],h?.029:.017,7,19,.52),s(ft,Mn,"chest",.131*_,1.37,-.187,.011,.011,.008,7,5);if(c){s(St,8729379,"elbow-1",-.216,.913,.048,.056,.044,.051);for(let _=-2;_<=2;_++){let S=-.22+_*.013;i(ft,ki,"elbow-1",[[S,.925,.072],[S,.951,.117]],.0018,4),s(ft,Mn,"elbow-1",S,.951,.117,.004,.004,.004,6,4)}}}if(u||g){let m=g?.29:.236;if(t(u?ft:St,g?M===4?6964273:4543318:5659744,hi,[[g?.213:.701,m,m*.79],[g?.245:.735,m,m*.8],[.834,.229,.163],[.992,.181,.137]],34,(_,S,v)=>{_.y+=.019*xe(2*S),_.z+=.009*We(S*11)}),u)for(let _ of[-1,1])for(let S=0;S<3;S++){let v=.891-S*.073,T=.225+.017*S,w=(f,y)=>{f.x*=_,f.y+=.018*We(y)};t(ft,ki,"hips",[[v,T,.187],[v+.081,T-.019,.174],[v+.101,T-.036,.156]],20,w,.58,2.58),t(ft,11974829,"hips",[[v,T+.001,.189],[v+.006,T+.001,.189]],20,w,.58,2.58)}}if(x||p==="nero"){let m=p==="nero";i(_t,Fn,"back",[[.064,1.02,.178,.059],[.191,1.42,.177,.068],[.219,1.521,.172,.07]],.073,16);for(let _ of[1.051,1.487])i(ft,Mn,"back",[[.064+(_-1)*.3,_,.18],[.068+(_-1)*.3,_+.017,.18]],.073,14);if(!m)for(let _=0;_<6;_++){let S=.214+xe(_)*.047,v=.17+We(_)*.045,T=1.63+a()*.127;i(_t,Fn,"back",[[S,1.45,v],[S+.07,T,v]],.0048,6),r(St,Mi,"back",S+.054,T-.04,v,.011,.082,.022,-.28)}}}function yv(n,e){let{line:t,loft:i,oval:r,slab:s}=n,a=e.width;if((e.npc==="elric"||e.npc==="wachmann"||e.npc==="gegner")&&(i(e.enemy?_t:ft,e.enemy?yf:ki,"head",[[1.618,.121,.137,.018],[1.637,.133,.155,.018],[1.656,.124,.144,.012],[1.678,.117,.136,.013],[1.732,.103,.124,.016],[1.786,.07,.092,.008],[1.807,.004,.006]],28,(o,l,h)=>o.y+=.026*-We(l)*(1-h/6)),i(ft,Mn,"head",[[1.643,.134,.156,.016],[1.649,.134,.156,.016]],28,(o,l)=>o.y-=.022*We(l)),r(ft,Mn,"chest",-.083,1.303,-.167,.037,.04,.013),t(St,3428437,"chest",[[-.145,1.464,-.064],[-.086,1.296,-.173],[.1,1.14,-.143],[.182,1.046,-.06]],.034,9,10,.4)),e.npc==="nero"){s(_t,Fn,"back",-.022,1.227,.215,.289,.302,.163,-.14),s(_t,yf,"back",-.042,1.296,.303,.306,.129,.036,-.14);for(let o of[-1,1])s(_t,9659971,"back",o*.074,1.217,.324,.028,.301,.018,-.14)}if(e.npc==="mara"||e.mage){for(let o=0;o<3;o++){let l=.076+.049*o;r(ft,[5538415,6497828,6977093][o],"belt",l,.942,-.141,.03,.041,.032),t(_t,Fn,"belt",[[l,.962,-.141],[l,.997,-.141]],.015,8)}s(_t,Fn,"belt",.13,.913,-.152,.178,.043,.082)}e.npc==="falk"&&(r(St,4539953,"chest",.193,1.381,.018,.137,.103,.172),t(St,6642495,"chest",[[.216,1.331,-.131],[.186,1.431,-.046],[.184,1.422,.129],[.078,1.319,.153]],.082,14,9))}function bv(n,e,t){let i=nm(t),{loft:r,line:s,slab:a,oval:o}=i,l="hips";if(n==="load"){for(let h=0;h<3;h++){let p=function(g,M,x,m){r(St,x,l,[[g,.001],[g+.006,m],[M-.006,m],[M,.001]],25,(_,S,v)=>{let T=_.x;_.x=_.y,_.y=c-T,_.z+=d})},c=h===2?.07:-.053,d=h===2?0:h?-.077:.077,u=h===2?.079:.0815;p(-.238,.238,[Mi,9532501,iu][h],u);for(let g of[-1,1])p(.23*g-.012,g*.23+.011,11638899,u+.004)}for(let h of[-.125,.125])s(St,6768690,l,[[h,-.14,-.079],[h,-.14,.078],[h,-.058,.16],[h,.118,.074],[h,.149,-.039],[h,-.053,-.164],[h,-.14,-.079]],.009,7,27)}else if(n==="sample"){r(St,iu,l,[[-.273,.303,.011],[-.268,.302,.012],[-.1,.312,.008],[0,.31,.007]],31,(h,c)=>{h.z+=.017*xe(c*12)+.042*h.y,h.y-=.043*We(c)**2});for(let h=0;h<6;h++)s(St,ru,l,[[-.247+h*.015,-.084,-.027],[-.238+h*.015,-.046,-.029]],.0033);s(St,ru,l,[[-.262,-.065,-.028],[-.141,-.065,-.028]],.0036)}else if(n==="hammer")s(_t,Fn,l,[[0,0,.108],[0,0,-.331]],.023,9),a(ft,ki,l,0,.012,-.289,.085,.234,.088),a(ft,5656907,l,0,-.112,-.289,.091,.026,.097);else if(n==="tongs"){for(let h of[-1,1])s(ft,5327684,l,[[0,.032*h,.081],[0,0,-.19],[0,-.048*h,-.253],[0,-.016*h,-.309]],.0125,7);s(ft,Mn,l,[[-.017,0,-.189],[.018,0,-.189]],.015,9),s(ft,9324589,l,[[0,0,-.23],[0,0,-.46]],.02,6)}else if(n==="blade"){let h=.5+.065*e.rank;s(_t,Fn,l,[[0,0,.119],[0,0,-.107]],.017,9),s(ft,ki,l,[[0,0,-.104,.038],[0,0,-.16,.041],[0,0,-h,.024],[0,0,-h-.086,.001]],.025,4,0,.29),s(ft,Mn,l,[[0,.125,-.129],[0,.071,-.107],[0,-.071,-.107],[0,-.125,-.129]],.013,6),o(ft,Mn,l,0,0,.116,.032,.032,.032)}else if(n==="shield"){for(let h of[-1,1])s(ft,ki,l,[[0,0,.117],[0,0,-.104]],.015);for(let h=0;h<3;h++)o([_t,ft,ft][h],[7353895,ki,Mn][h],l,[-.078,-.061,-.128][h],.008,0,.061,[.316,.328,.085][h],[.282,.287,.085][h],18,12)}else if(n==="bow")for(let h of[-1,1])s(_t,7356710,l,[[0,0,0,.019],[0,.219*h,-.026,.018],[0,.481*h,.094,.014],[0,.634*h,.228,.007]],.014,7,12),s(St,Mi,l,[[0,.634*h,.226],[0,0,.226]],.002);else if(n==="staff"){s(_t,Fn,l,[[0,-.786,0],[0,.821,0]],.02,9);for(let h of[-1,1])s(ft,Mn,l,[[0,.693,0],[0,.845,.074*h],[0,.924,.027*h]],.014,7,11);o(ft,e.spec===5?11524532:13722937,l,0,.851,0,.058,.068,.058)}return i.finish()}function Sv(n,e,t){let i=n+"#"+e.rank+"-"+e.spec,r=J1.get(i);r||(r=bv(n,e,t.ids),J1.set(i,r));let s=new Qt(r,tm());return s.name=n,s.castShadow=s.receiveShadow=!0,s}function Mv(n){let e=String(n.npc||"").toLowerCase(),t=n.stage??0,i=e==="bram",r=e==="lysa",s=r||e==="mara",a=n.spec||0,o=e==="gegner";return e&&(t=i||s?1:e==="nero"?2:e==="falk"?3:4),{npc:e,stage:t,spec:a,bram:i,lysa:r,female:s,enemy:o,insignia:!!n.insignia,rank:Number((n.gear||"000000")[Math.floor(a/2)])||0,armed:n.armed??(e?!i&&!s&&e!=="nero":t>=2),width:i?1.19:s?.92:1,skin:i?12090716:s?14196091:12617316,seed:Math.abs(n.seed||0),jacket:!s&&!i&&t>0,hunter:e==="falk"||a>=2&&a<4&&t>=2,mage:!s&&a>=4&&t>=3,steel:t>=4&&a<2,detail:n.detail??1}}function j1(n){let e=Mv(n),t=mv(e.width),i=[e.npc,e.stage,e.spec,e.seed%4,e.insignia,e.detail].join("/"),r=$1.get(i);if(!r){let h=nm(t.ids,e.detail);gv(h,e),_v(h,e),xv(h,e),vv(h,e),yv(h,e),r=h.finish(),r.name="Ashfall-Kleidung-"+i,$1.set(i,r)}let s=new Yo(r,tm());s.name=e.npc||"Reisender",s.add(t.bones[0]),s.bind(new Zo(t.bones)),s.receiveShadow=s.castShadow=!0;let a={};function o(h){let c=Sv(h,e,t);return s.add(c),a[h]=c,c}e.lysa&&o("sample"),e.bram&&(o("hammer"),o("tongs")),e.armed&&(e.spec<2&&o("blade"),e.spec===0&&e.stage>=3&&o("shield"),(e.spec===2||e.spec===3)&&o("bow"),e.spec>=4&&o("staff")),e.npc||(o("load").visible=!1);let l={};for(let h in t.ids)l[h]=t.bones[t.ids[h]];return{mesh:s,o:e,r:t,joint:l,extra:a}}function _f(n,e=0,t=0){return vf().setFromEuler(new Ni(n,e,t,"YXZ"))}function em(n,e,t,i,r,s,a,o){let l=sn().subVectors(r,i),h=e.position.length(),c=t.position.length(),d=Ks(l.length(),Si(h-c)+.001,h+c-1e-4);l.normalize();let u=(d*d+h*h-c*c)/(2*d),p=Math.sqrt(qt(0,h*h-u*u)),g=s.addScaledVector(l,-s.dot(l)).normalize(),M=l.clone().multiplyScalar(u).addScaledVector(g,p),x=l.multiplyScalar(d).sub(M),m=vf().setFromUnitVectors(Q1,M.normalize()),_=vf().setFromUnitVectors(Q1,x.normalize());n.quaternion.copy(a).invert().multiply(m),e.quaternion.copy(m).invert().multiply(_),t.quaternion.copy(_).invert().multiply(o)}function wv(n,e,t,i,r,s,a){let{o,joint:l,extra:h}=n,{bram:c,lysa:d,npc:u,width:p}=o,g=a.position.x-e.x,M=a.position.z-e.z,x=pv(g,M),m=Ks(t-e.t,0,.2),_=a.rotation.y;(!Number.isFinite(x)||x>2||!m)&&(x=0,g=M=0);let S=x/qt(m,.001),v=e.yaw==null?0:Math.atan2(xe(_-e.yaw),We(_-e.yaw)),T=i&&x>1e-4?1:Xr(1,Si(v)*5),w=Xr(1,m*11);e.moving=zi(e.moving,T,w),e.speed=zi(e.speed,Xr(6,S),w),x>1e-4&&(e.dirX=(g*We(_)-M*xe(_))/x,e.dirZ=(M*We(_)+g*xe(_))/x);let f=Gn(e.speed,2.4,5.5),y=.54+f*.46;e.step+=ii*(x+Si(v)*.12)/y,e.x=a.position.x,e.z=a.position.z,e.t=t,e.yaw=_;let A=e.moving,I=e.step,L=We(I)*A,P=Si(xe(I))*A,E=t-e.started,F=(Oe,xt)=>e.action===Oe&&E<xt?xe(ii*Ks(E/xt,0,1)):0,O=!!s.carry;e.action==="lift"&&E<.82&&(O=!0),e.action==="drop"&&E<.72&&(O=!1);let H=F("lift",.8),q=F("drop",.72),ie=F("dress",1.25),D=e.action==="rise"?1-Gn(E,0,1.22):0,k=s.talk||F("talk",2.8)>0,Q=qt(H,q);e.carry=zi(e.carry,O?1:0,Xr(1,m*9)),e.talk=zi(e.talk,k?1:0,Xr(1,m*4)),r=qt(r||0,F("strike",.47));let le=c?(t+1.23)%4.5/4.5:t%5.8/5.8,Pe=e.action==="work"?E%1.28/1.28:le,ee=c?(1-e.talk)*qt(0,xe(Pe*Bi*2.7))**2:0,oe=d?.5-.5*We(Pe*Bi):0,ye=d?zi(oe,1,e.talk):0,Fe=.003*xe(t*2.79+.1*o.seed),ge=c?.081:u?.048:.029,Le=[];for(let Oe of[-1,1]){let xt=L*Oe,An=qt(0,Oe*xe(I))*A,Dt=Oe*(.096*p+ge)+xt*e.dirX*y*.47,Zt=Oe*.035+xt*e.dirZ*y*.47,rn=0;if(s.ground){let on=a.position.x+We(_)*Dt+xe(_)*Zt,W=a.position.z-xe(_)*Dt+We(_)*Zt,vn=s.ground(on,W)-s.ground(a.position.x,a.position.z);Number.isFinite(vn)&&(rn=Ks(vn,-.16,.19))}Le.push(sn(Dt,.078+rn+An*(.134+.18*f),Zt))}let wt=l.hips,Ue=Xr(Le[0].y,Le[1].y)-.078;wt.position.set(.011*xe(I)*A+.008*xe(t*.79),.903+Xr(.025,Ue)*.7+Fe-.045*A+.052*P-.229*Q-.468*D,.085*Q+.17*D),wt.rotation.set(0,.084*L,.023*L),l.chest.rotation.set(-.025-.14*f-.073*e.carry-.41*Q-.43*D-.16*r-.086*c+.005*xe(t*2.79),-.17*L-.49*r+.063*xe(t*1.12+o.seed),.023*xe(t*1.13)),l.head.rotation.set(-.012-.08*c-.165*d-.07*ye+.119*e.talk+.039*xe(t*2)+.087*f,.17*xe(.8*t+.3*o.seed)+.18*L+.39*r,.038*xe(.97*t)),l.bag.rotation.set(.16*xe(I-.6)*A,.084*L,.034*xe(I*2));let it=wt.quaternion.clone().multiply(l.chest.quaternion),Ce=l.chest.position.clone().applyQuaternion(wt.quaternion).add(wt.position),tt=1.057+Fe+.023*P-.42*Q,Tt=.984+.316*ye+Fe,gt=-.322-.071*Q;for(let Oe of[-1,1]){let xt=l["thigh"+Oe],An=l["calf"+Oe],Dt=l["foot"+Oe],Zt=xt.position.clone().applyQuaternion(wt.quaternion).add(wt.position),rn=Le[Oe<0?0:1];em(xt,An,Dt,Zt,rn,sn(.18*Oe,0,-1),wt.quaternion,_f(-.26*qt(0,Oe*xe(I))*A,-Oe*.088));let on=l["arm"+Oe],W=l["elbow"+Oe],vn=l["hand"+Oe],Ut=on.position.clone().applyQuaternion(it).add(Ce),rt=sn(Oe*(.273*p+.027*A),.884+.043*P+.131*f+.13*L*L,-.053+Oe*L*(.259+.094*f)-f*.16),pe=0,N=.059+.53*f-.44*Oe*L,G=Oe*.038;o.armed?(rt.x+=Oe*.071,rt.y+=.077,rt.z-=.105,pe=Oe>0||o.spec===0?.94:0,N=.03,o.spec>=2&&(N=0,rt.y+=.105),Oe>0&&r&&(rt.lerp(sn(.064,1.371,-.591),r),N+=.53*r)):r&&Oe>0&&(rt.lerp(sn(.11,1.316,-.556),r),pe=r),c&&(rt=Oe>0?sn(.239,1.034+.31*ee-.096*e.talk,-.309+.09*ee):sn(-.197,.991+.02*xe(t*4)-.067*e.talk,-.311),pe=.95,N=Oe>0?.14+ee*.86-.72*e.talk:-.118-.91*e.talk),d&&(rt=sn(Oe*.287,Tt+.019,-.336),pe=.68,N=.843,G=-Oe*.129),ie>.001&&(rt.lerp(Oe>0?sn(-.16,1.182,-.22):sn(-.277,1.32,-.33),ie),N=zi(N,.85,ie)),e.carry>.001&&(rt.lerp(sn(Oe*.253,tt-.012,gt+.031),e.carry),pe=zi(pe,.48,e.carry),N=zi(N,.78,e.carry)),rt.y-=D*.54;let ae=sn(Oe*(.32+.41*e.carry),-.66,1);em(on,W,vn,Ut,rt,ae,it,_f(N,0,G));for(let b=0;b<4;b++)l["finger"+Oe+"_"+b].rotation.z=-Oe*(.08+pe*1.21+.04*b);if(l["thumb"+Oe].rotation.y=Oe*pe*.55,!o.armed&&!c)continue;let R=h[Oe<0?c?"tongs":"shield":c?"hammer":o.spec<2?"blade":o.spec<4?"bow":"staff"];R&&(R.visible=e.carry<.15,R.position.copy(rt).add(sn(-.006*Oe,-.068,-.012).applyQuaternion(_f(N,0,G))),R.rotation.set(N+(o.spec<2&&!c&&Oe>0?-.64:0),-Oe*.153,0))}h.sample&&h.sample.position.set(0,Tt-.041,-.391),h.load&&(h.load.visible=e.carry>.14,h.load.position.set(0,tt,gt))}function im(n,e,t,i,r={},s,a){let o={cloth:e,spec:t,gear:i,...r},l=j1(o),h=new ti;h.name=r.npc||"Reisender",h.add(l.mesh),n.add(h),a&&a(h,1.15);let c={t:0,x:NaN,z:NaN,action:"",started:-5,speed:0,moving:0,carry:0,talk:0,step:0,dirX:0,dirZ:-1};return h.setLook=d=>{Object.keys(d).every(u=>o[u]===d[u])||(Object.assign(o,d),h.remove(l.mesh),l.mesh.skeleton.dispose(),l=j1(o),h.add(l.mesh),h.animate(c.t,!1,0))},h.action=d=>{c.action=d,c.started=c.t},h.animate=(d,u,p=0,g={})=>wv(l,c,d,u,p,{ground:s,...g},h),h.dispose=()=>l.mesh.skeleton.dispose(),h.animate(0,!1,0),h}function rm(n){let e=q1(n);return e.traverse(t=>{t.isSkinnedMesh&&t.skeleton.pose()}),e}var Si,xe,We,ii,qt,Xr,pv,Bi,Ks,Gn,sn,vf,zi,Mi,iu,Fn,yf,ki,Mn,ru,nu,St,_t,ft,zt,mv,Z1,J1,$1,Q1,LS,sm=ai(()=>{so();Y1();({abs:Si,sin:xe,cos:We,PI:ii,max:qt,min:Xr,hypot:pv}=Math),Bi=2*ii,{clamp:Ks,smoothstep:Gn}=cr,sn=(n=0,e=0,t=0)=>new X(n,e,t),vf=()=>new Di,zi=(n,e,t)=>n+(e-n)*t,Mi=13219995,iu=9325108,Fn=5781798,yf=2957853,ki=7503232,Mn=12424283,ru=7645663;St=0,_t=1,ft=2,zt=3,mv=n=>{let e=[],t={},i={};function r(s,a,o,l,h){let c=new Ga;return c.name=s,i[s]=sn(a,o,l),c.position.copy(i[s]),h&&(c.position.sub(i[h]),e[t[h]].add(c)),t[s]=e.length,e.push(c),c}r("hips",0,.919,0),r("chest",0,1.08,0,"hips"),r("head",0,1.525,0,"chest"),r("bag",-.203*n,1.013,.018,"hips"),r("back",0,1.38,.13,"chest"),r("belt",0,1.021,-.131,"hips");for(let s of[-1,1]){let a=.208*s*n;r("thigh"+s,.096*s*n,.916,0,"hips"),r("calf"+s,.096*s*n,.493,0,"thigh"+s),r("foot"+s,.096*s*n,.078,0,"calf"+s),r("arm"+s,a,1.433,0,"chest"),r("elbow"+s,a,1.128,0,"arm"+s),r("hand"+s,a,.862,0,"elbow"+s);for(let o=0;o<4;o++)r("finger"+s+"_"+o,a,.779,(o-1.5)*.021,"hand"+s);r("thumb"+s,a,.831,-.034,"hand"+s)}return{bones:e,ids:t,bind:i}},Z1=new Map;J1=new Map,$1=new Map;Q1=sn(0,-1,0),LS=sn(1,1,1)});function El(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Ht;l.morphTargetsRelative=o;let h=0;for(let c=0;c<n.length;++c){let d=n[c],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,g,c),h+=g}}if(t){let c=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+c);c+=n[u].attributes.position.count}l.setIndex(d)}for(let c in s){let d=am(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in a){let d=a[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){let p=[];for(let M=0;M<a[c].length;++M)p.push(a[c][M][u]);let g=am(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function am(n){let e,t,i,r=-1,s=0;for(let h=0;h<n.length;++h){let c=n[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=c.isInterleavedBufferAttribute?$n:c.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let a=new e(s),o=new oi(a,t,i),l=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=c.count;u<p;u++)for(let g=0;g<t;g++){let M=c.getComponent(u,g);o.setComponent(u+d,g,M)}}else a.set(c.array,l);l+=c.count*t}return r!==void 0&&(o.gpuType=r),o}var Tv,FS,bf=ai(()=>{so();Tv=new Float64Array(1),FS=new Int32Array(Tv.buffer)});function Mf(n={}){n.wheel&&!ri.wheel&&(Sf=!0),Object.assign(ri,n)}function lm(n,e){if(ui(e-11.3)<.66&&ui(n)>3.92&&ui(n)<15.8&&!(n>4.65&&n<6.88)||n<-17.3&&ui(e+22)<6||n<-5.7&&n>-12.5&&e>-.5&&e<5.5||n<-3.76&&n>-5.38&&ui(e+2)<2.06||n>6.97&&n<12.66&&e>-.9&&e<6.46||n<-14.9&&n>-19&&e<-26.4&&e>-30)return!0;for(let[t,i,r,s,,a]of om){let o=n-t,l=e-i;if(ui(o*ao(a)-l*wi(a))<r/2+.18&&ui(l*ao(a)+o*wi(a))<s/2+.18)return!0}return!1}function cm(n,e){if(n>4.75&&n<6.88&&e>5.87&&e<10.3)return Math.min(9,Math.ceil((10.3-e)/.41))*.133;if(n>5.62&&n<7.2&&e>=.02&&e<=5.87)return Math.min(1.197,(n-5.62)*3.47,e*.9);if(e<-25.6&&e>-29.8&&n<-12&&n>-18)return .7}function hm({scene:n,cam:e,height:t,map:i,smoke:r,flare:s,low:a}){let o=34161,l=()=>(o=o*16807%2147483647)/2147483647,h=new ti;n.add(h);function c(N,G=0,ae=0,R=0,b=0){let z=new ti;return z.position.set(G,ae,R),z.rotation.y=b,N.add(z),z}let d=(N,G,ae={})=>new On({color:N,...G?{map:i(G)}:{},...ae}),u=d(8805183,"oakwoodplanks"),p=d(12224598,"oakwoodplanks"),g=d(5258033,"oakwoodplanks"),M=d(11378057,"castlebrick01"),x=d(11314586,"rockface03"),m=d(16770748,"roughplaster03"),_=d(14255703,"roofslates02"),S=d(2235160),v=d(5526355,null,{metalness:.43,roughness:.5}),T=d(11374690,"brownleather"),w=d(14995371,"roughplaster03"),f=d(9845797,"roughplaster03"),y=d(11965031,"roughplaster03"),A=d(7437627,"forestground04"),I=new gn({color:16761449});for(let N of[M,x,_,m,u,p])a||(N.bumpMap=N.map,N.bumpScale=.035);function L(N,G,ae,R,b,z){let K=new Qt(G,ae);return N.add(K),K.position.set(R,b,z),K}function P(N,G,ae,R,b,z,K,Y){let re=new Fi(z,K,Y);if(G.map){let{uv:se}=re.attributes,j=l(),$=l(),fe=G===u||G===p||G===g?1.64:G===_?2.45:G===M?3.8:2.6;for(let Se=0;Se<24;Se++){let U=Se<8?Y:z,ne=Se>=8&&Se<16?Y:K,he=se.getX(Se)*U/fe,me=se.getY(Se)*ne/fe;ne>U&&(G===u||G===p||G===g)&&([he,me]=[me,he]),se.setXY(Se,j+he,$+me)}}return L(N,re,G,ae,R,b)}function E(N,G,ae,R,b,z,K,Y=z,re=12){return L(N,new ls(z,Y,K,re),G,ae,R,b)}function F(N,G,ae,R,b,z=b,K=!1){let Y=new X(...R).sub(new X(...ae)),re=Y.length(),se=K?E(N,G,...ae,b/2,re,b/2,7):P(N,G,...ae,b,re,z);return se.position.addScaledVector(Y,.5),se.quaternion.setFromUnitVectors(new X(0,1,0),Y.normalize()),se}function O(N,G,ae,R,b,z,K){return L(N,new Er(z,K,5,20),G,ae,R,b)}function H(N){N.updateWorldMatrix(!0,!0);let G=N.matrixWorld.clone().invert(),ae=new Map;N.traverse(R=>{if(!R.isMesh)return;let b=ae.get(R.material)||[],z=R.geometry.index?R.geometry.toNonIndexed():R.geometry.clone();z.applyMatrix4(G.clone().multiply(R.matrixWorld)),b.push(z),ae.set(R.material,b)}),N.clear();for(let[R,b]of ae){let z=L(N,El(b),R,0,0,0);z.castShadow=z.receiveShadow=!0}return N}function q(N,G,ae,R,b=1){let z=c(N,G,ae,R,l()*6);z.scale.setScalar(b),E(z,p,0,.24,0,.36,.48,.31,14),E(z,p,0,.72,0,.31,.48,.36,14);for(let K of[.07,.34,.64,.89])E(z,v,0,K,0,.369-.099*ui(K-.48),.06,.369-.099*ui(K-.48),14);E(z,g,0,.961,0,.28,.02)}function ie(N,G,ae,R,b=1){let z=c(N,G,ae,R,l()*.12);z.scale.setScalar(b),P(z,u,0,.4,0,1.05,.8,.82);for(let K of Gt){for(let Y of[.07,.75])P(z,p,0,Y,.43*K,1.16,.11,.07);for(let Y of Gt)P(z,p,Y*.51,.42,.43*K,.1,.76,.09);F(z,p,[-.42,.12,.445*K],[.42,.7,.445*K],.1,.05)}}function D(N,G,ae,R,b=1,z=!0){for(let K of Gt)P(N,g,G*K/2,ae/2,R,.2,ae,.21);for(let K=1;K<=b;K++){let Y=ae*K/b,re=Y-ae/b*.5;P(N,u,0,Y-.05,R,G+.14,.21,.23);let se=Math.max(2,Math.round(G/1.53));for(let j=0;j<se;j++){let $=G*((j+.5)/se-.5);if(P(N,u,$-G/(2*se),re,R,.13,ae/b,.17),j%2===0&&z){P(N,g,$,re,R+.033,.83,1.41,.2),P(N,S,$,re,R+.162,.67,1.24,.042);for(let fe of[-1,0,1])P(N,u,$,re+.32*fe,R+.19,.73,.041,.046);P(N,u,$,re,R+.196,.048,1.3,.063),P(N,p,$,re-.67,R+.13,1.04,.1,.36)}else j%2===1&&F(N,u,[$-G/(2*se)+.05,re-ae/b*.45,R],[$+G/(2*se)-.05,Y-.15,R],.13,.14)}}}function k(N,G,ae,R,b,z=!0){let K=Math.atan2(b,G/2),Y=Math.hypot(G/2,b);for(let re of Gt){if(P(N,_,re*G*.25,R+b*.5,0,Y+.65,.18,ae+.8).rotation.z=-re*K,P(N,g,re*(G*.5+.2),R-.23,0,.14,.23,ae+.89),z)for(let se=0;se<Math.floor(Y*2.7);se++){let j=se*.37+.17;P(N,_,re*(j*ao(K)),R+b-j*wi(K)+.11,0,.09,.04,ae+.78).rotation.z=-re*K}for(let se of Gt)P(N,u,G*.25*re,R+b*.5,(ae/2+.42)*se,Y+.72,.24,.14).rotation.z=-re*K}E(N,_,0,R+b+.09,0,.145,ae+1.05).rotation.x=Ft/2}function Q(N,G,ae,R,b,z,K,Y=0,re=!0){let se=c(N,G,ae,R,Y),j=b*(.4+l()*.16);P(se,M,0,.35,0,b,3.8,z),P(se,m,0,(K+1.96)/2,0,b+.12,K-1.96,z+.12);for(let $ of Gt){let fe=c(se,0,0,$*z*.5,$===1?0:Ft);if(D(fe,b,K,.12,Math.max(1,Math.round(K/2.5)),re&&$===1),re&&$===1){P(fe,g,.31,.99,.25,1.22,2.1,.15);for(let ne of[.33,1.5])P(fe,v,.31,ne,.34,.92,.07,.07);P(fe,M,.3,.03,.35,1.65,.18,.77)}let Se=new Ht;Se.setAttribute("position",new nt([-b/2,K,.045,b/2,K,.045,0,K+j,.045],3)),Se.setAttribute("uv",new nt([0,0,2,0,1,1],2)),Se.computeVertexNormals(),L(fe,Se,m,0,0,0);for(let ne=-2;ne<3;ne++)P(fe,g,ne*b/6,K+j*(.5-ui(ne)/6),.128,.14,j*(1-ui(ne)/3),.15);let U=c(se,b*.5*$,0,0,$*Ft/2);D(U,z,K,.1,Math.max(1,Math.round(K/2.5)),re)}return k(se,b,z,K,j,re),P(se,M,b*.21,K+j*.6,-.65,.81,j+.9,.86),P(se,x,b*.21,K+j*1.1+.45,-.65,.99,.18,1.01),se}function le(N,G,ae,R,b,z){for(let K=0;K<22;K++){let Y=(K+.5)*Ft/22;P(N,K%4?x:M,G+(b+z/2)*ao(Y),ae+(b+z/2)*wi(Y),R,z,Ft*(b+z*.58)/22,.63).rotation.z=Y}}function Pe(N,G,ae,R,b=1){let z=c(N,G,ae,R);z.scale.setScalar(b),E(z,w,0,.32,0,.32,1.15,.32,17).rotation.z=Ft/2;for(let K of Gt)E(z,T,.36*K,.32,0,.33,.06,.33,18).rotation.z=Ft/2;for(let K=0;K<4;K++)O(z,y,.578,.32,0,.065+.066*K,.012).rotation.y=Ft/2}function ee(N,G,ae,R,b,z){let K=c(N,G,ae,R);for(let Y=0;Y<28;Y++){let re=c(K);re.rotation.x=2*Ft*Y/28,P(re,Y%3===0?p:u,0,b-.11,0,z,.31,.13).rotation.x=.12,P(re,g,0,b-.265,0,z,.095,b*.232);for(let se of Gt)P(re,u,se*z*.48,b-.18,0,.136,.36,b*.23),P(re,v,se*z*.56,b-.035,0,.044,.045,b*.23),Y%2===0&&(E(re,v,se*(z*.5+.063),b-.17,0,.045,.089,.045,7).rotation.z=Ft/2)}for(let Y=0;Y<10;Y++){let re=c(K);re.rotation.x=Y*Ft/5;for(let se of Gt)P(re,p,se*z*.33,b*.46,0,.139,b*.88,.18)}E(K,g,0,0,0,.31,z+.68).rotation.z=Ft/2;for(let Y of Gt)E(K,v,Y*(z*.5+.26),0,0,.33,.124).rotation.z=Ft/2;return K}let oe=c(h,-8.12,.03,2.4,Ft/2);P(oe,M,0,-.25,0,6.08,.55,5.3),P(oe,M,0,1.58,-2.16,6.12,3.8,.46);for(let N of Gt){for(let G of[-2.08,.28,2.23])P(oe,u,N*2.9,1.61,G,.28,3.48,.28),P(oe,x,N*2.9,.2,G,.48,.46,.49),F(oe,p,[N*2.9,2.1,G],[N*1.93,3.13,G],.17,.2);P(oe,u,N*2.95,3.19,0,.24,.31,5.8);for(let G=0;G<7;G++){let ae=-2.7+G*.9;F(oe,u,[0,4.76,ae],[N*3.1,3.12,ae],.18,.16)}}P(oe,u,0,3.09,2.46,6.33,.23,.22);for(let N of[-1,0,1])P(oe,u,N,3.64,2.44,.15,1.53-ui(N)*.63,.18);k(oe,6.31,5.7,3.36,1.69),P(oe,M,.03,3.55,-.49,1.32,5.94,1.15),P(oe,x,0,6.55,-.5,1.55,.19,1.34);for(let N of Gt)P(oe,x,N*.96,1.44,.46,.46,1.6,1.47);P(oe,M,0,.35,.79,2.56,.86,1.81),P(oe,v,0,.76,.98,2.66,.15,1.7),P(oe,M,0,2.72,.26,2.43,1.21,1.76),P(oe,S,0,1.42,.3,1.62,1.2,.26),le(oe,0,1.61,1.19,.76,.43);for(let N=0;N<27;N++)P(oe,N%3?I:f,l()*1.14-.57,.86+l()*.16,.54+l()*.69,.21,.23,.21).rotation.z=l()*3;E(oe,g,-2,.39,2.88,.337,.82,.39),P(oe,v,-2,.93,2.88,.65,.14,.42),P(oe,v,-2,1.07,2.88,.37,.31,.32),P(oe,v,-2,1.22,2.88,.82,.12,.43),E(oe,v,-1.47,1.22,2.88,.016,.41,.154,8).rotation.z=-Ft/2,q(oe,1.98,.02,2.47,.97),ie(oe,-1.92,.025,1.03);for(let N=0;N<7;N++){let G=-2.39+N*.15;P(oe,v,G,.99,1.03,.067,1.66+l()*.41,.07).rotation.x=.15}H(oe);let ye=new Rr(16742434,15,4.8);ye.position.set(-6.48,1.34,2.31),h.add(ye);let Fe=s(h,-6.69,1.28,2.36,1.34,16750136),ge=H(ee(h,-4.63,2.1,-2,2.24,1.13));ge.rotation.y=-.34;let Le=c(h);E(Le,g,-6.25,1.86,-2,.19,5.62).rotation.z=Ft/2,P(Le,u,-5.65,1.1,-2,.33,2.53,.39);for(let N of[-5.13,-3.69]){P(Le,M,N,-.18,-.21,.39,.62,9.23);for(let G=0;G<13;G++)P(Le,G%4?x:M,N,.122+l()*.04,-4.8+.76*G,.4,.18,.73)}P(Le,d(3363162,null,{roughness:.27}),-4.41,.039,-.21,1.15,.06,9.5);for(let N=0;N<4;N++)P(Le,u,-4.41,.2,2.72+N*.31,1.88,.12,.29);for(let N of[-4.6,-2.5,-.4,1.7])P(Le,g,-3.67,.67,N,.14,1.11,.14);P(Le,p,-3.67,1.13,-1.45,.124,.13,6.7);for(let N=0;N<3;N++)P(Le,v,-3.65,1.26,-4.61+N*2.1,.12,.35,.14),P(Le,N===1?T:f,-3.45,1.44,-4.61+N*2.1,.53,.087,.102).rotation.z=.22;let wt=[[-4.43,4.34,-2.22],[-4.43,4.53,-5.8],[-8.23,4.68,-7.2],[-13.65,5.3,-13.6],[-20.82,6.7,-16.3],[-22.21,7.8,-26]];for(let N=1;N<wt.length;N++){let G=wt[N-1],ae=wt[N],R=Math.atan2(ae[0]-G[0],ae[2]-G[2]),b=Math.hypot(ae[0]-G[0],ae[2]-G[2]),z=c(Le,...G,R),K=Math.atan2(ae[1]-G[1],b),Y=c(z);Y.rotation.x=-K,P(Y,g,0,-.2,b/2,1.02,.16,b+.46);for(let se of Gt)P(Y,u,.46*se,.04,b/2,.13,.48,b+.61);let re=Math.ceil(b/2.95);for(let se=0;se<re;se++){let j=b*(se+1)/re,$=(ae[1]-G[1])*(se+1)/re;P(z,p,0,$-.33,j,1.47,.23,.19);for(let fe of Gt)P(z,g,fe*.58,$-2.85,j,.18,5.57,.18),F(z,u,[fe*.58,$-1.6,j],[fe*.58,$-.32,j-.99],.14)}}H(Le);let Ue=c(h,-4.42,4.31,-1.91);for(let N=0;N<16;N++){let G=2.8+l()*1.43;F(Ue,N%4?d(9218731):w,[l()*.66-.33,0,0],[l()*.86-.43,-G,1.94],.013+l()*.039)}H(Ue);let it=c(h,-5.75,1.1,1.23);P(it,u,.49,0,0,1.73,.12,.12),P(it,v,1.31,-.015,0,.28,.46,.23),H(it);let Ce=c(h,9.92,0,2.71,-Ft/2);P(Ce,M,0,.46,0,6.78,1.51,5.85),P(Ce,g,0,2.76,-1.33,6.52,3.12,2.75);for(let N of Gt){P(Ce,u,N*3.22,2.71,1.55,.3,3.21,3.1),P(Ce,m,N*2.11,2.68,2.91,2.44,3.14,.28);for(let G of[-1,1])P(Ce,u,N*2.11+G*1.12,2.71,3.07,.2,3.21,.22);P(Ce,g,N*2.2,2.78,3.09,.98,1.3,.13);for(let G of[-1,0,1])P(Ce,p,N*2.2,2.78+G*.33,3.17,.92,.047,.05);P(Ce,u,N*2.2,2.8,3.17,.06,1.23,.07)}P(Ce,m,0,6.48,0,7.01,4.65,6.29);for(let N of Gt){D(c(Ce,0,4,3.17*N,N===1?0:Ft),6.87,4.81,0,2),D(c(Ce,3.55*N,4,0,N*Ft/2),6.39,4.81,0,2);let G=new Ht;G.setAttribute("position",new nt([-3.53,8.75,0,3.53,8.75,0,0,11.67,0],3)),G.setAttribute("uv",new nt([0,0,2,0,1,1],2)),G.computeVertexNormals(),L(Ce,G,m,0,0,N*3.17).rotation.y=N===1?0:Ft}k(Ce,7.24,6.77,8.91,2.85),P(Ce,u,0,4.08,3.7,6.97,.25,1.69);for(let N=0;N<12;N++){let G=N*.595-3.267;P(Ce,g,G,3.925,3.75,.16,.28,2.11),P(Ce,u,G,4.61,4.42,.11,1.04,.11)}P(Ce,p,0,5.06,4.41,6.96,.122,.16);for(let N=0;N<4;N++)P(Ce,N%2?w:y,2.3-.46*N,4.52,4.57,.46,1+l()*.65,.08);P(Ce,g,-1.07,6.87,4.82,.35,.36,4.83),F(Ce,u,[-1.07,5.29,3.38],[-1.07,6.84,5.65],.27);for(let N of[6.9,4.8,3.73])P(Ce,v,-1.07,6.87,N,.395,.4,.12);for(let N of Gt)E(Ce,v,-1.07+N*.123,6.32,6.88,.029,.97);P(Ce,f,-1.07,5.72,6.88,.39,.5,.34),E(Ce,v,-1.07,5.3,6.88,.051,.47),O(Ce,v,-1.07,4.96,6.88,.18,.045).rotation.y=Ft/2;for(let N=0;N<9;N++)P(Ce,M,6.67-N*.41,.0665*N,4.12,.42,.133*(N+1),2.13),P(Ce,x,6.67-N*.41,.133*(N+1),4.12,.44,.066,2.23);P(Ce,M,.59,.56,3.62,6.34,1.23,1.42);for(let N=0;N<5;N++){let G=c(Ce,2-N*.94,1.2,3.4);Pe(G,0,0,0,.83)}for(let N=0;N<8;N++){let G=2.7-N*.78;P(Ce,v,G,3.54,3.42,.055,.17,.14),N!==5&&P(Ce,N%3?y:w,G,3.03,3.42,.56,1.04,.112)}P(Ce,u,0,3.62,3.39,6.08,.089,.092),P(Ce,u,1.98,.99,5.85,1.79,.15,.65);for(let N of Gt)for(let G of Gt)P(Ce,g,1.98+.69*N,.47,5.85+.22*G,.094,.95,.1);Pe(Ce,1.97,1.045,5.82,.83);for(let N=0;N<3;N++)P(Ce,N%2?f:y,2.04,1.14-.1*N,6.13+N*.04,.75,.3,.04);q(Ce,4.57,0,2.34),H(Ce);let tt=c(h,6.96,1.22,1.89);P(tt,u,0,1.34,.83,.15,2.7,1.73);for(let N of[.23,2.35])P(tt,v,-.09,N,.83,.085,.134,1.66);H(tt);let Tt=c(h,0,-.015,11.3);for(let N of Gt){for(let G=0;G<11;G++)P(Tt,G%4?x:M,4.35*N,.16+.32*G,0,1.26+l()*.12,.304,1.44+l()*.14);if(P(Tt,g,N*3.71,1.72,-.38,.29,3.8,.26),N===-1)P(Tt,M,-9,2.18,0,8.65,5.46,1.13);else{P(Tt,M,10.73,2.18,0,7.44,5.46,1.13),P(Tt,u,5.83,3.31,0,2.49,.33,1.13);for(let G of Gt)P(Tt,g,5.83+G*.96,1.55,0,.2,3.21,1)}for(let G=0;G<16;G++){let ae=3.86*N*ao((G+.5)*Ft/32),R=2.91+2.42*wi((G+.5)*Ft/32);P(Tt,x,ae,R,0,.64,.44,1.52).rotation.z=N*(G+.5)*Ft/32,P(Tt,g,ae*.91,R-.29,.54,.42,.49,.35).rotation.z=N*(G+.5)*Ft/32}for(let G=4.3;G<13;G+=1.38)P(Tt,x,G*N,5.43,0,.84,1.25,1.26)}P(Tt,M,0,5.75,0,14.18,1.86,1.45),P(Tt,g,0,4.81,0,8.13,.37,1.66);for(let N=-9;N<=9;N++){let G=4.6-.017*N*N;P(Tt,u,.385*N,(G+5.23)/2,.28,.13,5.23-G,.21),E(Tt,v,.385*N,G-.16,.28,.145,.43,.015,4)}H(Tt);let gt=c(h,0,0,15);for(let N of Gt){for(let G of[-1.12,2.7])E(gt,g,N*1.82,1.75,G,.075,3.57,.097),F(gt,T,[N*1.82,3.54,G],[N*2.35,.04,G+.6],.044,.045,!0);P(gt,u,N*1.85,3.52,.8,.128,.16,4.03)}P(gt,M,-2,-.13,-1.23,1.53,.28,1.38);for(let N=0;N<12;N++)P(gt,v,-2.62+N*.113,.026,-1.23,.084,.066,1.25);for(let N of Gt)P(gt,v,-2,.04,-1.23+N*.42,1.32,.08,.063);P(gt,u,1.72,.76,-1.11,.22,1.63,.24);for(let N=0;N<5;N++)O(gt,T,1.72,1.26+N*.05,-1.11,.18,.033).rotation.x=Ft/2;for(let N=0;N<3;N++)ie(gt,-3.3,.04,.65+N*.9,.88);q(gt,2.7,.1,.78),H(gt);let Oe=c(h,0,3.56,13.86),xt=c(h,0,3.52,13.8);for(let N of Gt)P(xt,w,N*.94,.11,1.9,1.96,.07,4.06).rotation.z=-N*.1;for(let N=0;N<22;N++){let G=(N-10.5)*.177,ae=1.008+ui(G)*.24+.075*ao(N*2.24);P(Oe,N%4?y:w,G,-ae/2,.055*wi(N),.197,ae,.11)}H(xt),H(Oe);let An=c(h,-2.52,.07,13.8);ie(An,0,0,0,.98),H(An);let Dt=c(h,3,.06,13.46);Pe(Dt,0,0,0),H(Dt);let Zt=c(h,-2,.1,13.12);P(Zt,p,0,0,0,.63,.089,.29),E(Zt,I,.08,.059,0,.118,.043),P(Zt,d(5538744),-.17,.057,0,.045,.045,.32),H(Zt);let rn=c(h);for(let[N,G,ae,R,b,z]of om)Q(rn,N,t(N,G)-.1,G,ae,R,b,z);for(let N of Gt)for(let G=0;G<7;G++){let ae=-7-G*5.4,R=N*(17+l()*3);N<0&&ae<-13&&ae>-32||Q(rn,R,t(R,ae)-.48,ae,4.7,4.2,3.6+l()*2.2,-N*(.5+l()*.85),!1)}for(let N of[-16,-7,4,13])Q(rn,N,t(N,-48.3),-48.3,5.7,5.3,4+l()*2.6,.37,!1);for(let[N,G,ae]of[[0,-45.47,6.6],[14,-36.92,4]]){let R=c(rn,N,t(N,G-1)-.37,G);P(R,M,0,1.31,0,ae,5.25,3.4),P(R,S,0,1.12,1.77,2.69,2.98,.22),P(R,u,0,1.12,1.94,2.48,2.76,.14);for(let b of Gt)P(R,x,b*1.42,.84,1.96,.37,2.73,.54);for(let b of[.1,1.86])P(R,v,0,b,2.04,2.62,.12,.08);le(R,0,2.21,1.94,1.23,.38),k(R,ae,3.77,4.16,2.57)}H(rn);let on=c(h,-18.48,.67,-27.76,1.21);Q(on,0,-.11,0,5.67,4.88,3.42,.09),ee(on,-2.34,1.11,3.08,1.69,.67).rotation.y=-Ft/2,P(on,f,1.37,1.89,2.79,.73,1.9,.05),H(on);let W=c(h);for(let N=0;N<21;N++)P(W,N%3?u:p,-16.63+N*.31,.614,-27.64,.286,.15,1.87);for(let N of Gt){P(W,g,-13.7,.46,-27.64+N*.74,6.42,.19,.19);for(let G=0;G<5;G++)E(W,g,-16.28+G*1.23,.38,-27.64+N*.74,.079,2.35,.1);P(W,p,-13.8,1.39,-27.64+N*.74,5.08,.14,.12)}H(W);let vn=[];for(let[N,G,ae]of[[-8.52,6.54,2.4],[10,7.2,-10],[-18,6,-28],[-11,7,-9]])for(let R=0;R<8;R++){let b=new zs(new ss({map:r,depthWrite:!1,transparent:!0,color:12305862}));h.add(b),vn.push({o:b,x:N,y:G,z:ae,id:R*.125})}let Ut=-1e4,rt=0,pe=0;return function(G){let ae=au(.17,su(0,G-pe));pe=G,Sf&&(Ut=G,Sf=!1);let R=G-Ut,b=au(1,su(0,R/3.5));ri.permanent?ge.rotation.x+=ae*.46:R<3.6&&(ge.rotation.x=Ft*1.41*b*b*(3-2*b)),it.rotation.z=ri.permanent?.46*su(0,wi(G*3)):.57*su(0,wi(au(1,b*1.5)*Ft)),Ue.visible=ri.permanent||R<3.15,Ue.scale.y=ri.permanent?1:au(1,R*2),rt+=((ri.coverOpen?1:0)-rt)*(1-Math.exp(-ae*5.5));let z=e.position.z>13.3&&e.position.z<19.97&&ui(e.position.x)<3;Oe.visible=xt.visible=!z,Oe.scale.y=1-rt*.89,An.position.x=ri.drained?-3.24:-2.52,Dt.visible=!ri.carried,ri.delivered?(Dt.visible=!0,Dt.position.set(6.26,1.28,1.08)):Dt.position.set(3,.06,13.46),Zt.visible=!!ri.drained&&!ri.carried&&!ri.delivered,tt.rotation.y=ri.doorOpen?-1.42:0,ye.intensity=7+1.3*wi(G*13)+1.2*wi(G*23.1),Fe.material.opacity=.61+.093*wi(G*16);for(let{o:K,x:Y,y:re,z:se,id:j}of vn){let $=(G*.18+j)%1;K.position.set(Y+$*$*1.42,re+$*3.85,se+$*.44+.23*wi(G+j*9)),K.scale.setScalar(.85+$*2.58),K.material.opacity=.21*wi($*Ft)}}}function um(){return ri.lowWater?-.31:0}var wi,ao,Ft,ui,su,au,Gt,ri,Sf,om,wf=ai(()=>{so();bf();({sin:wi,cos:ao,PI:Ft,abs:ui,max:su,min:au}=Math),Gt=[-1,1],ri={coverOpen:!1,drained:!1,carried:!1,delivered:!1,doorOpen:!1,wheel:!1,permanent:!1,lowWater:!1},Sf=!1;om=[[11,-10,5.6,5.65,5.2,-.8],[-11.4,-9,6.1,5,4.05,.8],[10.5,-18.5,5.1,5,4,-.23],[8.6,15,4.2,5.1,5,-1.23],[-10,16,5.3,6.3,3.8,1.87],[9.4,-43,6.4,5,6.5,-.4],[-10.8,-42.9,5.2,5.4,4,.27]]});function lo(n){let e=["Auto","Performance","Balanced","High"],t=localStorage.quality||"Auto";return n&&(t=e[(e.indexOf(t)+1)%e.length],localStorage.quality=t,uu(),hn.shadowMap.enabled=t==="High"||t==="Auto"&&!hr,hn.shadowMap.needsUpdate=!0),t}function uu(){un.aspect=innerWidth/innerHeight,un.updateProjectionMatrix(),hn.setSize(innerWidth,innerHeight),hn.setPixelRatio({Performance:.55,Balanced:.85,High:Math.min(devicePixelRatio,1.5)}[lo()]??(hr?.72:Math.min(devicePixelRatio,1,Math.sqrt(23e5/(innerWidth*innerHeight)))))}function de(){return Tf=Tf*16807%2147483647,Tf/2147483647}function ur(n){return(2.6*Qe(n*.154)+1.4*Qe(n*.32))*cr.smoothstep(-1,13,-n)}function Il(n,e){return Math.hypot((n+16)/7,(e+22)/8)}function wn(n,e,t=!1){if(!Zs&&!t){let s=cm(n,e);if(s!==void 0)return s}let i=Av(n,e);if(Zs||Bt)return i;let r=Il(n,e);return!t&&Math.abs(e+19)<1&&n<-8.2&&n>-13.2?.445:cr.lerp(-.98+Math.min(1,r)*.38,i,cr.smoothstep(r,.87,1.18))}function Av(n,e){if(Zs)return 0;if(e>=-5.3&&e<21&&en(n)<13)return .012*Qe(n*2+e)+.009*nn(e*2.7);if(!Bt){let i=cr.smoothstep(en(n-ur(e)),2,10);return .16*Qe(e*.49)+.11*Qe(e*.85+n*.59)+i*(.56*nn(n*.63+e*.32)+.28*Qe(e*.87))+Rl(0,en(n)-11)*.54+Rl(0,-e-39)*.43}n=Math.round(n),e=Math.round(e);let t=Rl(0,en(n)-5);return Math.round((pm(1,t/4)*(.5*Qe(e*.48+n*.25)+.43*nn(n*.85))+Rl(0,en(n)-11)*.38+Rl(0,-e-39)*.43)*3)/3}function qr(n,e,t=1){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let r=new jo(i);return r.colorSpace=Bn,r.wrapS=r.wrapT=Or,r.repeat.set(t,t),r.anisotropy=1,r}function Oi(n,e=1,t=!1){let i=n+e+t;if(Af.has(i))return Af.get(i);let r=Ev.load(n+".webp",()=>{hn.shadowMap.needsUpdate=!0});return r.colorSpace=t?lr:Bn,r.wrapS=r.wrapT=Or,r.repeat.set(e,e),r.anisotropy=hr?2:6,Af.set(i,r),r}function js(n,e,t=1,i=.045){let r=Oi(n,t);return new On({map:r,color:e,bumpMap:hr?null:r,bumpScale:i,roughness:.89})}function Cv(){let n=new sr(112,112,256,256).rotateX(-Ti/2),e=n.attributes.position,t=[];for(let m=0;m<e.count;m++){let _=e.getX(m),S=e.getZ(m),v=en(_-ur(S));e.setY(m,wn(_,S,!0));let T=cr.smoothstep(pm(v-(S>-6?1.9:0),S<-13&&S>-32&&_<-4?en(_+7.5+.24*Qe(S))+.84:100)+de()*.65+.22*Qe(S*1.6),1.55,3.35),w=.8+.22*de()+.17*Qe(_*.78+nn(S*.8))+.09*Qe(S*1.22);for(let y of[-1,1])w*=1-.56*Math.exp(-((_-y*4.85)**2+(S-3.8)**2)*.6),w*=1-.62*Math.exp(-((_-y*9)**2+(S+10)**2)*.066);let f=(y,A,I,L,P)=>{w*=1-P*Math.exp(-((_-y)**2/I+(S-A)**2/L))};f(0,11.44,42,1.94,.76),f(-1.3,15,12,5,.45),f(-5,1.48,4.3,28,.86),f(-4.22,-1.7,1.2,5,.68),f(5.3,3.8,4,22,.86),f(5.3,8.12,3,3,.75),S>-6&&S<17&&_<-3.76&&_>-5.11&&S<4.2&&e.setY(m,-.23),t.push(T,cr.smoothstep(en(_),10,16),w)}n.setAttribute("color",new nt(t,3)),n.computeVertexNormals();let i=Oi("brownmudrocks01",33),r=new On({map:i,vertexColors:!0,bumpMap:hr?null:i,bumpScale:.061});for(let m of["forestground04","mossycobblestone","rockface03"])Oi(m);r.onBeforeCompile=m=>{m.vertexShader=`varying vec3 wp;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position;`),m.uniforms.leaves={value:Oi("forestground04")},m.uniforms.paving={value:Oi("mossycobblestone")},m.uniforms.cliff={value:Oi("rockface03")},m.fragmentShader=`varying vec3 wp;uniform sampler2D leaves,paving,cliff;
`+m.fragmentShader.replace("#include <color_fragment>",`
 vec3 lawn=texture2D(leaves,vMapUv*1.32).rgb*vec3(.92,1.55,.47)+vec3(.042,.063,.012);
 vec2 wrld=wp.xz;
 vec3 mud=texture2D(leaves,vMapUv*.41).rgb;
 vec3 cob=texture2D(paving,vMapUv*.82 + vec2(.003,.004)*sin(wp.xz*1.7)).rgb;
 float brightness=smoothstep(.04,.31,cob.r);
 cob*=.55+.83*brightness;
 float urban=smoothstep(-11.,-2.,wrld.y);
 vec3 path=mix(diffuseColor.rgb*1.16,cob*.97,.14+.59*urban);
 float groove=1.-smoothstep(.06,.21,abs(abs(wrld.x+.17*sin(wrld.y*.5))-1.06));
 float pool=smoothstep(.13,.21,mud.r+.08*cob.g+groove*.121);
 float wet=pool*urban*(1.-smoothstep(2.35,4.,abs(wrld.x)));
 float rim=1.-smoothstep(.01,.17,abs(abs(wrld.x+.17*sin(wrld.y*.5))-1.32));
 path=mix(path,vec3(.035,.045,.06)+vec3(.36,.44,.55)*smoothstep(.085,.29,mud.g+texture2D(paving,wp.xz*vec2(.43,3.7)).r*.24),wet*.76);
 path*=1.-.51*rim*urban;
 float border=abs(wrld.x)+sin(wrld.y*2.)*.13+mud.r*2.;
 path=mix(path,mud*vec3(.6,.64,.48),smoothstep(3.1,4.5,border)*urban*.79);
 float shade=smoothstep(.05,.4,texture2D(leaves,wp.xz*.099).g);
 lawn*=.72+.56*shade;
 path*=.78+.38*shade;
 diffuseColor.rgb=mix(mix(path,lawn,vColor.r),texture2D(cliff,vMapUv*.65).rgb*.66,vColor.g)*vColor.b;`)};let s=Yt(st,n,r,0,0,0);s.castShadow=!1;let a=new il(1,1),o=a.attributes.position;for(let m=0;m<o.count;m++){let _=o.getX(m),S=o.getY(m),v=o.getZ(m),T=1+.14*Qe(_*11+S*32+v*13);o.setXYZ(m,_*T,S*T,v*T)}a.computeVertexNormals();for(let m=0;m<240;m++){let _=(m%2?1:-1)*(12.7+de()*12),S=de()*65-47,v=de()*3+1;Il(_,S)<1.46||en(_)<17||(Yt(Kt,a,gs,_,wn(_,S)-.63,S,v,v*(.42+de()),v*.94).rotation.y=de()*6)}for(let m=0;m<670;m++){let _=de()*57-44,S=ur(_)+(de()-.5)*8,v=de()**3*.17+.03;_>-6&&en(S)<3.1||(Yt(Kt,_m,gs,S,wn(S,_)-.016,_,v*1.42,v*.51,v).rotation.y=de()*6)}let l=new gn({map:Oi("twigdiff"),alphaMap:Oi("twigalpha",1,!0),side:tn,alphaTest:.37}),h=new gn({map:Oi("ferndiff"),alphaMap:Oi("fernalpha",1,!0),side:tn,alphaTest:.4});function c(m,_,S){let v=new sr(1,1,1,2).translate(0,.5,0),T=v.attributes.uv;for(let A=0;A<T.count;A++)T.setXY(A,_[0]+T.getX(A)*_[2],_[1]+T.getY(A)*_[3]);let w=new Wa(v,m,S),f=new Rn,y=0;return w.count=0,st.add(w),(A,I,L,P,E,F,O,H)=>{y>=S||(f.position.set(A,I,L),f.rotation.set(E,P,0,"YXZ"),f.scale.set(F,O,1),f.updateMatrix(),w.setMatrixAt(y,f.matrix),w.setColorAt(y++,new Ze().setScalar(H)),w.count=y)}}let d=c(l,[.293,.223,.348,.38],22e3);for(let m=0;m<(hr?126:205);m++){let _=(m%2?1:-1)*(10.7+de()*27),S=de()*73-55;if(Il(_,S)<1.36||en(_)<15||en(S+10)<5&&en(_)<15)continue;let v=wn(_,S)-.52,T=6+de()*10;Ke(Kt,lu,_,v+T*.46,S,.058,T,.27,7);for(let w=0;w<(hr?52:94);w++){let f=w*2.399+m,y=de(),A=.15+.85*y,I=T*(.24-.195*y);d(_,v+T*A,S,f,1.49-A*.86+de()*.48,I*1.65,I*1.51,.11+y*.24+de()*.26)}}let u=qr(256,m=>{for(let _=0;_<130;_++){let S=de()*6.28,v=98*Math.sqrt(de()),T=128+v*nn(S),w=128+v*Qe(S);for(let f=0;f<52;f++)m.fillStyle=["#24311c","#435126","#697932","#3e5223","#72833a","#566b2f"][Math.floor(de()*6)],m.beginPath(),m.ellipse(T+de()*43-22,w+de()*43-22,de()*4+2,2.4,S+de(),0,6.3),m.fill()}}),p=c(new gn({map:u,side:tn,alphaTest:.47}),[0,0,1,1],3900);for(let[m,_,S]of[[-19,-13,7],[-14,-32,7],[-15,-14,8],[-22,-29,11],[-8,-31,6],[9,-21,8],[12,-24,8],[9,-36,10],[13,3,7],[-14,3,9],[-12,21,8],[16,20,7],[13,-16,8],[-10,-5,9],[13,-4,9]]){let v=wn(m,_);Ke(Kt,lu,m,v+S*.38,_,.17,S*.85,.48,9);for(let T=0;T<8;T++){let w=T*2.39,f=It(Kt,m,v+S*.44+de()*S*.21,_);f.rotation.y=w,Ke(f,lu,0,1,1,.064,3,.18).rotation.x=.78;let y=m+Qe(w)*2.1,A=_+nn(w)*2.1;for(let I=0;I<23;I++){let L=1.53+de()*1.83;p(y+de()*2-1,f.position.y+.1+de()*2,A+de()*2-1,de()*6.28,de()*1.5,L,L,.19+de()*.58)}}}let g=c(h,[.059,.02,.19,.945],7e3);for(let m=0;m<(hr?300:640);m++){let _=de()*57-42,S=ur(_)+(m%2?1:-1)*(2.18+de()*8),v=wn(S,_);if(_>-5&&en(S)<9.1||Il(S,_)<1.02||en(_+19)<1.5&&S<-8||S<-11&&en(_+27.5)<2.1)continue;let T=.33+de()*.86;for(let w=0;w<10;w++)g(S,v-.04,_,w*2.4+m,.35+de()*.99,T*.37,T*(.48+de()*.65),.37+de()*.76)}let M=qr(128,m=>{for(let _=0;_<76;_++){let S=de()*128,v=de()*94;m.fillStyle=["#7b8231","#394d28","#a9a750","#989244"][_%4],m.beginPath(),m.moveTo(S,128),m.lineTo(S+de()*41-20,25+v),m.lineTo(S+3,128),m.fill()}}),x=c(new gn({map:M,side:tn,alphaTest:.48}),[0,0,1,1],15e3);for(let m=0;m<(hr?4400:7300);m++){let _=de()*64-44,S=ur(_)+(m%2?1:-1)*(1.79+de()*10),v=wn(S,_);if(_>-6&&en(S)<(_>10.9?3.9:8.7)||Il(S,_)<1.02||en(_+19)<1.5&&S<-8||S<-11&&en(_+27.5)<2.1||_<-13&&_>-32&&en(S+7.5+.24*Qe(_))<1.17)continue;let T=.21+.76*de()**2;for(let w=0;w<2;w++)x(S,v-.06,_,m+w*1.57,.14,T*1.4,T,.49+de()*.79)}}function It(n=st,e=0,t=0,i=0){let r=new ti;return n.add(r),r.position.set(e,t,i),r}function Iv(n){return n.isMaterial?n:(Ef.has(n)||Ef.set(n,new On({color:n,roughness:.83})),Ef.get(n))}function Yt(n,e,t,i,r,s,a=1,o=1,l=1){let h=new Qt(e,Iv(t));return n.add(h),h.position.set(i,r,s),h.scale.set(a,o,l),h.castShadow=h.receiveShadow=!0,h}function ke(n,e,...t){return Yt(n,xm,e,...t)}function ut(n,e,...t){return Yt(n,_m,e,...t)}function Ke(n,e,t,i,r,s,a,o=s,l=10){return Yt(n,new ls(s,o,a,l),e,t,i,r)}function Pl(n,e,t,i,r){for(let s=0;s<t;s++)n.fillStyle=de()<.5?"rgba(255,235,195,"+de()*r+")":"rgba(15,9,6,"+de()*r+")",n.beginPath(),n.ellipse(de()*e,de()*e,de()*i,de()*i*.65,de(),0,7),n.fill()}function Lv(n,e,t,i){t*=.48,i*=.8;let r=It(Kt,n,2,e);Ke(r,xs,0,t/2,0,i,t,i*1.18,12);for(let s of[t-1,t,t*.61])Ke(r,4341309,0,s,0,i*1.19,.45,i*1.15,12);if(!Bt)Yt(r,Ys,Rv,0,t+i*1.2,0,i*1.32,i*2.5,i*1.32);else for(let s=0;s<10;s++){let a=(10-s)*.25*i;ke(r,s%2?2961474:3619152,0,t+(s+.5)*i*.36,0,a,i*.36,a)}Ke(r,du,0,t+i*2.31,0,.05,3),ke(r,8658201,.78,t+i*2.31+.78,0,1.6,.77,.1);for(let s=0;s<12;s++){let a=It(r);a.rotation.y=s*Ti/6,ke(a,6050640,0,t+.5,i*1.07,i*.37,1,.65);for(let o=0;o<3;o++)ke(a,o===0&&s%3===0?Js:1381660,0,t-2.7-o*4,i*(1.02+o*.036),.38,1.62,.35)}}function Dv(){let n=(e,t)=>{let i=(r,s)=>Qe(e*r+t*s);return 17+t*5+4*i(6,1.3)+2.5*i(9,.88)+1.55*i(18,1.2)+.75*i(55,.34)+.5*i(103,1.2)+3.6*(1-en(nn(e)))};for(let e=0;e<3;e++){let t=69+e*27,i=370,r=8,s=[],a=[],o=[];for(let u=0;u<=i;u++)for(let p=0;p<r;p++){let g=u/i*2*Ti,M=p/(r-1),x=t*(.83+M*.15)+de()*.83,m=M*n(g,e)+.65*de(),_=new Ze([4216929,5861502,7967141][e]);if(_.multiplyScalar((.81+de()*.27+.15*Qe(g*22+e))*M+.3),s.push(Qe(g)*x,m-1.6,nn(g)*x),o.push(_.r,_.g,_.b),u&&p){let S=s.length/3-1;a.push(S,S-r,S-r-1,S,S-r-1,S-1)}}let l=new Ht;l.setAttribute("position",new nt(s,3)),l.setAttribute("color",new nt(o,3)),l.setIndex(a);let h=new Qt(l,new gn({side:tn,vertexColors:!0,fog:!1}));if(st.add(h),e>0)continue;let c=[];for(let u=0;u<2e3;u++){let p=u*Ti/1e3,g=60+de()*1.9,M=n(p,e)-3.4+de()*2.2,x=.36+de()*.83,m=g*Qe(p),_=g*nn(p);c.push(m-x,M-5,_,m,M+x*2,_,m+x,M-5,_)}let d=new Ht;d.setAttribute("position",new nt(c,3)),st.add(new Qt(d,new gn({side:tn,color:2112050})))}}function Gi(n,e,t,i,r,s=16777215){let a=new zs(new ss({map:Nv,blending:dl,depthWrite:!1,color:s}));return n.add(a),a.position.set(e,t,i),a.scale.setScalar(r),a}function Dl(n,e){return!Zs&&lm(n,e)}function Sm(n){Zs||(zv(n),If&&(If.position.y=-.31+um())),gm.position.copy(un.position),ym.forEach((e,t)=>{let i=(n*.93+t*.618)%1;e.position.y=-.28+i*(.65+.65*Math.abs(Qe(t))),e.material.opacity=.044*(1-i)});for(let e of Cf)e.uniforms.time.value=n;if(Pf.position.y=Qe(n*.6)*.52,Pf.position.x=Qe(n*.32)*1.6,Fv.forEach((e,t)=>e.intensity=16+Qe(n*9+t)*2),!Zs)for(let[e,t]of Uv.entries()){for(let i=0;i<t.count;i++)t.setZ(i,(1.23-t.getY(i))*.063*Qe(n*3+t.getX(i)*8+t.getY(i)+e));t.needsUpdate=!0}bm.forEach((e,t)=>{e.position.set(17*Qe(n*.09+t*.084),12+Qe(t)*1.21,-33+nn(n*.09+t)*7),e.children.forEach((i,r)=>i.rotation.z=(r?1:-1)*(.18+.43*Qe(n*6+t)))}),hn.render(st,un)}function Ll(n,e){let t=Yt(n,new sr(e,e),new gn({map:qr(64,i=>{let r=i.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#000c"),r.addColorStop(1,"#0000"),i.fillStyle=r,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),0,.073,0);t.rotation.x=-Ti/2,t.castShadow=!1}function Qs(n=8920353,e=0,t="000000",i={}){if(!Bt)return im(st,n,e,t,i,wn,Ll);let[r,s,a,o,l,h]=Array.from(t,Number),c=[r,s,a][Math.floor(e/2)],d=[null,4421717,3435949,8402093,13981977],u=[14148589,8906655,6409215,13993215,16759630][c],p=o?d[o]:oo,g=h?d[h]:ms;l&&(n=d[l]);let M=It(),x=It(M),m=[],_=[];Ll(M,1.55);for(let f of[-1,1]){let y=It(x,f*.155,.92,0);m.push(y),Bt?(ke(y,Hi,0,-.23,0,.255,.5,.28),ke(y,p,0,-.48,-.02,.261,.23,.26),ke(y,g,0,-.69,0,.23,.37,.229)):(Ke(y,Hi,0,-.224,0,.14,.5,.114),ut(y,p,0,-.475,-.02,.135,.153,.143),Ke(y,g,0,-.69,0,.111,.42,.092)),ke(y,g,0,-.843,-.048,.195,.16,.31);for(let A of[-.54,-.74])Ke(y,h?Pt:oo,0,A,0,.118,.053);if(y=It(x,f*.38,1.51,0),_.push(y),o>=2)for(let A=0;A<o-1;A++)Ke(y,Pt,f*.09,.19,A*.088-.07,.002,.22,.043).rotation.z=-f*.42;Ke(y,ms,0,-.33,0,.11,.58,.082);for(let A=0;A<3;A++){let I=It(y,0,-.07+A*.08,0);I.rotation.z=-f*.18,Bt?(ke(I,p,0,0,0,.37-A*.037,.13,.42-A*.024),ke(I,Pt,0,-.05,0,.381-A*.037,.025,.432-A*.024)):(Ke(I,p,0,0,0,.15-A*.027,.138,.184-A*.016),Ke(I,Pt,0,-.053,0,.188-A*.016,.021))}if(Ke(y,oo,0,-.497,0,.11,.24,.08),Ke(y,Pt,0,-.394,0,.114,.032),ut(y,ms,0,-.67,0,.098,.127,.097),e===0&&f<0){let A=It(y,-.08,-.52,0);A.rotation.z=Math.PI/2,Ke(A,Pt,0,0,0,.445,.087,.445,12),Ke(A,6299683,0,.044,0,.398,.048,.398,12),ut(A,Pt,0,.08,0,.16,.09,.16);for(let I=0;I<10;I++)ut(A,Pt,.34*Qe(I*.628),.075,.34*nn(I*.628),.033,.03,.033)}if(e>=4&&f>0){let A=It(y,.05,-.62,0);A.rotation.z=.14,c>1&&Yt(A,new Er(.24,.022,6,12),Pt,0,1.61,0),c>2&&Yt(A,new Er(.32,.021,6,8),u,0,1.61,0),Ke(A,Rf,0,.22,0,.037,2.26,.028);for(let I of[.13,1.18,1.33])Ke(A,Pt,0,I,0,.061,.084);for(let I of[-1,1])Ke(A,Pt,I*.095,1.48,0,.014,.45,.042).rotation.z=I*-.46;ut(A,new gn({color:c?u:e===4?16223487:16770950}),0,1.61,0,.112,.19,.112),Gi(A,0,1.62,0,.88+c*.21,c?u:e===4?13387007:16766071)}else if((e===2||e===3)&&f>0){let A=It(y,0,-.64,0);A.rotation.z=.31;for(let I of[-1,1])c>1&&ut(A,u,0,I*.82,.23,.065,.09,.065),c>2&&Gi(A,0,I*.84,.23,.66,u),Ke(A,ms,0,I*.28,0,.031,.6,.035),Ke(A,c?u:Pt,0,I*.69,.13,.024,.44,.032).rotation.x=.64*I;Ke(A,15658700,0,0,.266,.007,1.72)}else if(e<2&&f>0||e===1){let A=It(y,0,-.68,0);if(A.rotation.x=-.44,A.rotation.z=f*.51,Ke(A,ms,0,0,0,.028,.39),Ke(A,Pt,0,.18,0,.046,.069),ke(A,Pt,0,-.16,0,.36,.043,.053),Ke(A,u,0,-.69,0,.066+.012*c,1.04,.008,4),c>0&&ut(A,u,0,-.16,.045,.057,.063,.029),c>1)for(let I of[-1,1])ke(A,Pt,I*.175,-.21,0,.059,.18,.056).rotation.z=I*.43;c>2&&Gi(A,0,-.27,.046,.74,u)}}Bt?ke(x,p,0,1.287,0,.607,.596,.399):Ke(x,p,0,1.287,0,.35,.61,.26).scale.z=.705,ke(x,n,0,1.31,-.207,.24,.52,.021),ke(x,Pt,0,1.365,-.227,.113,.113,.032).rotation.z=Ti/4,Ke(x,ms,0,.91,0,.25,.32,.37).scale.z=.76,Ke(x,du,0,1.04,0,.292,.142).scale.z=.79;for(let f=0;f<13;f++)ut(x,Pt,.29*nn(f*.483),1.04,.226*Qe(f*.483),.022,.022,.021);if(Ke(x,n,0,1.61,0,.216,.139,.31),e>=2){let f=It(x,0,1.8,0);if(!Bt)ut(f,n,0,.04,.04,.26,.31,.29),Ke(f,n,0,-.06,0,.197,.26,.284),ut(f,Hi,0,.01,-.177,.16,.195,.112),Ke(f,n,0,.19,.09,.04,.32,.231).rotation.x=.46;else{ke(f,n,0,.05,.035,.53,.54,.51),ke(f,Hi,0,.01,-.231,.395,.362,.041);for(let y of[-1,1])ke(f,Js,y*.09,.03,-.258,.069,.04,.022);ke(f,n,0,.323,.119,.342,.085,.324)}if(e>=4)Ke(x,n,0,.552,0,.26,.85,.408),Ke(x,Pt,0,.181,0,.408,.051,.411),Ke(f,Pt,0,-.176,0,.284,.026,.29);else{let y=It(x,-.215,1.33,.27);y.rotation.z=.31,Ke(y,ms,0,0,0,.121,.81,.083),Ke(y,Pt,0,.39,0,.128,.052);for(let A=0;A<5;A++){let I=It(y,A*.036-.072,.45,.04*nn(A));I.rotation.z=(2-A)*.067,Ke(I,Rf,0,.072,0,.011,.44),ke(I,14471350,0,.225,0,.032,.11,.015)}}}else if(Bt){ke(x,oo,0,1.86,0,.502,.49,.48),ke(x,Hi,0,1.855,-.246,.477,.094,.031),ke(x,Pt,0,1.884,0,.054,.465,.538),ke(x,Pt,0,1.951,0,.527,.04,.509);for(let f of[-1,1]){ke(x,Js,f*.105,1.855,-.266,.071,.032,.02),ke(x,p,f*.227,1.78,-.131,.093,.26,.293);for(let y=0;y<3;y++)ke(x,Hi,f*(.07+y*.045),1.743,-.249,.021,.063,.021)}}else{Yt(x,new Ya(.191,16,12),oo,0,1.837,0,1,1.24,1.09),Ke(x,oo,0,1.785,0,.182,.239,.21,16),Ke(x,Pt,0,1.858,0,.2,.031,.2,16),ke(x,Hi,0,1.81,-.18,.285,.051,.041),ke(x,Pt,0,1.9,0,.033,.23,.424);for(let f of[-1,1])for(let y=0;y<3;y++)ke(x,Hi,f*(.05+y*.037),1.732,-.186,.016,.06,.02)}let S=It(x,0,1.57,.196),v=new sr(1,1,24,18),T=v.attributes.position;for(let f=0;f<T.count;f++){let y=T.getX(f),A=.5-T.getY(f);T.setXYZ(f,y*(.57+.27*A),-A*(1.18+(.075*de()+.04*Qe(8*y))*A**8),.085+.258*A+.047*nn(y*26+A*1.6))}v.computeVertexNormals();let w=qr(256,(f,y)=>{if(f.fillStyle=new Ze(n).getStyle(),f.fillRect(0,0,y,y),Pl(f,y,18e3,1,.32),f.strokeStyle="#e2bc73",f.lineWidth=3,f.strokeRect(10,-10,236,255),l)for(let A=0;A<l;A++)f.strokeRect(21+7*A,0,214-14*A,236-5*A);f.translate(128,97);for(let A of[-1,1])f.scale(A,1),f.beginPath(),f.moveTo(0,-46),f.lineTo(31,0),f.lineTo(0,54),f.stroke(),f.beginPath(),f.moveTo(0,31),f.lineTo(0,-25),f.lineTo(13,-6),f.lineTo(54,-30),f.lineTo(30,-9),f.lineTo(44,-13),f.lineTo(0,10),f.fillStyle="#efc981",f.fill()});Yt(S,v,new On({map:w,side:tn,color:16777215}),0,0,0);for(let f of[-1,1]){let y=ke(S,ms,.128*f,-.12,.139,.039,.398,.016);y.rotation.z=-f*.85,ut(S,Pt,f*.245,-.02,.132,.047,.047,.036)}return ut(S,Pt,0,-.23,.158,.077,.077,.023),M.animate=(f,y,A)=>{let I=y?Qe(f*11)*.65:0;m[0].rotation.x=I,m[1].rotation.x=-I,_[0].rotation.x=-I*.7,_[1].rotation.x=I*.65+A*2.7,S.rotation.x=-.06-(y?.3:.03)+Qe(f*4)*.027,x.position.y=y?en(I)*.11:Qe(f*2)*.008,x.rotation.y=A*-.6},M}function kv(n){let e=It(),t=n?2104346:5260606,i=[];Ll(e,1.9),ut(e,t,0,.69,0,.32,.38,.77),ut(e,3550762,0,.8,-.4,.385,.45,.44),ut(e,t,0,1.02,-.68,.275,.27,.325),ut(e,Hi,0,.95,-.95,.145,.114,.22);for(let r of[-1,1]){Yt(e,Ys,t,r*.16,1.263,-.62,.12,.28,.112),ut(e,Js,r*.14,1.066,-.918,.037,.026,.027);for(let s of[-.42,.45]){let a=It(e,r*.163,.64,s);i.push(a),Ke(a,t,0,-.27,0,.126,.61,.05),ut(a,Hi,0,-.55,-.03,.084,.093,.122)}}return ut(e,t,0,.612,.87,.146,.15,.49).rotation.x=.6,n&&e.scale.setScalar(1.46),e.animate=r=>i.forEach((s,a)=>s.rotation.x=Qe(r*10)*(a===0||a===3?.34:-.34)),e}function Mm(n){if(!Bt)return kv(n);let e=It(),t=n?2104346:5260606,i=[];Ll(e,1.9),ke(e,t,0,.68,0,.52,.56,1.29),ke(e,3682090,0,.84,-.38,.66,.66,.6),ke(e,t,0,1.02,-.68,.499,.48,.51),ke(e,10059893,0,.94,-1,.29,.17,.21),ke(e,Hi,0,1,-1.127,.17,.086,.061);for(let r of[-1,1]){ke(e,t,r*.17,1.32,-.63,.127,.218,.14),ke(e,Js,r*.14,1.07,-.94,.075,.045,.02);for(let s of[-.42,.45]){let a=It(e,r*.163,.64,s);i.push(a),Ke(a,t,0,-.27,0,.126,.61,.05),ut(a,Hi,0,-.55,-.03,.084,.093,.122)}}return ut(e,t,0,.612,.87,.146,.15,.49).rotation.x=.6,n&&e.scale.setScalar(1.46),e.animate=r=>i.forEach((s,a)=>s.rotation.x=Qe(r*10)*(a===0||a===3?.34:-.34)),e}function wm(n){Zs=n,Ov.forEach(e=>e.visible=!n),n&&!ou&&(ou=Gv()),ou&&(ou.visible=n),st.background=new Ze(n?856097:16303503),st.fog=n?new za(1513779,.026):Hv,hn.shadowMap.needsUpdate=!0}function Gv(){let n=It(),e=It(n);n.add(new Os(12177407,7824298,1.26));let t=new gn({color:7986943,fog:!1}),i=new On({color:6362932,map:Pv}),r=new On({map:xs.map.clone(),color:10065594});r.map.repeat.set(3,5),r.map.needsUpdate=!0,ke(e,r,0,-.24,-18,27,.48,82),ke(e,i,0,.01,-19,5,.02,72);for(let o of[-1,1]){ke(e,11897435,o*2.35,.03,-19,.09,.02,72);for(let l=12;l>=-53;l-=8){ke(e,xs,12*o,6,l,1,16,8);let h=It(e,o*9,0,l);Ke(h,4605530,0,4,0,.65,8,.88);for(let c of[.4,1,6.8,7.6])Ke(h,10323040,0,c,0,1.06,.31,1.03);for(let c=0;c<8;c++){let d=c*.785;Ke(h,6313061,nn(d)*.71,4,Qe(d)*.71,.105,7,.13)}for(let c=0;c<12;c++){let d=c*Ti/24;ke(h,5327715,-o*9*(1-nn(d)),7.8+7*Qe(d),0,1.38,1.46,1.36).rotation.z=o*d}if(ke(h,3222592,-o*1.65,1,0,.66,2,.66),Ke(h,Pt,-o*1.65,2.1,0,.57,.53,.27),Yt(h,Ys,Js,-o*1.65,2.74,0,.36,1.2,.36),Gi(n,o*7.35,2.7,l,5.3),l%16===-12||l===4){let c=new Rr(16745016,48,13);c.position.set(6.6*o,3,l),n.add(c)}}}ke(e,xs,0,9,-52,26,20,1.1);for(let o=0;o<24;o++){let l=It(e,0,8,-51.24);l.rotation.z=o*Ti/12,ke(l,t,0,3.55,0,.13,1.36,.1),ke(l,Pt,0,4.36,0,1.2,.21,.21),o%2===0&&ke(l,t,0,1.63,0,.085,2,.1)}for(let o of[.69,2.66,4.17])Yt(e,new Er(o,.077,6,48),t,0,8,-51);for(let o of[-8,-21,-31,-41])Yt(e,new Er(2.18,.03,5,50),Pt,0,.063,o).rotation.x=Ti/2;Gi(n,0,8,-50,13,4492031);let s=new Rr(4229887,480,32);s.position.set(0,7,-46),n.add(s);for(let o=0;o<96;o++){let l=(o%2?1:-1)*(3+de()*3.5),h=8-de()*54;Ke(e,16107142,l,.16,h,.063,.33),ut(e,Js,l,.39,h,.053,.105,.053)}e.updateMatrixWorld(!0);let a=new Map;e.traverse(o=>{if(!o.isMesh)return;let l=a.get(o.material)||[];l.push((o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld)),a.set(o.material,l)});for(let[o,l]of a)Yt(n,El(l),o,0,0,0);return n.remove(e),n}function Nl(n,e,t){let i=It(st,n,wn(n,e),e);if(t==="herb")for(let r=0;r<7;r++){let s=It(i);s.rotation.y=r*.9,ut(s,5411425,.15,.25,0,.09,.33,.068).rotation.z=-.49,ut(s,11436781,.27,.54,0,.095,.15,.084)}else if(t==="chest"){ke(i,Rf,0,.36,0,1,.65,.64);for(let r of[-1,1])ke(i,Pt,r*.36,.36,0,.064,.692,.682);ke(i,Pt,0,.46,.344,.14,.18,.04)}else Ke(i,xs,0,.71,0,.24,1.56,.4,6),Ke(i,Pt,0,1.42,0,.39,.093,.37),Yt(i,new rl(.31),new gn({color:9562111}),0,1.93,0,1,1.54,1);return Gi(i,0,t==="stone"?2:.71,0,1.91,t==="stone"?6937855:16762727),i}function Tm(n,e){return It(st,n,wn(n,e),e)}function Df(n,e,t){let{width:i,height:r}=e;Cl||(Cl=new ni(i,r,{samples:0}),Cl.texture.colorSpace=Bn);let s=Bt?n.clone():rm(n);s.visible=!0,s.position.set(0,0,0),s.rotation.y=t,cu.add(s);let a=hn.getClearAlpha();hn.setClearAlpha(0),hn.setRenderTarget(Cl),hn.render(cu,Lf);let o=new Uint8Array(i*r*4);hn.readRenderTargetPixels(Cl,0,0,i,r,o),hn.setRenderTarget(null),hn.setClearAlpha(a),cu.remove(s),s.traverse(c=>{c.isSkinnedMesh&&c.skeleton.dispose()});let l=e.getContext("2d"),h=l.createImageData(i,r);for(let c=0;c<r;c++)h.data.set(o.subarray(c*i*4,(c+1)*i*4),(r-c-1)*i*4);l.putImageData(h,0,0)}function Em(){let n=It(),e=It(n,0,.91,0),t=It(e,0,.15,-.32),i=6108453,r=3159091,s=11162918,a=11831882;Ll(n,1.9),ut(e,i,0,.02,0,.44,.43,.72),ut(e,s,0,.05,-.27,.33,.41,.42),ut(t,s,0,.28,-.14,.18,.46,.18).rotation.x=-.44,ut(t,r,0,.61,-.3,.235,.22,.33),Yt(t,Ys,a,0,.55,-.72,.18,.5,.16).rotation.x=-1.85,Yt(t,Ys,3680800,0,.45,-.91,.068,.19,.075).rotation.x=-2.64;let o=[];for(let l of[-1,1]){ut(t,16760130,.198*l,.64,-.4,.046,.048,.045),ut(t,1512207,.228*l,.64,-.416,.018,.028,.021);for(let c=0;c<5;c++)ut(e,c%2?r:4540220,l*(.36-.018*c),.12-.045*c,.12+.12*c,.12,.19,.44).rotation.x=.18,Yt(e,Ys,c%2?i:r,l*(.06+c*.038),.19,.67,.085,.85,.115).rotation.x=1.28,Yt(t,Ys,c%2?10959908:s,l*.04,.81-c*.019,-.34+c*.074,.05,.33,.065).rotation.x=.71;let h=It(n,l*.2,.88,0);o.push(h),ut(h,i,0,-.17,-.03,.153,.29,.18),Ke(h,a,0,-.44,.023,.064,.31,.043).rotation.x=-.61,Ke(h,8872757,0,-.697,.047,.045,.32,.034).rotation.x=.39;for(let c=-1;c<=1;c++)ut(h,a,c*.046,-.83,-.1,.034,.037,.153).rotation.y=-c*.32}return n.animate=(l,h)=>{let c=h?Math.sin(11*l):0;e.position.y=.91+.047*Math.abs(c)+.013*Math.sin(l*3),t.rotation.x=.1*Math.sin(l*4)-.19*Math.abs(c),t.rotation.y=.27*Math.sin(l*1.6),o[0].rotation.x=c*.5,o[1].rotation.x=-c*.5},n}var st,un,hn,Kr,Bt,fm,dm,hr,Qe,nn,en,Rl,pm,Ti,Tf,Zs,$s,Ev,Af,gs,Rv,mm,GS,lu,gm,Kt,Ef,xm,_m,Ys,Pv,Rf,du,Js,xs,Nv,Fv,Uv,vm,ym,Cf,If,zv,bm,hu,Bv,Pf,oo,Pt,ms,Hi,Ov,Hv,ou,Lf,cu,Am,Cl,fu=ai(()=>{sm();wf();wf();so();bf();st=new Ba,un=new Zn(54,1,.08,310),hn=new jh({antialias:!1});document.body.prepend(hn.domElement);Kr=hn.domElement,Bt=localStorage.landscape==="blocks",fm=hn.getContext(),dm=fm.getExtension("WEBGL_debug_renderer_info"),hr=dm&&/swiftshader|llvmpipe/i.test(fm.getParameter(dm.UNMASKED_RENDERER_WEBGL));uu();window.addEventListener("resize",uu);Kr.addEventListener("webglcontextlost",n=>{n.preventDefault();let e=document.createElement("dialog");e.id="lost",e.innerHTML="<p>Die Grafikkarte hat die Verbindung verloren.</p><button>Mit reduzierter Grafik neu laden</button>",e.querySelector("button").onclick=()=>{localStorage.quality="Performance",location.reload()},document.body.append(e),e.showModal()});Kr.addEventListener("webglcontextrestored",()=>{document.getElementById("lost")?.remove(),hn.shadowMap.needsUpdate=!0,uu()});({sin:Qe,cos:nn,abs:en,max:Rl,min:pm,PI:Ti}=Math),Tf=123;Zs=!1;st.background=new Ze(16303503);st.fog=new za(Bt?14726794:10663112,Bt?.014:.0115);$s=new $a(16773335,Bt?2.7:2.94);$s.position.set(-15,31,14);st.add($s,new Os(Bt?16774371:12769022,12234144,Bt?1.53:2.21));hn.shadowMap.enabled=lo()==="High"||lo()==="Auto"&&!hr;hn.shadowMap.type=Gs;$s.castShadow=!0;$s.shadow.mapSize.set(1024,1024);Object.assign($s.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.1,far:105});$s.shadow.normalBias=.035;$s.shadow.bias=-3e-4;hn.shadowMap.autoUpdate=!1;hn.shadowMap.needsUpdate=!0;qh.onLoad=()=>{window.assetsReady=!0};Ev=new ll,Af=new Map;gs=js("rockface03",11054525,1.3),Rv=js("roofslates02",7889751,2),mm=js("oakwoodplanks",5520172),GS=js("roughplaster03",15590086,2),lu=js("pinebark",9861476,2);gm=new Qt(new Ya(235,48,32),new li({uniforms:{skyMap:{value:Oi("sky",1,!0)}},side:Hn,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D skyMap;
float r(vec2 p){return fract(sin(dot(mod(p,1000.),vec2(12.99,78.233)))*43758.54);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}
void main(){
vec3 d=normalize(v);float h=max(d.y,0.);float s=distance(d,normalize(vec3(-.405,.288,-1.)));
vec2 p=d.xz/(h+.09)*2.;float a=.54,c=0.;for(int i=0;i<6;i++){c+=a*n(p);a*=.5;p=p*2.08+4.;}
vec3 col=mix(vec3(1.,.71,.46),vec3(.18,.32,.45),smoothstep(.0,.56,h));
col=mix(col,mix(vec3(1.,.8,.63),vec3(.27,.29,.37),smoothstep(.43,.85,c+h*.38)),smoothstep(.38,.62,c));
col+=vec3(1.,.68,.34)*(.108/(s+.056)+1.-smoothstep(.025,.028,s));vec2 coords=vec2(.65+atan(d.x,-d.z)/6.283,.424+asin(d.y)/3.142);
 vec3 panorama=texture2D(skyMap,coords).rgb;
 gl_FragColor=vec4(mix(mix(vec3(.79,.85,.89),vec3(.27,.53,.81),smoothstep(.0,.35,h)),vec3(.99,.97,.94),smoothstep(.46,.79,c)*.85)+.055*panorama,1.);}`}));st.add(gm);Kt=new ti;st.add(Kt);Ef=new Map;xm=new Fi,_m=new Ka(1),Ys=new tl(1,1,8);Pv=qr(512,(n,e)=>{n.fillStyle="#b8a78d",n.fillRect(0,0,e,e),Pl(n,e,800,28,.2),Pl(n,e,25e3,3,.4),Pl(n,e,6e4,1,.5)},37);if(Bt){let t=function(s){let a=new Wa(xm,e,s.length),o=new ot;s.forEach(([l,h,c,d,u,p,g],M)=>{a.setMatrixAt(M,o.makeScale(d,u,p).setPosition(l,h,c)),a.setColorAt(M,new Ze(g))}),a.receiveShadow=!0,a.castShadow=!0,st.add(a)},n=qr(16,s=>{for(let a=0;a<16;a++)for(let o=0;o<16;o++){let l=Math.floor(190+de()*65);s.fillStyle="rgb("+l+","+l+","+l+")",s.fillRect(a,o,1,1)}});n.magFilter=jt,n.minFilter=ml;let e=new al({map:n}),i=[],r=[];for(let s=-32;s<=32;s++)for(let a=-60;a<=26;a++){let o=wn(s,a),l=en(s-ur(a)),h=l+de()*.83<2.55,c=(h?[12685665,11501653,12555883,13935220]:en(s)>16?[6906713,6574916,7562837,5591876]:[7439929,7311421,8229175,9213757])[Math.floor(de()*4)];if(i.push([s,o-.6,a,1,1.2,1,c]),!h&&l<10&&de()<.44){let d=s+de()*.5,u=a+de()*.5,p=.21+de()*.37;i.push([d-.07,o+p*.42,u,.15,.076,.085,5866806],[d+.08,o+p*.56,u,.14,.08,.096,7574580]),i.push([d,o+p/2,u,.055,p,.058,5796397],[d,o+p,u,.16,.14,.16,[16757557,16772832,11962879,14174509][Math.floor(de()*4)]])}}for(let s=0;s<1800;s++){let a=s%58-42,o=ur(a)+(s%3?1:-1)*(2.68+s*.382966%1*7),l=wn(o,a),h=.06+.18*(.5+.5*Qe(s*8.35));i.push([o,l+h*.5,a,.085,h,.085,s%2?10660934:7442488])}t(i);for(let s=0;s<415;s++){let a=Math.round(de()*96-48),o=Math.round(de()*90-64);if(en(a)<(o<-35?16:12+de()*4))continue;let l=wn(a,o),h=.54+de()*.89,c=de()<.18?[9651481,13199905,14191141,16100155]:[1653038,2314307,3301444,4678446];r.push([a,l+3*h,o,h*.72,h*7,h*.72,4532771]);for(let d=0;d<7;d++){let u=[5,4,3,4,3,2,1][d]*h;r.push([a,l+(3.1+d)*h,o,u,h*1.04,u,c[Math.floor(d/2)]])}}t(r)}else Cv();Rf=Bt?3745567:mm,du=3156778,Js=new gn({color:16768389}),xs=Bt?new On({map:qr(256,(n,e)=>{n.fillStyle="#282425",n.fillRect(0,0,e,e);for(let t=0;t<12;t++)for(let i=-1;i<6;i++){let r=55+de()*40;n.fillStyle="rgb("+r+","+r+","+(r-4)+")",n.fillRect((i+t%2*.5)*e/6,t*e/12,41,20)}Pl(n,e,9e3,3,.35)},2)}):js("castlebrick01",10065045,2.7);for(let n of[[-9,-52,18,3],[6,-54,23,3.4],[1,-59,22,4],[12,-53,17,2.3],[-15,-54,22,2],[4,-50,13,2]])Lv(...n);ke(Kt,xs,0,7,-54,28,8,6);Dv();Nv=qr(128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fffac9"),e.addColorStop(.15,"#ff9124cc"),e.addColorStop(1,"#ff450000"),n.fillStyle=e,n.fillRect(0,0,128,128)});Fv=[];Uv=[];if(!Bt){for(let n=0;n<42;n++){let e=n*Ti/21,t=60+de()*12;Yt(Kt,new Ka(10+de()*8,1),gs,Qe(e)*t,1,nn(e)*t,1,.37+de()*.22,1)}for(let n of[-1,1]){let e=It(Kt,n*6.28,0,-29);e.scale.y=.74,ke(e,xs,0,2.6,0,1.82,6.3,1.75);for(let t of[1,5.4,6.2])ke(e,5260350,0,t,0,2.11,.37,2.13);for(let t=0;t<11;t++){let i=t*Ti/20;ke(e,xs,-n*6.28*(1-nn(i)),6+5.25*Qe(i),0,1.38,1.42,1.65).rotation.z=n*i}}ke(Kt,1643546,0,5,-50.85,4.1,6.2,.3);for(let n=-1.85;n<2;n+=.31)ke(Kt,du,n,5,-50.6,.1,6.2,.13)}vm=qr(64,n=>{let e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#ecffff"),e.addColorStop(1,"#eaffff00"),n.fillStyle=e,n.fillRect(0,0,64,64)}),ym=[],Cf=[];if(!Bt){let n=new li({uniforms:{time:{value:0}},vertexShader:"varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:`varying vec3 world;uniform float time;
 void main(){vec2 p=world.xz;
 vec3 v=normalize(cameraPosition-world);
 vec2 a=vec2(dot(v.xz,p),dot(v.zx,p*vec2(1.,-1.)));
 float w=.24*sin(19.*a.x+cos(6.*a.y+.43*time)+time)+.15*cos(43.*a.x+1.4*sin(3.*a.y-time))+ .13*sin(96.*a.x+sin(7.*a.y+.32*time)+time);
 float edge=length((p+vec2(16.,22.))/vec2(7.,8.));
 vec3 c=mix(vec3(.095,.23,.22),vec3(.31,.4,.24),smoothstep(.65,1.,edge));
 float refl=1.-abs(normalize(cameraPosition-world).y);
 float foam=1.-smoothstep(.1,2.4,length(vec2(p.x+17.5,abs(p.y+22.)-1.6))+.45*w);
 float mirror=1.-smoothstep(.24,1.61,abs(p.y+22.+w*1.65));
 vec3 base=mix(c*vec3(.69,.85,.96),vec3(.54,.65,.73),pow(refl,4.)*(.5+w*.33));
 base+=vec3(.05,.11,.14)*w+vec3(.57)*foam+vec3(.29)*smoothstep(.36,.5,w);
 base+=vec3(.28,.29,.28)*mirror*(1.-smoothstep(-16.,-9.,p.x))*(.68+w*.56);
 gl_FragColor=vec4(base,1.);}`}),e=Yt(st,new ks(1,80),n,-16,-.31,-22,7.6,8.7,1);If=e,e.rotation.x=-Ti/2,e.castShadow=!1,Cf.push(n);for(let t=0;t<38;t++){let i=de()*18-31,r=-24+de()*1.95;ut(Kt,gs,r,1,i,2.65,6+de()*3,2.6).rotation.y=de()*5}for(let t of[-1,1]){let i=-21.65+t*1.22;ut(Kt,gs,-21.45,6.44,i,2.21,.68,2.47);for(let r=0;r<20;r++){let s=r*2.39;ut(Kt,gs,-20.4+.84*nn(s),6.85+.22*Qe(r),i+Qe(s)*2.1,1.17,.54,.73),ut(Kt,4410657,-20.5+.88*nn(s),7.21+.28*Qe(r),i+Qe(s)*2.1,1.15,.25,.79)}for(let r=0;r<10;r++)ut(Kt,gs,-18.8+nn(r),.25+r*.52,i+t*(1.9+nn(r)*.41),1.31,.96,.78);for(let r=0;r<3;r++){let s=new li({transparent:!0,side:tn,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;vec3 p=position;p.z+=.45*(1.-v.y)*(v.y*3.)-.54*pow(v.y,18.);p.x*=.8+pow(1.-v.y,3.)*.63+sin(v.y*19.)*.036;p.x+=.094*sin(v.y*5.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 v;uniform float time;void main(){float y=v.y+time*.99;float x=v.x+.012*sin(y*13.+v.x*7.)+.01*sin(y*41.+v.x*8.);float n=sin(211.*x+sin(y*14.))+sin(74.*x+sin(y*4.))+sin(32.*x+sin(y*22.))+sin(y*69.+sin(x*21.)*3.)*.62;float a=smoothstep(.0,.24,min(x,1.-x)+n*.035);gl_FragColor=vec4(.68+n*.09,.75+n*.07,.81+n*.08,a*(.35+n*.122)*smoothstep(.0,.11,1.-v.y));}"}),a=Yt(st,new sr((t>0?2.38:1.31)+r*.14,7.8,10,42),s,-18.08+r*.12,3.38,i+r*.11);a.rotation.order="YXZ",a.rotation.y=Ti/2,a.rotation.x=-.23-r*.036,a.castShadow=!1,Cf.push(s)}for(let r=0;r<34;r++){let s=Gi(st,-17+de()*1.7,-.2,i+de()*2.2-1.1,2.4,12641023);s.material.map=vm,s.material.opacity=.044,ym.push(s)}for(let r=0;r<20;r++)ut(Kt,12047051,-18+de()*1.4,-.23+de()*.19,i+de()*2-1,.46,.12+de()*.16,.28)}for(let t=0;t<120;t++){let i=de()*6.28,r=-16+nn(i)*(7.3+de()*.5),s=-22+Qe(i)*(8.3+de()*.6);if(r<-17||wn(r,s)>.85||Math.abs(s+19)<1.5)continue;let a=.09+de()**3*.49;ut(Kt,gs,r,wn(r,s),s,a,a*.64,a*.93)}for(let t=0;t<570;t++){let i=de()*6.28,r=.9+de()*.13,s=-16+6.9*r*nn(i),a=-22+8*r*Qe(i);Qe(i*7)<-.2||(Ke(Kt,t%2?5002789:8223021,s,-.01,a,.003,.48+de()*1.3,.034,4).rotation.z=de()*.42-.21)}for(let t=0;t<14;t++)ke(Kt,mm,-8.4-t*.38,.42+de()*.035,-19,.357,.14,1.86).rotation.y=de()*.04;for(let t of[-9,-11,-13])for(let i of[-1,1])Ke(Kt,lu,t,.06,-19+i*.94,.118,1.52,.146)}zv=hm({scene:st,cam:un,height:wn,map:Oi,smoke:vm,flare:Gi,low:hr}),bm=[];for(let n=0;n<12;n++){let e=It(st);for(let t of[-1,1])ke(e,du,t*.28,0,0,.65,.045,.22);bm.push(e)}Kt.updateMatrixWorld();hu=new Map;Kt.traverse(n=>{if(n.isMesh){let e=hu.get(n.material)||[];e.push((n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld)),hu.set(n.material,e)}});for(let[n,e]of hu)Yt(st,El(e),n,0,0,0);st.remove(Kt);hu.clear();Kt=null;Bv=new Ht().setFromPoints(Array.from({length:620},()=>new X(de()*36-18,de()*7,de()*50-40))),Pf=new Jo(Bv,new Xa({color:16761178,size:.016,transparent:!0,opacity:.36}));st.add(Pf);oo=new On({color:10067368,metalness:.4,roughness:.43}),Pt=new On({color:13736524,metalness:.45,roughness:.44}),ms=Bt?3744027:js("brownleather",13018769),Hi=2236457;Ov=[...st.children],Hv=st.fog;Lf=new Hs(-1.11,1.11,1.35,-1.35,.1,12);Lf.position.set(0,1.42,5);Lf.lookAt(0,1,0);cu=new Ba,Am=new $a(16770750,3.8);Am.position.set(-2,3,4);cu.add(Am,new Os(16775935,10191762,2))});var Vi,Rm=ai(()=>{Vi=[{order:"Vorhut",name:"Eisenwache",role:"Besch\xFCtzer",icon:"ShieldBash",color:"#a32525",range:4,power:1,blurb:"Schwere Platte und Schild. Mit 3 provozieren, mit 5 blocken."},{order:"Vorhut",name:"Duellant",role:"Nahkampf",icon:"CrossedSwords",color:"#b65523",range:4,power:1.5,blurb:"Zwei Klingen, Rundumschl\xE4ge und kr\xE4ftige Hiebe."},{order:"Waldl\xE4ufer",name:"Langbogen",role:"Fernkampf",icon:"BowArrow",color:"#336544",range:27,power:1.18,blurb:"Schie\xDFe aus der zweiten Reihe. Pfeilhagel trifft mehrere Gegner."},{order:"Waldl\xE4ufer",name:"Frostj\xE4ger",role:"Fernkampf",icon:"FrozenArrow",color:"#28758a",range:22,power:1.04,blurb:"Verlangsame deine Gegner mit 3 f\xFCr sechs Sekunden."},{order:"Zirkel",name:"Feuermagier",role:"Magieschaden",icon:"Fireball",color:"#703693",range:21,power:1.35,blurb:"Feuerst\xFCrme und explosive Geschosse. Hoher Schaden auf mittlere Distanz."},{order:"Zirkel",name:"Lichtrufer",role:"Heiler",icon:"Healing",color:"#bb903a",range:22,power:.83,blurb:"Mit 2 heilst du den schwersten Verwundeten, mit 3 die Gruppe. Klicke f\xFCr gezielte Heilung auf ein Mitglied."}]});var Im,Cm=ai(()=>{Im={VisoredHelm:"M258.094 18.5c-74.34 0-138.073 62.498-156.188 148.438 52.758-7.697 102.23-22.044 153.938-45.094l4.125-1.813 3.967 2.064c49.424 25.667 97.648 41.026 150.657 46.406-17.66-86.744-81.71-150-156.5-150zm1.28 122.156c-57.41 25.148-112.883 39.993-172.53 47 6.724 32.847 6.91 65.935-.5 98.938 89.29 41.602 231.648 43.154 340.594-.125-10.762-32.516-11.727-65.66-1.188-98.408-59.03-4.235-112.628-20.06-166.375-47.406zm-13.5 33.125h18.72v127.75h-18.72V173.78zm-58.78 11.19h18.687v101.655h-18.686V184.97zm115.72 0h18.686v101.655h-18.688V184.97zm-171.72 14.905h18.687v79.28h-18.686v-79.28zm227.72 0h18.686v79.28h-18.688v-79.28zm38.748 116.75c-14.302 4.282-28.96 7.873-43.78 10.844l-19.22 64.06c26.114-17.337 48.002-43.31 63-74.905zm-277.53 2.875c13.95 28.257 33.448 51.85 56.562 68.53l-17.688-58.905c-13.397-2.61-26.387-5.826-38.875-9.625zm213.156 11.656c-51.63 8.175-104.745 8.588-153.72 1.438l20.845 69.5c18 8.52 37.49 13.187 57.78 13.187 18.588 0 36.507-3.92 53.22-11.124l21.875-73zm-195.5 47.156c-19.436 21.562-36.416 44.367-48.594 72.157 70.233-8.736 133.743 14.684 168.03 50.75 39.684-35.607 103.71-55.685 170.876-44.25-15.08-29.372-33.32-51.982-53.938-74-31.187 31.75-71.53 51-115.968 51-46.568 0-88.65-21.142-120.406-55.658z",Broadsword:"M491.844 22.533l-83.42 14.865L196.572 249.25c3.262 4.815 5.37 10.72 5.37 16.932 0 5.863-1.71 11.35-4.643 15.996-5.065-1.606-10.448-2.477-16.027-2.477-15.724 0-29.904 6.89-39.69 17.796l-9.112-9.113 17.237-17.237c-4.515-5.772-8.907-11.645-13.19-17.6l-19.443 19.44-13.215-13.215 21.828-21.827c-4.403-6.59-8.67-13.278-12.792-20.068l-40.802 40.803 58.314 58.314c-1.613 5.075-2.49 10.47-2.49 16.063 0 7.666 1.65 14.96 4.592 21.564l-72.14 72.14-14.56-14.56L21.013 437l14.558 14.56-8.607 8.608 27.246 27.246 8.606-8.61 14.56 14.56 24.798-24.8-14.557-14.556 72.158-72.16c6.586 2.922 13.858 4.562 21.498 4.562 5.593 0 10.988-.877 16.063-2.49l58.363 58.363L296.5 401.48c-6.797-4.127-13.486-8.395-20.068-12.793l-21.83 21.83L241.39 397.3l19.442-19.44c-5.962-4.29-11.835-8.683-17.603-13.194l-17.238 17.238-9.16-9.16c10.905-9.785 17.795-23.965 17.795-39.69 0-5.346-.806-10.51-2.285-15.39 4.703-3.04 10.288-4.817 16.265-4.816 6.21 0 11.776 1.77 16.52 4.955L476.98 105.95l14.864-83.417zm-66.227 53.012l13.215 13.215-191.684 191.68-13.214-13.213L425.617 75.545zM181.273 298.39c19.257 0 34.665 15.41 34.665 34.665 0 19.256-15.408 34.666-34.665 34.666-19.256 0-34.666-15.41-34.666-34.665s15.41-34.666 34.666-34.666z",SaberSlash:"M275.03 20c35.223 49.563 53.59 113.64 55.69 173.47C315.154 143 289.092 88.423 250.81 48.75c40.294 79.527 51.15 172.312 37.938 256.094-12.287-75.777-40.564-159.524-92.375-227.156 29.6 70.937 36.64 149.785 24.813 221.843-8.745-51.804-25.41-107.4-52.594-158.81 13.023 54.315 12.854 107.64 3.437 159.28l21.657 6.813 15 4.718-11.28 10.908c-10.68 10.332-19.868 21.905-27.345 34.343 93.614 35.486 232.952 64.53 298.032 41.376-41.02 56.466-210.332 13.822-309.313-18.687-1.514 3.775-2.918 7.594-4.124 11.467-3.014 9.686-5.023 19.61-6.062 29.657l176.47 66.375c98.5 31.095 150.5-24.62 158.655-81.72C505.253 254.472 485.016 105.66 426.06 20h-22.187c40.092 65.52 66.67 154.216 60.47 255.344-8.154-79.833-42.8-157.214-98.44-219.5 38.676 85.094 56.566 185.746 34.376 288.625.057-118.816-33.1-225.865-105.092-324.47H275.03zm-110.186 1.594c41.255 29.176 74.328 74.093 97.5 120.656-7.702-46.15-21.3-86.79-44-120.656h-53.5zm176.375 0c28.882 15.143 52.096 36.614 71.28 66.78-7.14-27.79-17.217-49.85-31.438-66.78H341.22zM123.686 304.406c2.528 21.65 1.07 43.31-4.062 64L18.812 336.344V366l91.938 29.094c-7.38 17.44-17.563 33.767-30.313 48.28l50.094 15.75c-3.038-24.898-1.136-49.885 6.282-73.718 7.446-23.92 20.223-46.108 37.032-65.22l-50.156-15.78z",ShieldBash:"M274.663 63.02L90.792 80.26l154.193 19.273c5.063-13.339 12.952-24.341 22.541-31.828a52.072 52.072 0 0 1 7.137-4.683zm19.832 12.803c-5.092.166-10.492 2.296-15.879 6.502-7.835 6.118-15.009 16.575-18.83 29.688-3.821 13.112-3.477 26.099-.289 35.927 3.188 9.829 8.73 16.071 15.633 18.395 6.903 2.324 14.766.596 22.601-5.522 7.835-6.117 15.01-16.574 18.83-29.687 3.822-13.113 3.48-26.1.292-35.928-3.189-9.828-8.73-16.07-15.633-18.394a19.017 19.017 0 0 0-6.725-.98zm166.85 9.485c-24.113 13.949-46.193 20.298-87.233 17.252L340.48 228.452c-.675 2.682-.318 6 1.922 10.87 2.243 4.876 6.355 10.89 11.836 17.607 9.99 12.242 24.527 27.16 39.573 44.238 14.56-5.5 28.23-12.828 38.972-20.19 11.841-8.113 20.234-16.95 21.965-19.939l42.027-118.22c-16.748-14.613-29.471-33.974-35.43-57.51zm-288.07 51.261L23.652 158.331l89.309 12.988 2.158-5.052zm286.265 2.325l16.941 6.078-39.123 109.037-37.212 19.181-8.247-15.998 30.913-15.933zm-259.842 4.394l-70.586 36.043-29.222 68.422 19.218 8.809 24.905-57.764 59.299-22.973-14.702 75.955-.963 1.477c-32.725 50.18-71.654 93.41-118.464 134.28L42.722 432.98l17.021 7.245 31.875-43.989 1.38-.906c45.476-29.872 75.93-62.333 112.255-94.492l4.533-4.012 5.426 2.686c23.365 11.571 42.934 24.117 62.107 37.705l8.924 6.324-69.006 65.643 24.649 39.794 17.67-10.308-20.078-28.477 8.224-5.004c29.884-18.186 49.986-39.43 71.938-66.039-23.653-35.6-42.006-49.433-71.592-71.267l9.908-7.227c34.703-25.312 38.132-54.476 41.61-79.449-9.203 4.441-19.498 5.772-29.473 2.414-13.488-4.54-22.924-16.472-27.465-30.473-.17-.522-.321-1.054-.479-1.584zm116.62 45.04c-1.355 7.027-3.324 14.17-6.092 21.349l14.056 9.666 5.938-22.223zm-174.243 97.476l-126.85 17.953 99.67 14.105a598.987 598.987 0 0 0 27.18-32.058zm91.781 82.73l-95.892 21.432 59.406 13.277z",Fireball:"M108.28 18.78c-1.2 6.05 1.1 13.32 9.095 19.876 15.883 13.01 36.716-3.12 27.875-19.875h-36.97zm174.564 0c13.572 15.575 25.36 48.026 21.687 77.22-3.915 31.118-22.083 59.048-73.624 67.094v.094c-1.964.284-3.904.743-5.812 1.343 4.17.89 8.657 2.86 13.344 6.22 24.482 17.577 3.918 55.804-26.125 36.47-8.196-5.266-12.213-12.31-13.032-19.19-4.615 11.776-2.376 25.68 12.47 37.126 42.122 32.48 76.872-19.863 48.844-50.437 35.076-12.994 54.042-38.53 60.594-65.97 17.85 2.145 40.616 8.678 58.156 22.22 19.867 15.337 34.025 38.73 29.844 79.25l-.032.405v.406c-.43 27.1 3.257 52.267 13.906 77.314-.175-.088-.355-.164-.53-.25 10.834 28.695-4.215 77.915-32.094 76.375-1.608-.09-3.144-.24-4.625-.47 10.87-3.895 19.736-14.11 20.187-31.47.57-21.935-30.486-31.816-48.688-21.28 1.853-10.077 5.738-19.852 11.125-27.53 2.282-2.24 4.347-4.612 6.188-7.095.204.627.43 1.27.72 1.906 9.98 22.058 34.89 7.416 25.186-11.405-4.35-8.457-11.074-10.648-16.686-9.03 3.504-11.767 3.415-24.225.406-35.72-3.952-15.098-13.013-28.82-26.625-37.03-7.976-4.812-17.48-7.51-27.844-7.44-.69.006-1.394.034-2.092.064-5.57.233-11.385 1.277-17.313 3.186-5.246.927-10.17 3.588-14.03 8.438-23.005 28.896 14.76 74.018 41.967 39.687 8.61-10.862 8.926-21.705 4.813-30.374 1.69.692 3.303 1.508 4.844 2.438 8.787 5.3 15.35 14.822 18.217 25.78 2.87 10.96 1.946 23.044-3.312 33.126-4.384 8.406-11.626 15.654-23.28 20.28-1.272.41-2.53.853-3.783 1.314 18.878 44.79-9.97 58.624-46.03 37.156-6.794 10.808-11.198 22.857-13.25 35.47 9.883-4.887 23.666-6.502 41.687-2.595 28.884 6.263 33.747 41 18.75 61.906.643-2.984 1.033-6.202 1.124-9.686.48-18.44-18.605-29.432-37-29.156-17.28.258-33.966 10.457-33.28 33.75.14 4.844 1.124 9.19 2.748 13.03-4.827-1.217-9.4-2.263-13.593-3.312-20.567-5.145-33.424-9.23-50.25-42.22-11.65-22.837-13.746-44.61-9.657-62.717.35-1.55.75-3.07 1.187-4.564.887-2.386 2.22-4.867 4.063-7.437 14.096-19.637 44.76-3.16 29.25 20.936-1.586 2.468-3.375 4.467-5.282 6.03 10.913-.16 22-6.1 29.69-20.56 13.784-25.93-8.35-51.58-31.5-51.688-1.84-.01-3.696.173-5.532.5-3.696-10.15-11.607-14.724-19.125-14.657-11.395.103-21.84 10.833-15.063 28.814 1.5 3.97 3.765 6.996 6.438 9.187-15.838 24.13-20.18 58.28-6.22 93.376-28.655 4.51-48 1-62.25-6.375-16.074-8.32-26.524-22.114-35.718-38.124-9.194-16.01-16.705-33.956-27.813-48.97-9.438-12.754-22.502-23.363-40.28-26.686v19c10.905 2.694 18.18 9.218 25.28 18.813 9.153 12.37 16.656 29.85 26.594 47.156 9.94 17.305 22.74 34.724 43.376 45.405 19.365 10.023 44.896 13.558 79.28 7.28 17.85 31.407 38.335 40.456 59 45.626 20.14 5.04 40.485 7.83 68.376 28.97 1.97 1.66 3.995 3.258 6.032 4.78.594.49 1.18.965 1.78 1.47l.095-.094c44.505 32.063 102.997 31.564 138.467-3.906 38.87-38.87 35.765-105.384-6.187-150.844-26.624-35.576-33.77-66.875-33.156-105.562h-.03c4.428-45.38-13.045-76.668-37.033-95.188-21.172-16.346-46.585-23.457-67-25.875 1.496-26.37-5.78-52.345-17.717-71.5h-23.22zM88.438 52.688c-3.178 0-6.483.374-9.907 1.188-5.71 1.356-10.715 4.073-15 7.75-.027.024-.064.038-.093.063-2.25 1.463-4.222 3.494-5.75 6.093-.033.058-.092.1-.124.157-2.415 4.2-3.617 9.88-2.907 17.063 2.628 26.407 40.834 27.546 39.313-3.875-.388-8.14-3.673-14.105-8.19-17.813 15.426 4.92 26.523 22.082 16.72 48.063-10.34 27.408-41.76 29.372-55.47 12.313 5.018 20.444 20.162 35.828 46.44 29.656 14.73-3.46 24.825-11.138 31-20.78.233 17.556-5.215 34.5-14.782 47.967-18.347 25.828-50.26 39.48-90.782 19.126v20.375c40.907 16.38 78.436 3.814 100.875-22.155 19.068 10 28.71 30.633 27.782 48.344-.462 8.83-3.42 16.56-8.75 22.25 1.273-11.394-3.145-22.947-14.906-28.064-35.92-15.636-71.766 35.453-29.125 53.906 2.805 1.213 5.5 2.042 8.095 2.563v.03c.085.01.165.024.25.033 3.398.657 6.63.743 9.625.375 14.957-.285 27.384-4.945 36.375-12.844 10.904-9.582 16.36-23.27 17.094-37.283 1.275-24.38-11.26-50.987-35.69-64.78 6.762-12.177 10.956-25.986 12.157-40.313 5.06 2.946 10.495 4.818 15.97 5.656 12.77 1.955 25.603-1.35 36.312-7.844 10.708-6.493 19.516-16.308 23.75-28.437 3.2-9.173 3.47-19.695-.032-30.064-3.167-14.78-14.114-27.622-29.438-27.625-2.21 0-4.495.248-6.875.814-30.3 7.19-32.07 68.89 1.625 70.062-7.1 3.967-15.24 5.71-22.53 4.594-7.578-1.16-14.436-4.948-20.095-13.906-2.58-13.888-8.185-27.66-17.25-40.344-7.554-12.997-20.047-22.31-35.688-22.313zm157.156 57.75c-4.71.03-9.694 2.802-13.156 9.532-9.705 18.82 15.205 33.46 25.187 11.405 5.02-11.105-3.04-20.995-12.03-20.938zm48.437 145.5c-19.927.602-18.62 25.754-.717 27.532 24.093 2.383 23.874-26.494 2.718-27.5-.686-.035-1.356-.052-2-.032z",WingedShield:"M133.813 37.28C103.96 66.698 96.25 109.353 110.28 145.47c-36.49-20.383-64.53-55.487-74.624-98.907-24.28 73.892 10.364 151.554 77.406 183.812-32.378 8.965-67.574-2.14-92.843-33.03 13.227 64.09 61.895 103.305 111.843 93.905-6.975 30.883-30.75 49.33-62.032 44.438 34.323 27.377 71.306 27 91.157 2.437 12.456 22.323 27.246 44.204 44.375 65.438l-23.125 12.062c16.96 26.955 42.62 53.035 75.907 77.125 31.79-23.093 55.416-48.452 72.437-74.28l-22.81-11.845c18.262-22.29 33.963-45.313 47.124-68.844 19.78 24.912 56.984 25.416 91.47-2.092-31.284 4.89-55.09-13.554-62.064-44.438 49.96 9.422 98.644-29.8 111.875-93.906-25.27 30.89-60.465 41.996-92.844 33.03 67.044-32.257 101.688-109.92 77.408-183.81-10.097 43.428-38.153 78.525-74.657 98.905 14.035-36.12 6.356-78.772-23.5-108.19 12.743 50.553-15.21 102.74-63.842 120.345-39.307 2.985-81.754 3.038-121.063.094-48.77-17.527-76.824-69.81-64.063-120.44zm252.156 130.595c-3.963 92.26-46.662 184.737-127.908 265.78-81.665-81.18-123.585-173.522-127.437-265.75 75.58 14.548 179.816 14.366 255.344-.03z",BootKick:"M364.2 78.46l-61.7 74.74-18.7-56.06-20.6 56.06c2.4 1.3 4.8 2.7 7.2 4-15.9 1.1-32.2 5.8-48.3 14.7 142.1 0 224.3 149.5 119.6 261.6 17.1-11.6 30.8-24.5 41.5-38.1-.1.3-.2.5-.3.8l54.2 18.6-26.2-56h67.3L424 321.4l69.1-37.4-71-18.7 67.3-74.7-89.7 18.7 46.7-93.5-91.6 56.1zM139 102.7c-1.6 0-3.4.7-6 2.2l-2 1.1h-2.3c-38.05 0-78.77 16.3-109.11 68.8-2.93 24.6 3.45 35 11.59 48.5 7.41 12.4 16.35 27.4 16.85 51.8 22.72-.4 52.37-3.6 82.27-31.7l-20.7-115 71.7 67.2c4.2-5.1 8.6-8.8 11.9-11.7 3.3-2.9 5.5-5 7-8-19.1-12.4-30-34.4-40.1-50.8-5.6-9.1-11-16.5-15.2-19.7-2.2-1.6-3.6-2.6-5.3-2.7zm-2.4 75.3l12.9 71.6-3.3 3.3C127 272.1 107 282 88.73 287.2L138 358.8l28.1 56c10.1 4.6 27.7 3.5 48.4-1.5l-3.6-35.8 33.3 26.6c59.1-21.7 126.1-65.4 123.7-101.4-24.3-51.9-86.9-103.8-139.1-51.9-14.2 16.5-22.3 34.9-30.5 67.4 1.7-32.8 1.9-51.3 12-67.9l-17-41.2c-.9 1.2-1.7 2.6-2.5 4.2l-5.3 10.6z",HealthPotion:"M192 17.65l16 34h96l16-34zm-9 53v51.95h32v22.2c-19.3-9-42.6-8.2-55-8.2-50.5 0-82.1 21.9-99.5 48-17.4 26.1-21.5 55.5-21.5 73 0 52.5 38.6 94.4 83.3 131C167 425.1 219 457.3 249.6 488l6.4 6.3 6.4-6.3c30.6-30.7 82.6-62.9 127.3-99.4 44.7-36.6 83.3-78.5 83.3-131 0-17.5-4.1-46.9-21.5-73s-49-48-99.5-48c-12.4 0-35.7-.8-55 8.2v-22.2h32V70.65zm18 18h110v15.95H201zm32 33.95h46v60.7l15.4-15.3c11.7-11.8 41.6-13.4 57.6-13.4 45.5 0 69.9 18.1 84.5 40 14.6 21.9 18.5 48.5 18.5 63 0 43.5-33.4 81.7-76.7 117-40.7 33.4-89 63.5-122.3 94.7-33.3-31.2-81.6-61.3-122.3-94.7-43.3-35.3-76.7-73.5-76.7-117 0-14.5 3.9-41.1 18.5-63s39-40 84.5-40c16 0 45.9 1.6 57.6 13.4l15.4 15.3zm-41 71c-64 0-80 48-80 80 0 64 80 96 144 144 64-48 144-80 144-144 0-32-16-80-80-80-32 0-48 0-64 48-16-48-32-48-64-48zm125.7 14.6c3.6-.1 5.9.3 5.8.6-16.5 7.3-33.9 24.4-44.6 41.7 0 0-3.2-17.7 9.9-31.9 7.4-8.1 21.1-10.3 28.9-10.4zM192 209.6c-24 21.5-41.3 58.2-47.2 90.4 0 0-19.5-23.7-7.7-53.4 9.8-24.5 50.1-36.5 54.9-37z",WolfHowl:"M255.563 22.094c-126.81 0-229.594 102.784-229.594 229.594 0 25.4 4.132 49.846 11.75 72.687 40.154-24.203 76.02-41.17 107.56-52.03-35.752 5.615-66.405 23.66-109.843 4 31.552-27.765 87.682-65.842 138.532-71.658 26.58-21.615 68.113-43.962 89.655-37.28 30.492-26.873 67.982-61.093 108.125-85.75 10.667 16.156 17.124 35.94 12.563 57.874-80.37 20.205-61.692 148.928 13.468 67.44 6.348 13.064 9.41 26.665 9.095 41.436-32.675 33.83-66.97 63.026-101.938 87.906.466 23.99-5.605 52.915-19 84.813-5.635 13.42-7.33 36.406 22.875 53.97 101.14-24.012 176.375-114.924 176.375-223.408 0-126.81-102.815-229.593-229.625-229.593zm3.312 164.375c-17.835 2.22-32.794 9.046-45.844 18.968 12.083-.036 25.612 2.882 37.5 6.156 6.208-6.698 10.236-18.52 8.345-25.125z",ShoulderBag:"M256 18.75c14.4 0 27.4 5.89 38.2 15.27 10.8 9.38 19.7 22.17 27.5 37.08C337.2 101 348 139.6 355.8 178c11.6 56.7 16.5 113 18.3 138.8H356c-1.8-25.8-6.7-80.5-17.8-135.2-7.7-37.6-18.4-75.1-32.5-102.2-7.1-13.59-15-24.55-23.3-31.79-8.4-7.25-16.8-10.86-26.4-10.86-9.6 0-18 3.61-26.4 10.86-8.3 7.24-16.2 18.2-23.3 31.79-14.1 27.1-24.8 64.6-32.5 102.2-11.1 54.7-16 109.4-17.8 135.2h-18.1c1.8-25.8 6.7-82.1 18.3-138.8 7.8-38.4 18.6-77 34.1-106.9 7.8-14.91 16.7-27.7 27.5-37.08 10.8-9.38 23.8-15.27 38.2-15.27zM374.9 334.8c0 11.3-.1 22-.3 32.1-80.2 18.9-159.1 18.1-237.2-.1-.2-10.2-.3-20.7-.3-32zm-1 50.6c-2.1 38.4-8.7 68.1-29.1 94.9v.1l-.1.1c.1-.1-2.7 2.1-7.8 4-5.2 1.8-12.4 3.5-20.8 4.8-16.8 2.6-38.5 4-60.1 4s-43.3-1.4-60.1-4c-8.4-1.3-15.6-3-20.8-4.8-5.1-1.9-7.9-4.1-7.8-4l-.1-.1v-.1c-20.4-26.8-27-56.7-29.1-94.9 77.6 17.4 156.3 18.2 235.8 0z",ScrollUnfurled:"M103.432 17.844c-1.118.005-2.234.032-3.348.08-2.547.11-5.083.334-7.604.678-20.167 2.747-39.158 13.667-52.324 33.67-24.613 37.4 2.194 98.025 56.625 98.025.536 0 1.058-.012 1.583-.022v.704h60.565c-10.758 31.994-30.298 66.596-52.448 101.43-2.162 3.4-4.254 6.878-6.29 10.406l34.878 35.733-56.263 9.423c-32.728 85.966-27.42 182.074 48.277 182.074v-.002l9.31.066c23.83-.57 46.732-4.298 61.325-12.887 4.174-2.458 7.63-5.237 10.467-8.42h-32.446c-20.33 5.95-40.8-6.94-47.396-25.922-8.956-25.77 7.52-52.36 31.867-60.452 5.803-1.93 11.723-2.834 17.565-2.834v-.406h178.33c-.57-44.403 16.35-90.125 49.184-126 23.955-26.176 42.03-60.624 51.3-94.846l-41.225-24.932 38.272-6.906-43.37-25.807h-.005l.002-.002.002.002 52.127-8.85c-5.232-39.134-28.84-68.113-77.37-68.113C341.14 32.26 222.11 35.29 149.34 28.496c-14.888-6.763-30.547-10.723-45.908-10.652zm.464 18.703c13.137.043 27.407 3.804 41.247 10.63l.033-.07c4.667 4.735 8.542 9.737 11.68 14.985H82.92l10.574 14.78c10.608 14.83 19.803 31.99 21.09 42.024.643 5.017-.11 7.167-1.814 8.836-1.705 1.67-6.228 3.875-15.99 3.875-40.587 0-56.878-44.952-41.012-69.06C66.238 46.64 79.582 39.22 95.002 37.12c2.89-.395 5.863-.583 8.894-.573zM118.5 80.78h46.28c4.275 15.734 3.656 33.07-.544 51.51H131.52c1.9-5.027 2.268-10.574 1.6-15.77-1.527-11.913-7.405-24.065-14.62-35.74zm101.553 317.095c6.44 6.84 11.192 15.31 13.37 24.914 3.797 16.736 3.092 31.208-1.767 43.204-4.526 11.175-12.576 19.79-22.29 26h237.19c14.448 0 24.887-5.678 32.2-14.318 7.312-8.64 11.2-20.514 10.705-32.352-.186-4.473-.978-8.913-2.407-13.18l-69.91-8.205 42.017-20.528c-8.32-3.442-18.64-5.537-31.375-5.537H220.053zm-42.668.506c-1.152-.003-2.306.048-3.457.153-2.633.242-5.256.775-7.824 1.63-15.11 5.02-25.338 21.54-20.11 36.583 3.673 10.57 15.347 17.71 25.654 13.938l1.555-.57h43.354c.946-6.36.754-13.882-1.358-23.192-3.71-16.358-20.543-28.483-37.815-28.54z",SpellBook:"M319.61 20.654c13.145 33.114 13.144 33.115-5.46 63.5 33.114-13.145 33.116-13.146 63.5 5.457-13.145-33.114-13.146-33.113 5.457-63.498-33.114 13.146-33.113 13.145-63.498-5.459zM113.024 38.021c-11.808 21.04-11.808 21.04-35.724 24.217 21.04 11.809 21.04 11.808 24.217 35.725 11.808-21.04 11.808-21.04 35.724-24.217-21.04-11.808-21.04-11.808-24.217-35.725zm76.55 56.184c-.952 50.588-.95 50.588-41.991 80.18 50.587.95 50.588.95 80.18 41.99.95-50.588.95-50.588 41.99-80.18-50.588-.95-50.588-.95-80.18-41.99zm191.177 55.885c-.046 24.127-.048 24.125-19.377 38.564 24.127.047 24.127.046 38.566 19.375.047-24.126.046-24.125 19.375-38.564-24.126-.047-24.125-.046-38.564-19.375zm-184.086 83.88c-1.191.024-2.36.07-3.492.134-18.591 1.064-41.868 8.416-77.445 22.556L76.012 433.582c78.487-20.734 132.97-21.909 170.99-4.615V247.71c-18.076-8.813-31.79-13.399-46.707-13.737a91.166 91.166 0 0 0-3.629-.002zm122.686 11.42c-2.916-.026-5.81.011-8.514.098-12.81.417-27.638 2.215-45.84 4.522V427.145c43.565-7.825 106.85-4.2 171.244 7.566l-39.78-177.197c-35.904-8.37-56.589-11.91-77.11-12.123zm2.289 16.95c18.889.204 36.852 2.768 53.707 5.02l4.437 16.523c-23.78-3.75-65.966-4.906-92.467-.98l-.636-17.805c11.959-2.154 23.625-2.88 34.959-2.758zm-250.483 4.658l-10.617 46.004h24.094l10.326-46.004H71.158zm345.881 0l39.742 177.031 2.239 9.973 22.591-.152-40.855-186.852h-23.717zm-78.857 57.82c16.993.026 33.67.791 49.146 2.223l3.524 17.174c-32.645-3.08-72.58-2.889-102.995 0l-.709-17.174c16.733-1.533 34.04-2.248 51.034-2.223zm-281.793 6.18l-6.924 30.004h24.394l6.735-30.004H56.389zm274.418 27.244c4.656.021 9.487.085 14.716.203l2.555 17.498c-19.97-.471-47.115.56-59.728 1.05l-.7-17.985c16.803-.493 29.189-.828 43.157-.766zm41.476.447c8.268.042 16.697.334 24.121.069l2.58 17.74c-8.653-.312-24.87-.83-32.064-.502l-2.807-17.234a257.25 257.25 0 0 1 8.17-.073zm-326.97 20.309l-17.985 77.928 25.035-.17 17.455-77.758H45.313zm303.164 11.848c19.608-.01 38.66.774 56.449 2.572l2.996 20.787c-34.305-4.244-85.755-7.697-119.1-3.244l-.14-17.922c20.02-1.379 40.186-2.183 59.795-2.193zm-166.606 44.05c-30.112.09-67.916 6.25-115.408 19.76l-7.22 2.053 187.759-1.27v-6.347c-16.236-9.206-37.42-14.278-65.13-14.196zm134.41 6.174c-19.63.067-37.112 1.439-51.283 4.182v10.064l177.594-1.203c-44.322-8.634-89.137-13.17-126.31-13.043zM26 475v18h460v-18H26z",TreasureMap:"M227.4 34.7c-10.1 0-20.2.2-30.2.5l6.1 65.6-61.1-62.5c-31.3 2.5-62.5 6.6-93.8 12.5l34.2 28.4-48-.6c35.1 100.2 6.9 182.6-.3 292.1L130 476.5c10-1.3 19.9-2.4 29.6-3.3l21.5-42.2 18.6 28.8 41.5-33.5.8 43c82.9-.2 157.7 9.1 235.7 7.9-28.2-73-31.2-143.6-31.9-209.2l-33.3-19.1 32.7-33.9c-.4-21.3-1.3-42-3.6-61.9l-57.4.7 50.2-41.7c-3.8-15.5-9-30.4-16.1-44.7l-29.5-23.9C335 38 281.2 34.6 227.4 34.7zm58.7 37c10.6 24.75 21.1 49.5 31.7 74.3 7.5-10.5 14.9-21 22.4-31.5 16 27.2 32 54.3 48 81.5l-16.2 9.5-33.3-56.7-42.5 59.4-15.2-10.9 24-33.5-21.9-51.5-24.6 40.1 12 22.6-16.5 8.8-18.3-34.5-24.8 58.2-17.2-7.4 32.5-76.2 7.7-18c4.8 9.2 9.6 18.3 14.5 27.4 12.5-20.6 25.1-41.11 37.7-61.6zM91.2 128c6.72 1.6 13.4 3.4 19.2 5.3-2.1 5.9-4.1 11.8-6.2 17.6-5.79-1.6-11.72-3.4-16.9-4.7 1.39-6 2.62-12.1 3.9-18.2zm37.9 13.4c6.3 3.8 12 7.2 17 12.8L132.6 167c-4-3.7-8.6-7-12.8-9.4zm28.7 32.3c2.1 7.4 2.1 15.7 1.6 22.5l-18.5-2.4c.1-5.1.3-10-1-14.5zm-21.2 35.7l17.2 7.1c-3.3 6.6-5.1 12.7-8.6 17.8l-16.3-9c2.6-5.4 5.6-10.8 7.7-15.9zm-16.5 34.1l17.7 6.1c-1.5 5.4-3 11.2-3.6 16.2l-18.6-2c1.3-7.5 2.1-14 4.5-20.3zm207.8 17.4c8.5 1 14.6 3 21.7 7.1l-9.8 16c-4.1-2.8-9.4-3.8-13.5-4.5zm-21.2 1.5c1.1 6.1 2.5 12.2 3.9 18.3-5.9 1.3-11.7 3.3-16.5 5.1l-6.8-17.4c6.7-2.4 13.5-4.7 19.4-6zm-37.9 15.9l11 15.1c-5.6 4-11.8 7.8-16.8 10.6l-8.9-16.4c5.1-2.9 10.6-6.3 14.7-9.3zM135.3 281c1.5 4.7 4.2 9.2 6.9 12.1l-13.8 12.6c-5.5-5.7-9.5-13.5-11.2-20.1zm230.3 3.3c3.5 6.4 6.8 12.7 8.7 19.1l-17.8 5.6c-2-5.4-4.3-10.8-6.8-14.8zm-127.4 10.9l6.9 17.3c-6.4 2.7-12.9 4.8-18.6 6.5l-5-18c5.9-1.6 11.3-3.8 16.7-5.8zm-83.8 6.2c5.3 1.7 10.8 3.4 15.7 4.2-1.2 6.1-2 12.3-2.8 18.5-7-1-14.5-3.3-20.5-5.7zm50 3.5l2.8 18.5c-7.2 1.3-13.4 1.6-19.8 1.9l-.4-18.7c5.9-.2 11.6-.8 17.4-1.7zm174.5 18c1 6.4 1.6 12.9 2.2 19.3l-18.7 1.5c-.4-6-.9-11.9-2-17.8zm-67.6 30.8c18.9 3.5 44.9 16.2 68.9 33.9 7.4-9.9 14.4-20.4 21.3-31.1l30.1 12.9c-4.7 12.3-15 25.6-28.6 37.2 17 16.2 30.9 34.5 37 53-13.8-18.1-31.1-31.8-50.3-42.8-23.4 15.8-52.7 25.9-79.6 20.4 22.9-4.4 40.6-16.6 55.8-32.6-16.5-7.5-33.8-13.9-51.3-20.1z",Cog:"M234.875 18.78c-26.087 2.367-51.557 8.56-74.875 18.782 15.37 32.763 14.222 66.706-6.72 82.407-20.835 15.617-54.055 7.965-81.124-15.69-16.246 19.452-29.336 41.36-38.875 65.626 33.83 12.333 56.635 37.665 52.94 63.5-3.698 25.835-32.697 43.74-68.626 46.094 2.338 25.796 8.91 50.778 18.937 73.875 17.81-8.182 35.793-11.09 51.095-8.938 13.032 1.87 23.927 7.015 31.156 16.657 15.817 21.097 7.603 54.713-16.78 81.97 19.516 16.35 42.216 29.444 66.594 39.03 12.33-33.828 37.655-56.634 63.5-52.938 25.844 3.697 43.74 32.696 46.094 68.625 26.087-2.365 51.557-8.555 74.875-18.78-15.766-32.997-14.26-67.588 6.843-83.406 9.64-7.23 22.568-9.022 35.594-7.125 15.112 2.16 31.19 10.25 45.563 22.78 16.088-19.345 29.4-41.51 38.875-65.594-33.83-12.332-56.635-37.653-52.938-63.5 3.697-25.846 32.665-43.772 68.594-46.125-2.36-25.944-8.774-50.663-18.906-73.874-32.612 15.117-66.66 13.145-82.282-7.687-15.696-20.944-7.252-53.86 16.688-81-19.52-16.352-42.248-29.447-66.625-39.032-12.332 33.828-37.657 56.66-63.5 52.968-25.846-3.693-43.744-32.696-46.095-68.625zm21.656 95.126c79.626 0 144.376 64.752 144.376 144.375 0 79.626-64.75 144.376-144.375 144.376-79.624 0-144.374-64.75-144.374-144.375 0-79.624 64.75-144.374 144.375-144.374zm0 18.688c-69.524 0-125.686 56.162-125.686 125.687 0 69.526 56.162 125.69 125.687 125.69 69.526 0 125.69-56.164 125.69-125.69 0-69.522-56.164-125.686-125.69-125.686zm.033 15.125c61.094 0 110.625 49.53 110.625 110.624 0 61.095-49.53 110.625-110.625 110.625s-110.625-49.53-110.625-110.626c0-61.095 49.53-110.625 110.625-110.625z",CrossedSwords:"M19.75 14.438c59.538 112.29 142.51 202.35 232.28 292.718l3.626 3.75.063-.062c21.827 21.93 44.04 43.923 66.405 66.25-18.856 14.813-38.974 28.2-59.938 40.312l28.532 28.53 68.717-68.717c42.337 27.636 76.286 63.646 104.094 105.81l28.064-28.06c-42.47-27.493-79.74-60.206-106.03-103.876l68.936-68.938-28.53-28.53c-11.115 21.853-24.413 42.015-39.47 60.593-43.852-43.8-86.462-85.842-130.125-125.47-.224-.203-.432-.422-.656-.625C183.624 122.75 108.515 63.91 19.75 14.437zm471.875 0c-83.038 46.28-154.122 100.78-221.97 161.156l22.814 21.562 56.81-56.812 13.22 13.187-56.438 56.44 24.594 23.186c61.802-66.92 117.6-136.92 160.97-218.72zm-329.53 125.906l200.56 200.53c-4.36 4.443-8.84 8.793-13.405 13.032L148.875 153.53l13.22-13.186zm-76.69 113.28l-28.5 28.532 68.907 68.906c-26.29 43.673-63.53 76.414-106 103.907l28.063 28.06c27.807-42.164 61.758-78.174 104.094-105.81l68.718 68.717 28.53-28.53c-20.962-12.113-41.08-25.5-59.937-40.313 17.865-17.83 35.61-35.433 53.157-52.97l-24.843-25.655-55.47 55.467c-4.565-4.238-9.014-8.62-13.374-13.062l55.844-55.844-24.53-25.374c-18.28 17.856-36.602 36.06-55.158 54.594-15.068-18.587-28.38-38.758-39.5-60.625z",WolfHead:"M179.3 38.94C154.7 77.7 142.7 139.7 168.4 185.9l-16.3 9.2c-6.7-11.9-11.2-24.4-13.9-37.2-34.5-6.3-69.42-7.5-104.98-2.1 34.07 10.1 52.77 23.7 76.68 46.7-26.82 9.7-60.25 30.2-92.93 70.2 35.47-8.8 64.83-11.5 89.43-6.3-36.94 22.5-64.06 56.1-88.34 114.1 35.9-17.2 64.89-18.8 102.94-18.8-23.07 32.7-35.27 77.2-36.31 112.8 24.51-26 57.61-60.2 87.21-79 3 29.9 15 58.3 35.9 85.3-.2-43.9 10.3-88.3 31.6-133.4-18.8 9-32.4 18.1-49.9 29.3 6.2-27.9 12.4-55.8 18.7-83.7-23.3 2.4-39 10-60.5 18.5 16.3-33.1 32.7-66.1 49.1-99.2l16.8 8.3-28.4 57.4c18.4-4.4 28.7-4.1 45.7-1.3-4.5 20.4-9 40.7-13.6 61 65.3-36.2 148.3-45.9 226.7-50 7.6-12.9 13.8-24.2 18.8-34.8l-6.3-24.4-24.4 30.8-7.8-27.5-22.5 29.2-7.5-26.1-23.9 31.5-7.7-28.2-23.8 31.4 1.2-41.1 22.6-42.7 7.6 28.3 23.9-31.5 7.6 28.2 23.5-30 6.5 26.9 24.5-30.8 7.8 27.5 24.6-32c2.3-10.8 4.6-22.4 7.4-35.7-55.5-3.7-106.3 4.8-154 9.8-38-20.8-80.8-26.8-121.9-18.5-13.6-29.69-27.2-59.38-40.9-89.06zM325.5 158.3c-4.5 14.2-13 18.3-24.7 20.6-16.1-4.4-28.3-15.5-34.4-30.2 20.4-3.8 42.4 3.4 59.1 9.6z",KnightBanner:"M256 23.57l-16.1 48.86h32.2zM73 90.43v15.97h366V90.43zm48 33.97V479l135-105 135 105V124.4zm87 37h96l-32 80 80-32v96l-80-32 32 80h-96l32-80-80 32v-96l80 32zm48 235.4l-23 17.9v73.7h46v-73.7z",FrozenArrow:"M16.37 29.06V52L193.3 154.3c19.7-14.4 39.3-28.8 58.9-43.1 66.2 81.7 123.6 152.7 182.7 225.5-97.5-15.7-199.6-31.9-286.9-45.5 2.8-24.7 5.6-49.4 8.5-74L16.38 136.1v63.5l24.5 141.1L66.94 190l22.18 106 17.38-83.4 25.5 14.7-9.9 84.7c8 40.9 15.5 83 23.1 124.3l10.7-58.5 19.9 117 28.5-167.4 21.5 117.4 20.4-111.1 17.7 36 16-32.7 18.8 3 22.1 132.9 20.8-126.1 12.8 2 24.5 63 14.8-38.1 18.1 98.4 17.6-96.3 16.8 23.5 22.9-32.3 25.6 4C413.2 270.3 327.5 165.2 257 78.41l-68.4 50.19zm0 44.53v40.91c53.31 31 106.83 61.6 160.03 92.6-2.6 22.8-5.2 45.7-7.8 68.5l221.1 35-44.9-55.4-9.6 31.3-20.4-66.1-13.3 46.5-19.3-72.2-16.2 79-28-110.2-15.5 51.9-13.9-46.5-12.4 67.6-12.1-66z",BowArrow:"M331.734 20.443a4.421 4.421 0 0 0-1.802.327c-27.736 11.543-47.295 57.495-29.899 76.671 33.52 38.946 72.835 55.573 90.147 128.434 2.607 20.15 1.218 40.094 0 60.25-17.312 72.861-56.627 89.488-90.147 128.434-17.396 19.176 2.163 65.128 29.899 76.671 9.038 3.762 28.025-26.165 21.752-25.209-16.34 2.491-37.8-20.941-28.387-28.93 38.47-32.65 105.49-100.055 100.277-135.552-2.211-15.057-9.35-30.36-15.574-45.539 6.225-15.18 13.363-30.482 15.574-45.54 5.214-35.496-61.806-102.901-100.277-135.552-9.412-7.988 12.047-31.42 28.387-28.93 5.881.897-10.44-25.35-19.95-25.535zM152 24.23l-21.441 53.602L152 99.273l21.441-21.441zm-9 91.497v296.546l9-9 9 9V115.727l-2.637 2.636-6.363 6.364zm160 9.847v260.824l18-17.53V143.104zM152 428.727l-23 23v38.546l23-23 23 23v-38.546z",Healing:"M250.9 18.9c-23.9 2.99-45.3 30.65-45.3 66.99 0 19.91 6.8 37.41 16.8 49.61l12.2 14.5-18.7 3.5c-13 2.5-22.6 9.5-30.7 20.8-8.5 11.5-14.8 26.9-19.1 45.2-8 32.7-9.9 72.7-9.9 108.2h43.6l11.7 160.5c30.4 7 63.1 6.5 92.3 0l10.7-160.5H356c0-35.7-.5-76.4-7.8-109.7-3.9-17.9-10-33.7-18.2-45.1-8.2-11.1-18.5-17.8-33.3-20.1l-18.9-3 11.9-14.9c9.9-12.1 16.4-29.6 16.4-49.01 0-38.54-24-66.99-50.3-66.99h-4.9zm145 3.59v41.85h-41.8v50.16h41.8v41.6h49.9v-41.6h41.9V64.34h-41.9V22.49h-49.9zM52.92 62.89v30.58H22.39v36.63h30.53v30.4h36.4v-30.4h30.58V93.47H89.32V62.89h-36.4zM92.63 199.7v21.8H70.75v26.3h21.88v21.9h26.27v-21.9h21.8v-26.3h-21.8v-21.8H92.63zm355.07 62.4v21.8h-21.9v26.3h21.9v21.9H474v-21.9h21.8v-26.3H474v-21.8h-26.3zm-307.5 99.4v15h-15v18h15v15h18.1v-15h15v-18h-15v-15h-18.1zm230 45.8v15h-15v18h15v15h18v-15h15v-18h-15v-15h-18zM49.32 431.8v15h-15v18h15v15h18.01v-15h15v-18h-15v-15H49.32z",DungeonGate:"M193.571 26.027l35.192 83.99c14.877 7.658 33.121 6.696 47.488-1.279l40.283-85.976c-45.582-7.268-84.512-4.945-122.963 3.265zm137.3 7.606l-32.038 71.38c12.536 12.349 37.237 18.872 47.033 15.448l31.172-64.691c-12.422-8.392-27.428-15.886-46.168-22.137zm-154.86-1.97c-21.814 6.55-40.982 16.35-56.099 28.591 14.941 15.844 28.861 34.184 38.194 52.832 24.477 6.133 35.479-6.849 47.475-18.55zm-74.245 34.831c-36.541 32.91-66.523 76.42-78.068 125.215l65.957 3.353c12.006-30.53 24.552-56.284 54.231-72.755-9.883-20.24-23.626-39.403-42.12-55.813zm292.503-.29l-31.852 61.044c32.54 21.007 43.572 41.348 52.597 69l72.464-8.43c-9.612-55.894-42.206-107.047-93.209-121.614zm-52.233 137.2c4.757 12.937-15.842 29.7-9.07 39.428-4.011.85-8.874 1.642-14.385-8.957-1.126 12.49 2.172 19.603 12.168 29.209-2.682.783-8.045 2.75-12.08.566-1.24 7.386 10.867 13.863 20.725 14.832l8.392-2.175c-6.09-1.106-7.881-3.315-10.627-6.13 2.97-1.32 12.554-7.117 2.149-14.751 12.634-2.752 6.035-14.89 4.14-21.862 7.525 7.798 15.243 22.54 21.862 7.084 4.176 12.604 6.561 12.12 13.614 9.107 1.054 9.196-2.957 14.791-8.792 22.518l12.494-4.992c6.018-5.026 20.16-25.502 6.428-35.5 2.603 12.443-5.563 14.388-18.672-10.937-4.377 30.773-12.236-7.49-28.346-17.44zm-321.668 2.108v66.242l72.842-11.858 1.592-49.873zm143.486.363c3.732 8.72-14.487 45.226-18.865 14.453-13.109 25.325-23.908 24.26-21.304 11.817-13.732 9.998-1.347 33.458 4.671 38.484l11.229 3.001c-5.835-7.727-11.565-13.614-10.512-22.81 7.053 3.013 10.492 5.604 14.668-7 6.618 15.456 17.32-4.378 24.846-12.175-1.554 11.494-6.282 22.427 7.303 25.197-9.13 10.082 1.899 19.99-12.694 22.812l8.393 2.176c9.857-.97 20.385-10.606 19.144-17.992-4.035 2.183-7.818 3.376-10.5 2.594 9.996-9.607 10.662-21.46 9.536-33.95-5.511 10.6-7.917 11.738-11.752 13.698 6.77-9.728-5.927-32.285-14.163-40.305zm327.512 1.172l-77.57 5.687 1.156 79.192 75.524 2.842zM98.313 279.81l-79.955 9.779 1.202 99.754 83.54 1.152zm280.659 7.347l-28.332 7.031 21.455 68.315 16.125-5.043zm-246.961 3.348l-9.248 70.303 16.125 5.043 21.455-68.315zM412.269 310.3v83.58l79.166-8.031 2.289-75.55zm84.605 91.656l-88.934 9.947-1.16 80.727 90.674.586zm-395.822 2.002l-81.848 2.322-4.658 86.184h90z",MagicSwirl:"M247.79 18.734C137.967 17.596 19.874 96.94 19.73 244.53l21.403-51.395c-9.485 72.28-7.75 147.236 38.79 202.502L38.2 377.355c39.24 69.774 126.333 90.976 200.855 92.51C124.11 429.9 67.87 342.277 63.912 246.492c-6.722-211.78 260.658-217.694 340.78-75.77-3.417-19.492-8.623-38.426-15.618-56.11 77.406 89.155 59.293 214.875-21.29 253.036-24.25 3.95-48.93 12.06-60.954 19-58.548 33.802-6.27 126.536 53.225 92.188 9.44-5.45 23.404-17.303 36.494-31.352 64.36-59.52 98.1-118.24 93.108-188.94-6.52 29.1-19.175 57.904-35.623 84.683 63.158-146.822 7.956-263.89-144.838-301.354 12.097 5.835 23.503 13.63 33.873 23.36-57.415-23.752-131.123-22.62-186.884 3.505 28.066-26.2 64.776-43.73 102.2-49.642-3.52-.205-7.054-.325-10.597-.362zm-19.74 160.202l-19.843 100.566c-2.958 3.81-5.64 6.852-9.033 9.94l-25.688-49.096-22.705 11.93 31.37 60.945c4.48 11.474 10.02 20.68 15.162 28.524 28.063 42.803 64.547 35.252 95.303 9.555l87.28-48.452-12.71-22.498-66.136 36.94c-1.517-3.154-3.266-6.552-5.056-9.51l67.818-64.96-17.54-18.695-66.47 63.762c-2.356-2.318-4.238-4.527-6.765-6.54l45.084-78.085-22.733-13.127-45.864 78.297c-3.79-1.31-7.72-2.2-11.595-2.745l15.656-81.896-25.533-4.854z",WizardStaff:"M335.656 19.53c-24.51.093-48.993 5.235-71.062 15.626-22.46 10.577-43.112 34.202-58.375 62.563-15.264 28.36-25.182 61.262-27.69 88.75-7.487 82.112-51.926 155.352-159.78 252.56l-.188 21.44C89.216 403.443 139.915 346.632 176.313 290l.063.03c-9.293 32.473-22.623 63.18-43.594 87.97-31.47 35.584-69.222 71.1-114.468 106.53l-.062 8.25 25 .064h.47l1.28-1.156c24.405-16.498 48.607-31.488 72.594-41.5l.187.187-46.436 42.5 28.937.063c48.372-41.685 94.714-90.58 129.626-137 33.587-44.658 56.02-87.312 60.688-116.844-1.268-2.32-2.552-4.628-3.656-7.094-18.833-42.06-4.273-96.424 40.218-116.063 32.73-14.45 74.854-3.165 90.438 31.344.15.333.324.634.47.97 13.302 24.062 6.175 49.48-9.345 61.97-7.866 6.328-18.442 9.528-28.75 6.56-10.31-2.966-19.043-11.772-24.5-25.124l17.28-7.062c3.992 9.764 8.667 13.15 12.375 14.22 3.708 1.066 7.767.148 11.875-3.158 8.216-6.61 14.282-21.91 4.406-39.03l-.28-.47-.22-.5c-10.7-24.82-41.96-33.333-66.22-22.625-34.063 15.037-45.594 58.052-30.686 91.345 20.527 45.846 77.97 61.177 122.375 40.875 60.157-27.5 80.13-103.328 53.094-161.813-24.737-53.503-81.41-82.484-138.908-83.843-1.633-.04-3.272-.07-4.906-.063zm-25.75 26.72c3.238.035 6.363.348 9.406.906 10.343 1.898 19.946 6.753 29.032 13.25-30.623-5.437-58.324 4.612-80.78 24.782-22.44 20.152-39.16 50.59-45.783 84.718-4.655-11.358-7.166-21.462-6.686-31.72.296-6.343 1.715-12.956 4.78-20.217 9.094-18.016 21.032-33.946 35.22-46.69 7.824-7.026 16.39-13.07 25.53-17.905 10.932-5.212 20.522-7.22 29.282-7.125zm122.938 62.313c22.583 13.167 34.365 41.86 32.937 70.656-.564 11.395-3.466 22.975-8.905 33.624-12.48 18.937-35.53 25.51-49.97 20.875l-.092-.25c27.943-10.365 39.18-32.377 40.312-55.19.124-2.5.115-4.994-.03-7.468 1.447-13.31-.412-28.793-5.47-43.437-2.244-6.496-5.15-12.89-8.844-18.72l.064-.093zm-135.563 1.312c-20.97 19.342-29.406 35.252-33.25 51.25-3.848 16.023-2.788 32.84-2.905 52.875-.14 23.79-2.56 51.542-18.438 85.688-.005.012-.025.018-.03.03-21.095 26.753-45.276 52.25-68.907 67.376l-.063-.03c64.195-71.545 68.527-114.792 68.75-153.19.112-19.197-1.253-37.594 3.438-57.124.57-2.37 1.233-4.742 2-7.125h.03c8.098-17.036 16.572-26.058 25.47-31.563 7.18-4.44 15.035-6.697 23.906-8.187z",SplitArrows:"M135.3 38.88L25.22 73.93l74.73 87.97 12.75-44.5c44.9 15 73.8 35.5 91.6 58.3 20.6 26.2 27.5 56.2 25.7 88.9-3.6 65.4-45.7 139.7-83.8 185.5l27.6 23c31.7-37.9 65.6-91.6 82.2-149.5 16.6 57.9 50.5 111.6 82.2 149.5l27.6-23C327.7 404.3 285.6 330 282 264.6c-1.8-32.7 5.1-62.7 25.7-88.9 17.8-22.8 46.7-43.3 91.5-58.3l12.8 44.5 74.8-87.97-110.1-35.05 12.6 43.94c-50.8 16.8-86.7 40.98-110 70.68-10.3 13.2-17.9 27.2-23.3 41.9-5.4-14.7-13-28.7-23.3-41.9-23.3-29.7-59.2-53.88-110-70.68z",RuneSword:"M495.063 17.063L323.375 64.374 19.03 368.72v56.155l297.47-297.47c22.103-22.1 44.235-31.255 61.656-30.53 38.327 1.594 54.864 49.01 5.844 98.03L85.312 493h54.72L446 187.03l49.063-169.968zM360.78 126l-18.686.313.375 22.968-22.97-.374-.313 18.688 23.594.406.408 23.594 18.687-.313-.375-22.968 22.97.375.31-18.687-23.592-.406L360.78 126zm-69.092 61.5l-18.22 4.125 7.188 31.906 1.313 5.876 5.874 1.22 31.22 6.593 3.873-18.282-13.593-2.875 12.53-12.5-13.218-13.22-13.312 13.313-3.656-16.156zm-49.72 38.25l-2.25 28.156-27.468 1.813 1.25 18.655 30.844-2.03 17.937 17.936 13.22-13.217-17.5-17.5 2.594-32.313-18.625-1.5zm-43.437 55.625l-18.28 3.875 7.22 34.125-34.845-6.875L149 330.844l48.72 9.594 13.874 2.718-2.938-13.844-10.125-47.937zm-57 76.094l-16.78 16.78L97.062 368l-4.093 18.25 26.06 5.875 5.345 25.344 18.313-3.845-5.375-25.53 17.437-17.408-13.22-13.218zm-57.155 44.936l-18.688.313.376 22.967-22.938-.375L42.812 444l23.563.375.406 23.594 18.69-.314-1.095-65.25zm-53.844 66.03l-11.5 11.533V493h13.407l11.313-11.344-13.22-13.22z",ChestArmor:"M156.7 25.83L89 39.38c-.1 58.57-1.74 119.32-43.49 167.22C104.4 246.5 189 260.7 247 248.8v-99L108.3 88.22l7.4-16.44L256 134.2l140.3-62.42 7.4 16.44L265 149.8v99c58 11.9 142.6-2.3 201.5-42.2-41.8-47.9-43.4-108.65-43.5-167.22l-67.7-13.55c-12.9 13.88-20.6 28.15-32.9 40.53C308.9 79.78 289.5 89 256 89c-33.5 0-52.9-9.22-66.4-22.64-12.3-12.38-20-26.65-32.9-40.53zM53.88 232.9C75.96 281 96.07 336.6 102.7 392.8l65 22.8c4.2-52.7 28.2-104 63.7-146.1-55.1 6.3-122.7-5.8-177.52-36.6zm404.22 0c-54.8 30.8-122.4 42.9-177.5 36.6 35.5 42.1 59.5 93.4 63.7 146.1l65.2-22.9c6.6-56.8 26.6-111.8 48.6-159.8zM256 269c-40.5 43.1-67.7 97.9-70.7 152.7l61.7 21.6V336h18v107.3l61.7-21.6c-3.1-54.8-30.2-109.6-70.7-152.7zm151.7 143.4L297 451.1v18.8l110.2-44.1c.1-4.5.3-8.9.5-13.4zm-303.3.1c.3 4.5.4 8.9.5 13.4l110.1 44v-18.7l-110.6-38.7zM279 457.4l-23 8.1-23-8v19.6l23 9.2 23-9.2v-19.7z",Cloak:"M256 23.316c-27.177 0-58.578 5.75-79.525 17.967-20.688 13.774-43.22 60.756-43.22 60.756-3.112 5.22-6.173 10.658-9.16 16.376-36.372 69.627-61.496 175.763-62.4 317.686 46.593 26.853 97.436 44.53 142.05 52.582-21.736-14.917-40.667-38.325-55.18-67.618 36.913-4.56 78.545-9.817 107.314-9.818 29.802 0 73.456 5.63 111.32 10.29-14.484 29.072-33.326 52.308-54.946 67.144 44.615-8.052 91.458-25.727 138.05-52.58-.903-141.923-26.027-248.06-62.4-317.686-2.986-5.718-6.047-11.156-9.16-16.375v-.003s-22.53-46.98-43.22-60.754c-23.52-11.95-52.347-17.967-79.524-17.967zm-.045 16.22c30.187 3.09 57.525 4.198 76.307 24.67-18.46 21.81-45.975 49.5-76.29 49.503-30.302.002-66.432-30.935-76.27-49.468 17.72-19.566 53.18-24.537 76.253-24.707zM170.57 80c5.43 12.588 52.522 49.167 85.375 49.25C289.09 129.333 336 91.16 342.32 80c0 0 12.28 18.68 18.594 31.057l4.55 10.906c20.518 45.148 32.614 92.753 32.614 158.1 0 45.65-8.408 88.144-22.873 123.724-32.45-4.387-73.958-7.39-119.205-7.39-43.513 0-83.54 2.78-115.408 6.896-14.34-35.48-22.67-77.792-22.67-123.23 0-65.347 8.096-112.952 28.613-158.1l4.55-10.906C157.378 98.725 170.57 80 170.57 80z",LeatherBoot:"M230.313 18.22c-38.374 0-65.98 2.768-85.032 8.5-19.05 5.73-29.247 13.7-35.874 25.468-12.14 21.562-10.572 61.474-8.375 120.593 19.884-8.89 47.444-11.333 78.19-10.905 35.384.493 74.694 5.72 109.31 14.375 18.682-46.793 28.3-91.058 38-135.344.553 43.798.98 87.61-9.655 131.406 26.36 9.144 45.587 23.717 56.53 39.438 11.877-31.154 20.094-58.353 23.626-81.094 4.292-27.623 1.972-48.605-6.874-64.406-8.846-15.8-24.57-27.567-50.656-35.75-26.087-8.183-62.19-12.28-109.188-12.28zM171.97 180.53c-9.123.087-17.842.61-25.94 1.47-9.856 77.77-11.774 156.56-4.468 254.563 26.544 23.08 66.735 31.19 105.47 40.906-32.55 1.308-65.25.195-98.5-9.595 8.33 17.868 23.528 25.03 44 25.03H450.5c37.102 0 22.515-40.208 3.094-66.936-22.223-30.585-65.654-34.498-101.22-58.533l.126.22c-38.968-15.458-77.94.41-116.906 31.562 20.12-29.928 48.293-56.017 80.187-56.47 3.742-.053 7.544.276 11.376.97-3.076-8.267-5.614-16.393-7.656-24.376-33.092-22.49-73.682-16.99-118 2.5 22.384-19.514 49.346-35.1 75.438-35.625 13.233-.267 26.238 3.352 38.312 12.28-5.426-35.452-1.14-68.74 9.438-102.47-4.554-2.32-9.476-4.46-14.782-6.31l-12.375-2.126-2.717 9.656c-35.354-9.928-78.42-16.166-115.875-16.688-2.34-.032-4.674-.052-6.97-.03z",TwoCoins:"M264.4 95.01c-35.6-.06-80.2 11.19-124.2 34.09C96.27 152 61.45 182 41.01 211.3c-20.45 29.2-25.98 56.4-15.92 75.8 10.07 19.3 35.53 30.4 71.22 30.4 35.69.1 80.29-11.2 124.19-34 44-22.9 78.8-53 99.2-82.2 20.5-29.2 25.9-56.4 15.9-75.8-10.1-19.3-35.5-30.49-71.2-30.49zm91.9 70.29c-3.5 15.3-11.1 31-21.8 46.3-22.6 32.3-59.5 63.8-105.7 87.8-46.2 24.1-93.1 36.2-132.5 36.2-18.6 0-35.84-2.8-50.37-8.7l10.59 20.4c10.08 19.4 35.47 30.5 71.18 30.5 35.7 0 80.3-11.2 124.2-34.1 44-22.8 78.8-52.9 99.2-82.2 20.4-29.2 26-56.4 15.9-75.7zm28.8 16.8c11.2 26.7 2.2 59.2-19.2 89.7-18.9 27.1-47.8 53.4-83.6 75.4 11.1 1.2 22.7 1.8 34.5 1.8 49.5 0 94.3-10.6 125.9-27.1 31.7-16.5 49.1-38.1 49.1-59.9 0-21.8-17.4-43.4-49.1-59.9-16.1-8.4-35.7-15.3-57.6-20zm106.7 124.8c-10.2 11.9-24.2 22.4-40.7 31-35 18.2-82.2 29.1-134.3 29.1-21.2 0-41.6-1.8-60.7-5.2-23.2 11.7-46.5 20.4-68.9 26.1 1.2.7 2.4 1.3 3.7 2 31.6 16.5 76.4 27.1 125.9 27.1s94.3-10.6 125.9-27.1c31.7-16.5 49.1-38.1 49.1-59.9z",ForestCamp:"M350.5 33.05c-13.9 30.58-29.4 61.29-61.6 85.35 7.3 3.4 20.7 6.2 27.9 8.5-12.2 18.7-33 36.4-52 52.3 11.1 5.7 22.1 10.3 33.1 14-14.1 22.2-30.9 43.3-51.9 62.4 16.7 9.3 33.3 16.6 49.8 21.8-17.9 25.4-40.4 49.6-72.1 76.1 51.5 26.5 97 38.8 142.2 37.4 1.8 0 3.7.1 5.5.1v-.3c39.9-2.2 79.6-15 123.2-38-38.8-24.5-62.9-47.7-81.4-73.2 17.8-5.2 35.6-12.9 53.3-23.1-25.8-17.7-44.2-38.6-58.9-61.5 12.1-3.7 24.1-8.7 36.1-15-23.2-14.6-44.1-32.3-56.7-51.4 8.8-2.4 22.8-5.3 31.5-9.4-38.5-21.76-48.9-53.16-68-86.05zM173.6 336.8c-.1.3-.4.8-.6 1.1l19.4 139 72.2 1.2c-38.2-44.9-66-91.1-91-141.3zm-.6 1.2c-23.8 47.8-44.8 94.2-86.44 137.2l76.84 1.3zm-20.7 1.1c-24.1 8.9-54.17 16.9-82.31 15.8-11.18 39.8-26.38 80-52.57 115.8l46.65 1.6c43.13-40.8 64.23-85 88.23-133.2zm186.5 68.8l-2.7 70.4 43 .6L373 409c-11.6 0-23.1-.3-34.2-1.1z",HandBandage:"M238 20c-8.6 1.31-16.5 5.4-20.7 9.7l26.1 158.7-17.6 5.6-73-148c-5.9-.8-14.3.61-22.2 4.81-8.1 4.3-14.4 11-17.2 17.39l69.1 142.9-15.2 10.5-94.55-100.2c-5.8 1.2-13.1 5.5-19.1 12.1-6.2 7-10.2 15.8-11 22.8l96.05 103.6c69.9-31.4 140.4-54.2 210.9-76.1l10.4-47.2c-8.5.6-16.6-.6-24.1-3.2-7.2-2.5-13.9-6.2-20.2-10.8l-11.7 53-18.3-.5-24.2-151.39c-8.2-4.02-15.2-4.5-23.5-3.71zm94.4 11.13l-16.1 68.34c8.4 8.03 16.9 13.93 25.5 16.93 8.6 3 17.5 3.3 27.8 0l16.9-69.73v-.11c-3.7-14.58-42.4-21.77-54.1-15.43zM438.2 196.1c-5.7.1-12.1 1.4-19.1 3.9-19 6.6-41.6 21.3-64.6 35.5l-.5-.4c-59.7 34.3-118.1 69.2-169.8 110.4v2.1c21.6 2.9 51.6 11.2 80.3 20.6 23 7.6 44.6 15.6 59.9 22.6-2.3-22-2.6-42.5-1.6-60.9-8.7 4.2-17 7.6-25.3 9.9-18.1 5.1-36.5 4.7-52.7-5.1l9.7-16c11.2 6.8 23.1 7.3 38 3.1 14.9-4.2 32.3-13.5 51.4-25.6 35.9-22.7 77.7-54.9 125.5-78.2-5.9-11.3-12.3-17.2-19.1-19.9-3.6-1.4-7.7-2.1-12.1-2zm-93.1 7.9c-43.3 13.6-86.5 27.6-129.3 43.7 16.3 4.3 32.8 11 45.4 21.7 26.2-16.5 53.1-32.3 80.1-47.8 1.5-6 2.5-11.6 3.8-17.6zm-160.7 56c-11 4.5-21.9 9.1-32.8 13.9l15.7 16.9.2.1c8.1 8.4 12.8 19.6 15.1 33 20.1-15.5 41-30.1 62.5-44.1-16.1-10.7-41.3-17.2-60.7-19.8zm-53.2 51.1c-4.7-.1-12.6 2-21 5.7-9.1 4.1-18.98 10-28.03 16-4.74 3.1-9.18 6.3-13.25 9.2 12.94.6 26.58 1.7 40.38 4.9 19.1 4.5 37.9 13.4 51 29.9 8.5-17.2 8.2-29.5 1.2-41-9.5-12.9-22.7-24.2-29.4-24.7zm52.1 54.6c-1.1 13.4-3.4 27.9-5.6 39.5 61.2 9.5 110.1 34.1 160.2 55.3-4.7-16.7-8.2-32.8-10.6-48.3-11.6-6.2-39.4-17.3-68.4-26.9-27.4-9-56.6-16.8-75.6-19.6zm-21.2 29.7c-18 9.3-39.4 17.1-69.54 17.8-6.97 17.7-14.01 37.1-31.64 55.6 22.6.7 37.95-3.1 51.38-11 16.5-9.7 27.2-27 46.9-51.4zm11.9 27.4c-3.5 15.6-7.9 32.1-12.8 49.3 20.7-13.2 44.9-27.1 71.9-34.8-18.7-6.2-38.2-11.3-59.1-14.5zm92.1 26.7c-38.4 2.9-73.6 23.8-103.1 42.9h185.3c-1.2-3.2-2.3-6.4-3.4-9.6-26.9-10.8-52.5-22.7-78.8-33.3z",Compass:"M203.97 23l-18.032 4.844 11.656 43.468c-25.837 8.076-50.32 21.653-71.594 40.75L94.53 80.594l-13.218 13.22 31.376 31.374c-19.467 21.125-33.414 45.53-41.813 71.343l-42.313-11.343-4.843 18.063 42.25 11.313c-6.057 27.3-6.157 55.656-.345 83L23.72 308.78l4.843 18.064 41.812-11.22c6.693 21.225 17.114 41.525 31.25 59.876l-29.97 52.688-16.81 29.593 29.56-16.842 52.657-29.97c18.41 14.216 38.784 24.69 60.094 31.407l-11.22 41.844 18.033 4.81 11.218-41.905c27.345 5.808 55.698 5.686 83-.375l11.312 42.28 18.063-4.81-11.344-42.376c25.812-8.4 50.217-22.315 71.342-41.78l31.375 31.373 13.22-13.218-31.47-31.47c19.09-21.266 32.643-45.738 40.72-71.563l43.53 11.657 4.813-18.063-43.625-11.686c5.68-27.044 5.576-55.06-.344-82.063l43.97-11.78-4.813-18.063L440.908 197c-6.73-20.866-17.08-40.79-31.032-58.844l29.97-52.656 16.842-29.563-29.593 16.844-52.656 29.97c-17.998-13.875-37.874-24.198-58.657-30.906l11.783-44L309.5 23l-11.78 43.97c-27-5.925-55.02-6.05-82.064-.376L203.97 23zm201.56 85L297.25 298.313l-.75.437-40.844-40.875-148.72 148.72-2.186 1.25 109.125-191.75 41.78 41.78L405.532 108zm-149.686 10.594c21.858 0 43.717 5.166 63.594 15.47l-116.625 66.342-2.22 1.28-1.28 2.22-66.25 116.406c-26.942-52.04-18.616-117.603 25.03-161.25 26.99-26.988 62.38-40.468 97.75-40.468zm122.72 74.594c26.994 52.054 18.67 117.672-25.002 161.343-43.66 43.662-109.263 52.005-161.312 25.033l116.438-66.282 2.25-1.25 1.25-2.25 66.375-116.592z",OldLantern:"M256 24c-10.1 0-19.2 1.92-26.7 5.64C221.9 33.35 215 39.72 215 49s6.9 15.65 14.3 19.36c5.2 2.58 11.2 4.27 17.7 5.08v11.28h18V73.44c6.5-.81 12.5-2.5 17.7-5.08C290.1 64.65 297 58.28 297 49s-6.9-15.65-14.3-19.36C275.2 25.92 266.1 24 256 24zm0 18c7.6 0 14.4 1.66 18.6 3.74 3.3 1.63 4.1 2.97 4.3 3.26.1-.1.1-.1.1 0s0 .1-.1 0c-.2.29-1 1.63-4.3 3.26-4.2 2.08-11 3.74-18.6 3.74-7.6 0-14.4-1.66-18.6-3.74-3.3-1.63-4.1-2.97-4.3-3.26-.1.1-.1.1-.1 0s0-.1.1 0c.2-.29 1-1.63 4.3-3.26 4.2-2.08 11-3.74 18.6-3.74zm-40.9 60.7L203.4 152h105.2l-11.7-49.3zm-18.9 1.7c-6.7.3-13.2.8-19.5 1.7-14.9 2.1-28.9 6.4-39.1 16.5-3.1 3.2-3.9 5.8-5.2 9.3-1.3 3.5-2.5 7.7-3.8 12.6-2.4 9.8-4.9 22.6-7.5 37.5-5 29.8-10 67.9-14.1 106.1-4 38.1-7 76.2-7.99 106.1-.51 14.9-.53 27.7.13 37.7.33 5 .82 9.2 1.56 12.9.8 3.7 1.3 6.9 4.9 10.6 7.1 7 15.4 11 24 13.3l6.8-16.9c-6.9-1.5-12.5-4-17.3-8.5-.1-.4-.5-1.1-.8-2.2-.4-2.3-.9-5.9-1.2-10.4-.6-8.9-.6-21.3-.1-35.9 1-29.1 4-67 8-104.9 3.9-37.8 8.9-75.7 13.9-104.9 2.4-14.6 4.9-27.1 7.2-36.1 1.1-4.5 2.2-8.2 3.2-10.7.6-1.8 1.4-3 1.5-3.1 5.9-5.7 15.7-9.4 28.5-11.2 3.9-.6 8.2-1 12.5-1.2zm119.6 0l4.3 18.3c4.4.2 8.6.6 12.6 1.2 12.8 1.8 22.6 5.5 28.5 11.2.1.1.9 1.3 1.5 3.1 1 2.5 2.1 6.2 3.2 10.7 2.3 9 4.8 21.5 7.2 36.1 5 29.2 10 67.1 13.9 104.9 4 37.9 7 75.8 8 104.9.5 14.6.5 27-.1 35.9-.3 4.5-.8 8.1-1.2 10.4-.3 1.1-.7 1.8-.8 2.2-4.8 4.5-10.4 7-17.3 8.5l6.8 16.9c8.6-2.3 16.9-6.3 24-13.3 3.6-3.7 4.1-6.9 4.9-10.6.7-3.7 1.2-7.9 1.6-12.9.6-10 .6-22.8.1-37.7-1-29.9-4-68-8-106.1-4.1-38.2-9.1-76.3-14.1-106.1-2.6-14.9-5.1-27.7-7.5-37.5-1.3-4.9-2.5-9.1-3.8-12.6-1.3-3.5-2.1-6.1-5.2-9.3-10.2-10.1-24.2-14.4-39.1-16.5-6.3-.9-12.9-1.4-19.5-1.7zM213.2 170c-2.9 4.9-11.6 19.8-21.6 41.1 21.9 10.3 43.8 25.6 64.4 42.7 20.7-17.1 42.5-32.4 64.4-42.7-10-21.3-18.7-36.2-21.6-41.1zm-28.8 57.7c-10 24.5-17.6 51.3-15.5 68.2 1 7.7 7.3 19.6 15.1 31 15.6-19.6 35.7-41.2 58.1-61.2-18.9-15.4-38.9-28.9-57.7-38zm143.2 0c-18.8 9.2-38.8 22.6-57.7 38 22.4 20.1 42.5 41.7 58.1 61.2 7.8-11.4 14.1-23.3 15.1-31 2.1-16.9-5.5-43.7-15.5-68.2zM256 277.5c-23.7 21-45.2 44.2-60.7 64.2 7.8 9.4 13.9 15.6 16.5 18.3h88.4c2.6-2.7 8.7-8.9 16.5-18.3-15.5-19.9-37-43.3-60.7-64.2zM225.4 378c2.3 4.8 3.6 9.8 3.6 15 0 5.2-1.3 10.2-3.6 15h61.2c-2.3-4.8-3.6-9.8-3.6-15 0-5.2 1.3-10.2 3.6-15zm-59.3 48l-24.8 62h229.4l-24.8-62z",MeepleGroup:"M128 32c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C36.135 181.213 28 192.827 28 205.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.252 2.03 4.682 1.455 1.43 3.235 1.813 4.684 1.97 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.835-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.004 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.557 4.664-1.996c1.438-1.438 1.835-3.225 1.994-4.664.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.196-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C149.39 38.582 140.442 32 128 32zm256 0c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C292.135 181.213 284 192.827 284 205.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.252 2.03 4.682 1.455 1.43 3.235 1.813 4.684 1.97 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.836-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.003 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.557 4.664-1.996c1.438-1.438 1.835-3.225 1.994-4.664.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.197-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C405.39 38.582 396.442 32 384 32zM128 294c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.006-42.31 21.195-6.6 3.771-12.353 7.562-16.684 11.639-4.33 4.075-7.527 8.665-7.527 14.08 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C36.135 443.213 28 454.827 28 467.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.25 2.03 4.68 1.455 1.43 3.235 1.815 4.684 1.972 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.835-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.004 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.559 4.664-1.998c1.438-1.438 1.835-3.223 1.994-4.662.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.27 22.072-4.412 4.803-1.44 9.17-3.108 12.633-5.105 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.196-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C149.39 300.582 140.442 294 128 294zm256 0c-12.442 0-21.39 6.583-26.559 14.852-4.622 7.394-6.544 15.974-6.92 23.486-14.104 6.974-29.73 14.004-42.31 21.193-6.6 3.771-12.353 7.564-16.684 11.64-4.33 4.076-7.527 8.666-7.527 14.081 0 2.304 1.125 4.183 2.393 5.56 1.269 1.378 2.79 2.449 4.521 3.448 3.463 1.998 7.83 3.663 12.633 5.103 7.135 2.141 15.124 3.734 22.072 4.414-6.91 11.908-16.106 22.845-24.168 33.325C292.135 443.213 284 454.827 284 467.73c0 1.844-.019 3.283.145 4.729.163 1.446.577 3.25 2.03 4.68 1.455 1.43 3.235 1.815 4.684 1.972 1.45.16 2.91.141 4.784.141h51.402c3.731 0 6.463.227 9.273-1.58 2.811-1.807 3.836-4.274 5.838-7.961l.041-.074.037-.076s4.48-9.11 9.827-18.15c2.672-4.52 5.575-9.022 8.1-12.212 1.262-1.594 2.443-2.86 3.294-3.574.26-.218.377-.257.545-.35.167.093.285.132.545.35.85.714 2.032 1.98 3.295 3.574 2.524 3.19 5.427 7.691 8.1 12.211 5.345 9.04 9.826 18.15 9.826 18.15l.037.077.04.072c2.003 3.687 3.019 6.14 5.811 7.951s5.519 1.59 9.198 1.59h51.627c1.843 0 3.28.021 4.72-.139s3.226-.559 4.664-1.998c1.438-1.438 1.835-3.223 1.994-4.662.16-1.439.143-2.877.143-4.72 0-12.904-8.135-24.52-17.451-36.631-8.061-10.48-17.257-21.416-24.168-33.325 6.948-.68 14.937-2.273 22.072-4.414 4.803-1.44 9.17-3.106 12.633-5.103 1.732-1 3.253-2.068 4.521-3.445 1.27-1.378 2.393-3.257 2.393-5.561 0-5.415-3.197-10.005-7.527-14.08-4.331-4.077-10.085-7.87-16.684-11.64-12.58-7.19-28.206-14.222-42.31-21.196-.376-7.512-2.299-16.09-6.92-23.484C405.39 300.582 396.442 294 384 294z",FurShirt:"M172.4 27.63c-14.8 7.64-27.9 15.41-40 23.26l-35.02 5.23c6.82 1.77 14.22 3.27 17.02 7.08-8.4 6-16.36 12.08-24.08 18.08-15.9 2.5-27.27 9-38.31 15.7l15.28 2.7C50.7 110.1 42.85 119.9 32.89 135.6l27.97-1.4c4.13 2.5 8.56 5 7.89 8.2-3.07 6.7-3.43 11.4-3.99 17.2l16.09-4.6c10.11 9 12.6 23.1 17.28 35.4 11.37-6 22.97-11.9 29.97-19.9L118 189.6c22.3-10.8 30.5-21.1 48-36-1.4 16.5-2.2 32.8-2.6 49.1-13.8 22.7-17.9 44.9-16.6 68.1 5.5-6.3 11.1-18.3 16.6-12.9 0 4.3.2 8.6.3 12.8-7.2 4-10.2 16.4-14.8 25.5 5.1-2.9 5.1-6.7 15.3-8.7.5 12.1 1.1 24.3 1.8 36.4 22.2 4.6 44.4 6.9 67 7.5 11.7 3.6 19 8.9 25.1 14.7l1.2-14.7c16.1-2.3 29.3 3.8 45.2 8.6l19.3-14.3c4.2-.6 8.5-1.2 12.8-1.8l-1.9 13.2 8.2-14.2c3.1-.5 6.2-1 9.4-1.5.3-3.8.7-7.7 1.1-11.5l17.7 12.8-11.3-34.1 11.3 10.5-13.2-33.3c.5-4.9.9-9.8 1.3-14.6l13.4 14.1c-5.3-33.1-8.5-76.3-14.9-106l16 4.5 27.7 24.3-4-17.5c11.8 2.3 20.7 6 31.8 10.8 12-20.3 7.5-34.4 36.7-40.9l-6.2-29.3c5.3-3.8 13.1-5.2 19.4-7.4-16.3-4.62-30.9-15.02-50.7-31.12l10.2-5.69c-8.2-2.23-19.1.58-26.3-4.08l23.3-13.54c-1.4-.59-35.2-1.37-43.5 2.08-15.3-8.27-32.1-16.12-51.8-23.07-9.3 6.8-11.5 10.51-21.2 15.21l-5.6-10.61c-3.1 8.77-8.9 16.32-16.7 19 1.6-6.34 5.6-19 5.6-19-7.4 8.24-12.9 16.69-26.2 24.26-17.8 2.91-36.5 1.65-56.1-4.8-1.7 7.1.4 13.42 2.1 19.84-12.8-6.1-13.8-16.7-18-26.1-10.3-4.72-20.9-10.86-31.8-18.55zM364.1 357.5c-42.6 10.7-86.9 18.6-129.5 17.1l18.9 13.2-47.6-15.7c-17.7-2.6-35-7.1-51.6-14.1-7.3 10.7-27.3 17-39.7 23.2l26.5-1.3c-6.5 15.7-19.4 27.7-30.6 41 0 0 10.6-2.5 17.1-4.3 27.3 15 56.1 29 67.9 52.7 42.8 22.9 81.8 16.6 119.7 1.8 7.1-11.9 15.7-22.7 26.6-31.9 22.1-5.9 29.6-2 40.4-.3-5.7-5-6.3-11.8-17.4-15 10.8-5.6 23-10 36.9-13.2-3.6-6.5-7.4-13-11.6-19.4l22.3 6.7c-19.5-11.9-34.5-24.9-48.3-40.5z",Anvil:"M128.688 115.594v147.75h285v-147.75h-285zm-111.844 20.47c17.374 47.14 54.372 80.413 94.906 93.81v-93.81H16.844zm414.375 12.31v88.657c21.457-9.083 42.92-25.257 64.374-47.374-21.52-22.562-42.633-35.173-64.375-41.28zm-226.25 132.47c-12.15 38.536-33.897 71.5-60.595 100.47l257.844-.002c-28.705-29.016-49.952-62.054-61.5-100.468H204.97zM101.843 400v43.78h337.562V400H101.844z",SewingNeedle:"M56.813 18.438c-.47-.005-.938.014-1.407.03-.625.023-1.252.066-1.875.126-7.468.72-14.682 4.148-22.31 11.125-9.985 9.128-12.863 17.66-11.407 27.718 1.455 10.056 8.353 22.236 21.125 34.906 2.895 2.872 6.126 5.737 9.593 8.625 1.27 1.055 2.565 2.13 3.907 3.186 1.122.882 2.266 1.775 3.438 2.656.232.175.454.358.688.532C74.71 119.38 95.558 131.28 120.25 142.22c159.723 161.31 288.815 297.553 374.594 352.124-51.11-85.624-187.432-214.62-350-375.531-10.23-23.802-21.115-43.71-32.094-59.282 35.46-10.19 82.517-2.294 125.75 40.94 40.243 40.242 52.642 90.776 41.375 128.343 4.89 4.914 9.883 9.913 14.688 14.75 19.07-46.1 4.573-108.895-42.844-156.313-35.694-35.693-75.48-50.324-111.032-50.22-1.147.005-2.3.03-3.438.064-21.844.65-41.957 6.898-58.344 17.187-2.884 1.812-5.663 3.757-8.312 5.814 1.33 3.094 2.758 5.884 4.406 8.218 1.92 2.72 4.004 4.936 6.906 6.688 2.202-1.717 4.498-3.375 6.938-4.906 1.063-.668 2.145-1.34 3.25-1.97 8.196 10.088 15.465 24.624 25.47 47.25-23.907-10.568-38.822-18.04-49.033-27 .024-.03.04-.063.064-.093-.433-.33-.867-.655-1.28-1-.013-.008-.022-.02-.033-.03-11.215-10.375-16.532-22.934-22.31-44.5 5.988 1.605 11.256 3.19 16 4.844 8.53-6.46 17.51-11.71 26.81-15.875-9.5-7.738-18.552-11.93-26.686-12.97-1.443-.185-2.87-.3-4.282-.313zM493.28 64.374c-77.985 0-125.587 28.886-146.124 69.406-20.536 40.52-13.994 90.39 9.688 131.407 11.385 19.72 17.807 40.687 19.187 61.22 6.27 6.475 12.425 12.867 18.47 19.187 2.31-29.955-5.072-61.35-21.47-89.75-21.13-36.602-26.155-80.112-9.186-113.594 16.97-33.481 55.94-59.188 129.437-59.188V64.376zM37.907 114.938c-2.894 23.925 6.18 50.21 29.532 73.562l13.218-13.188c-15.97-15.97-23.188-31.833-24.437-46.593-6.646-4.51-12.754-9.102-18.314-13.782zM124.062 277c-24.466-.028-45.04 4.92-61.343 13.656-24.842 13.31-39.363 35.865-40.75 60.47-2.78 49.207 44.38 102.65 140.405 118.28 101.63 16.544 170.303-9.184 205.406-54.062 1.01-1.29 1.988-2.59 2.94-3.906-4.552-4.232-9.148-8.52-13.783-12.875-1.233 1.79-2.52 3.55-3.875 5.28-29.97 38.315-90.355 62.97-187.687 47.126-90.394-14.715-126.796-62.527-124.75-98.783 1.023-18.127 10.982-34.37 30.938-45.062 19.955-10.692 50.267-15.364 90.5-7.47 34.077 6.69 62.938 3.47 85.437-6.936-4.72-4.65-9.49-9.33-14.28-14.064-17.545 6.452-39.89 8.088-67.564 2.656-14.895-2.923-28.778-4.297-41.594-4.312z"}});var xy=dg(()=>{Sp();Yl();Hu();Up();fu();so();fu();fu();Rm();Cm();var ce=n=>document.getElementById(n),{sin:pr,cos:vs,min:Vt,max:dn,hypot:di,PI:bs}=Math,He=Qs(),Un=Qs(2573883,0,"000000",{npc:"elric",stage:4,armed:!0}),pn=Array.from({length:7},(n,e)=>e===4?Em():Mm(e===6));function Zi(n,e,t){n.position.set(e,wn(e,t)+.04,t)}Zi(He,0,5);Zi(Un,-2.8,-1);Un.rotation.y=3.65;pn.forEach(n=>n.visible=!1);document.body.classList.toggle("wander",localStorage.wander==="1");var Gl=Number(sessionStorage.slot??localStorage.lastSlot??0),Zf=n=>n?"ashfall"+n:"ashfall";sessionStorage.slot=Gl;var Hm=JSON.parse(localStorage[Zf(Gl)]||"null"),Nf=!Hm,B={name:"Aldric",level:1,xp:0,coins:Nf?0:12,points:0,power:0,armor:0,potions:Nf?0:4,kills:0,spec:0,pin:0,taken:{},stage:0,boss:!1,...Nf?{story:Rp(),creating:!0}:Hm},si=()=>Vi[B.spec],Re=B.story;document.body.classList.toggle("campaign",!!Re);var Gm=()=>Nn(B)?Re&&!Re.done.H12&&B.chosen==null?si().order:si().name:"Durchreisender",Yr,fi=Fp(B,{distance:([n,e])=>di(n-He.position.x,e-He.position.z),away:()=>!!Ee,setWorkshop:Mf,save:_n,panel:Je,hud:(n,e)=>{document.body.classList.toggle("prologue",!Nn(B)),document.body.classList.toggle("covered",!Re.cover),document.body.classList.toggle("carrying",!!Re.carry),document.body.classList.toggle("trained",!!Re.done.H12),ce("region").textContent=e},npc:n=>Je({Bram:13,Lysa:14,Elric:6,Falk:17,Mara:18,Nero:19}[n]),act:n=>He.action?.(n),message:n=>{fn(n),pt(n)},miss:()=>vr("hurt"),complete:(n,e,t=0)=>{if(Tn(),t>B.level)for(;B.level<t;)B.level++,B.xp=0,pt("Stufe "+B.level+" \xB7 2 Talentpunkte"),vr("level");He.setLook?.({...oa(B),spec:B.spec,gear:B.gear.join("")}),sa(),n||e?bu(n,e):_n(),t&&(At=Wt())},report:(n,e,t,i)=>{Yr={title:n,line:e,item:t,earned:i},fn(e,"#ffe7bb"),Je(21)}});_p(B);B.lessons??=[!1,!1,!1];var Au=(n,e="000000",t=oa(B))=>Qs(Vi[n].color,n,e,t),Ee="",dr=0,Ii=null,Vm=pn,Ff,Jf=["Aschewachen","Bruder Veyr","Die Zwillingsw\xE4chter","F\xFCrst Malrec","Heiligtum befreit"],Vn=[["Bittere Medizin","Sammle f\xFCr das Lazarett drei Mondkr\xE4uter am S\xFCdweg.","herb",[[2,0],[-5,-5],[6,-8]]],["Der verschwundene Sold","Finde das gestohlene Silber des Zahlmeisters \xF6stlich von Elric.","chest",[[9,1]]],["Wachtfeuer","Erwecke die beiden blauen Steine an den Flanken des Passes.","stone",[[-6,-9],[11,-15]]],["Auf den Spuren der Schmuggler","Durchsuche die beiden Verstecke am Westhang.","chest",[[-10,-15],[-10,-25]]],["Ein Trunk f\xFCr den Winter","Pfl\xFCcke Frostbl\xFCten bei den W\xF6lfen im Norden.","herb",[[7,-20],[-4,-28],[6,-34]]],["Der letzte Bote","Hol die versiegelten Befehle unterhalb der Festung.","chest",[[4,-38]]],["Das gebrochene Siegel","Ber\xFChre die Obelisken im Norden, um die vergessene Kapelle zu finden.","stone",[[-7,-34],[8,-40]]],["Kopfgeld der Wache","Erlege sechs W\xF6lfe am Pass.",null,6],["Der gefallene Chor","Besiege beide Wachen im Versunkenen Chor. \xD6ffne das Verlies mit J.",null,2],["Ein Schwur in Asche","Bezwinge Bruder Veyr im Kirchenschiff. Weiche den roten Kreisen aus.",null,1],["Doppelter Verrat","Besiege die Zwillinge, die den Altar bewachen.",null,2],["Die hohle Krone","T\xF6te F\xFCrst Malrec am Altar und hole die verschollene Krone zur\xFCck.",null,1]],wo=[];Vn.forEach(([n,e,t,i],r)=>{t&&i.forEach(([s,a],o)=>{let l=Nl(s,a,t);l.job=r,l.key=r+"-"+o,wo.push(l)})});Vn.push(["W\xF6lfe vor dem Tor","Vertreibe drei Waldw\xF6lfe vom Nordweg. Das Rudel jagt gleich hinter den Laternen.",null,3],["Der schwarze Fang","Jage Schwarzfang unter der Festung am n\xF6rdlichen Ende des Weges.",null,1]);Vn.push(["Feuer und Eisen","Hol zwei Kisten mit Erz aus dem Osten. Eine liegt am alten Fachwerkhaus, die zweite weiter oben am Hang.","chest",[[7,-6],[13,-16]]],["Die Spur am Wasser","Suche Falks Jagdzeichen am Steg und am Nordufer des Sees.","stone",[[-12,-19],[-13,-30]]],["Der Atem des Sees","Pfl\xFCcke drei Wassersterne. Folge dem Schilf am \xF6stlichen Seeufer.","herb",[[-10,-17],[-9,-22],[-10,-27]]],["Ein Weg f\xFCr zwei Herren","Vermesse den Weg vom S\xFCdtor \xFCber den Seeweg bis zum alten Bogen. Entscheide danach bei Nero, wer deine Karte bekommt.","stone",[[0,16],[-6,-20],[4,-30]]]);for(let n=14;n<18;n++)Vn[n][3].forEach(([e,t],i)=>{let r=Nl(e,t,Vn[n][2]);r.job=n,r.key=n+"-"+i,wo.push(r)});var _s=["Lysa","Bram","Elric","Bram","Lysa","Elric","Elric","Bram","Elric","Elric","Elric","Elric","Elric","Elric"];_s.push("Bram","Falk","Mara","Nero");var ys=[12,13,14,15,16,17,0,1,2,3,4,5,6,7,8,9,10,11];function vo(n){return Vn[n][2]?wo.filter(e=>e.job===n&&B.taken[e.key]).length:B.taken[n]||0}function $f(n){return Vn[n][2]?Vn[n][3].length:Vn[n][3]}if(!B.journal){B.journal={};for(let n=0;n<12;n++)vo(n)&&(B.journal[n]=vo(n)>=$f(n)?"closed":"active");B.stage>0?B.journal[12]="closed":B.kills&&(B.taken[12]=B.kills,B.journal[12]="active"),B.stage>1?B.journal[13]="closed":B.boss&&(B.taken[13]=1,B.journal[13]="active")}function xn(n){return Re&&(n<14||n===17||!Re.done.H05)||n===13&&B.journal[12]!=="closed"?"locked":B.journal[n]?B.journal[n]==="closed"?"closed":vo(n)>=$f(n)?"ready":"active":"available"}function Of(){return[B.pin,...ys].find(n=>xn(n)==="active"&&(!Ee||n>=8&&n<12))}function Fl(n,e){xn(n)==="active"&&(e?B.taken[e]=!0:B.taken[n]=vo(n)+1,n===12&&(B.kills=vo(n)),n===13&&(B.boss=!0),fn(Vn[n][0]+" \xB7 "+mu(n),"#ffdf87"),pt(mu(n)),_n())}function mu(n){return xn(n)==="available"?"Sprich mit "+_s[n]:xn(n)==="ready"?"Zur\xFCck zu "+_s[n]:xn(n)==="closed"?"Erledigt":(Vn[n][2]?{stone:"Obelisken",herb:"Kr\xE4uter",chest:"Verstecke"}[Vn[n][2]]:n===12||n===7?"W\xF6lfe":n===13?"Schwarzfang":"Gegner")+" \xB7 "+vo(n)+" / "+$f(n)}function Hf(n){let e=fi?.marker(n);if(e)return"<b>"+e+"</b>";let t=ys.filter(s=>_s[s]===n),i=t.some(s=>xn(s)==="active"),r=t.some(s=>xn(s)==="available");return t.some(s=>xn(s)==="ready")?"<b>?</b>":i?'<b class="pending">\u2026</b>':r?"<b>!</b>":""}function Xv(){fi?.sync();for(let e of wo)e.visible=!Ee&&xn(e.job)==="active"&&!B.taken[e.key];let n=[...new Set([...ys.filter(e=>xn(e)==="ready"),Of(),...ys.filter(e=>xn(e)==="active")])].filter(e=>e!=null);if(!n.length&&!Re){let e=ys.find(t=>xn(t)==="available");e!=null&&n.push(e)}ce("quests").innerHTML=(Ee?"<button>\u25C6 "+Jf[dr]+"<small>"+(dr===4?"Mit J verlassen":"Kampf "+(dr+1)+" von 4")+"</small></button>":"")+(Re&&!Ee&&fi.target?'<button class="mainTask"><span>'+fi.target.q.title+"</span><small>"+fi.target.label+'</small><small id="range"></small></button>':"")+n.slice(0,Ee||Re?1:2).map(e=>"<button>\u25C6 "+Vn[e][0]+"<small>\u25C7 "+mu(e)+"</small></button>").join(""),aa.innerHTML=Hf("Elric")+"W\xE4chter Elric"}function qv(n){return{id:n===12?"g"+qn(B)+1:n<8?"g"+[3,5,4,3,5,4,3,5][n]+(n>2?2:1):null,xp:n===12?50:n===13?100:n<8?45:80,coins:n===12?0:n===13?30:10}}function Kv(n,e,t,i){let r=Ki[n-17],s=r?.name??{6:"Elric",13:"Bram",14:"Lysa"}[n],a=()=>!Ee&&(n===6?vt(Un)<4:r?vt(r.actor)<3.4:s&&vt(Yi[n-13].actor)<3.35);if(Re)e.classList.add("storyPanel"),fi.journal(s,t,i),s&&((n===13||n===14)&&i("Handeln",()=>{a()&&Je(n-2)}),Re.done.H05&&zm(s,t,i,a),e.querySelector(".chronicle,h3")||t("<p>\u201E"+{Bram:"H\xF6rst du das? Das Rad steht und im Fels klopft es trotzdem.",Lysa:"Wenn du trockenen Stoff suchst, komm unter das Dach.",Mara:"Bleib mit den nassen Stiefeln vor der Schwelle.",Falk:"Die W\xF6lfe laufen heute ganz ohne Scheu bis an den Steg.",Nero:"F\xFCr den Weg ins Tal bist du einen Tag zu sp\xE4t.",Elric:"Die Stra\xDFe ist f\xFCr Wagen gesperrt."}[s]+"\u201C</p>"));else if(s){let o=ys.some(h=>_s[h]===s&&xn(h)==="active"),l=ys.some(h=>_s[h]===s&&xn(h)==="ready");t("<p>"+(l?"\u201EDa bist du ja wieder. Hier ist dein Lohn.\u201C":o?"\u201EWie l\xE4uft\u2019s? Das hier fehlt mir noch.\u201C":n===6?"\u201EWir brauchen Leute, die den Nordweg sichern. Traust du dir das zu?\u201C":r?"\u201ESei gegr\xFC\xDFt, Wanderer.\u201C":"\u201ESuchst du Arbeit oder willst du handeln?\u201C")+"</p>"),r&&!o&&!l&&xn(14+ng.indexOf(s))!=="closed"&&t("<p>\u201E"+r.line+"\u201C</p>"),!r&&n!==6&&i("Handeln",()=>{a()&&Je(n-2)}),zm(s,t,i,a)}else t("<h3>Lehrmeister und Wege</h3><small>Bram am Markt \xB7 Falk vor dem See im Westen \xB7 Mara und Nero im S\xFCden. Mit Umschalt + M \xF6ffnest du die Karte.</small>"),xn(17)==="closed"&&!B.route&&t("<p>Entscheide bei Nero, wer die Karte bekommt.</p>"),t("<small>Hol dir die Auftr\xE4ge pers\xF6nlich ab. Elric bewacht die Stra\xDFe, Bram steht am Weststand und Lysa am Oststand.</small>");for(let[o,l]of[["ready","Zur Abgabe bereit"],["active","In Arbeit"],["available","Verf\xFCgbar"],["closed","Erledigt"]]){let h=ys.filter(c=>(!s||_s[c]===s)&&xn(c)===o);if(!(!h.length||s&&o==="closed")){t("<h3>"+l+" \xB7 "+h.length+"</h3>");for(let c of h){let{id:d,xp:u,coins:p}=qv(c),g=Vn[c][0];if(o==="closed"){t("<small>\u2713 "+g+"</small><br>");continue}t('<section class="questCard"><strong>'+g+"</strong> \xB7 "+_s[c]+"<p>"+Vn[c][1]+"</p><small>"+(s&&o==="available"?"Lohn":mu(c))+"<br>"+u+" EP"+(p?" \xB7 "+fr(p):"")+(d?" \xB7 "+Rt[d].name:"")+(c<12?" \xB7 Heiltrank":"")+"</small></section>"),s&&o==="available"?i("Annehmen \xB7 "+g,()=>{!a()||xn(c)!==o||(B.journal[c]="active",B.pin=c,fn("Angenommen \xB7 "+g,"#ffe899"),_n(),Tn(),pt(g))}):s&&o==="ready"?i("Abgeben \xB7 "+g,()=>{!a()||xn(c)!==o||(B.journal[c]="closed",(c===12||c===13)&&(B.stage=c-11),c<12&&B.potions++,d&&(_o(d),c===12&&!B.gear[qn(B)]&&ra(d)),fn("Abgeschlossen \xB7 "+g,"#ffce77"),bu(u,p),Tn(),c>=14&&Je(n))}):o==="active"&&i(c>=8&&c<12?"Verlies \xF6ffnen":"Auf Karte verfolgen",()=>{B.pin=c,_n(),Je(c>=8&&c<12?10:4)})}}}}var Ci=[],gu;function Yv(n){let e=pn[n],t=Ee?n===5||n===2:n===6,i=[qn(B),Re&&!Re.done.H15?5:3,4,5],r=i[Math.floor(Math.random()*4)],s=[];!Ee&&n!==4&&!t&&B.lessons[1]&&s.push("pelt"),Ee||s.push(t?"fang":n===4?"feder":"pelt"),(t||Math.random()<(Ee?.48:.12))&&s.push("g"+(Ee&&n===5?qn(B):r)+(Ee?n===5?4:n===2?3:2:t?2:1));let a=Nl(e.position.x,e.position.z,"chest");a.scale.setScalar(.68),Object.assign(a,{contents:s,coins:Ee?t?15:5:t?12:3,source:Vl(n),area:Ee,expires:Date.now()+18e4}),Ci.push(a),fn(a.source+" hinterl\xE4sst Beute. In der N\xE4he F dr\xFCcken.","#ffd28d")}function Wm(n){let e=Ci.indexOf(n);e<0||(Ci.splice(e,1),st.remove(n),n===gu&&(gu=null,Ln===15&&Tn()))}function xu(){return Ci.filter(n=>n.area===Ee&&vt(n)<3.5).sort((n,e)=>vt(n)-vt(e))[0]}function Gf(n){if(vt(n)>=3.5)return pt("Geh n\xE4her an die Truhe heran");gu=n,Je(15)}function Zv(n,e){let t=gu;if(!t)return Tn();n("<h3>"+t.source+"</h3><small>Pers\xF6nliche Beute \xB7 Bleibt bis zu 3 Minuten liegen</small>");function i(r){if(!Ci.includes(t)||t.area!==Ee||vt(t)>=3.5)return Tn();(!r||r==="coins")&&(B.coins+=t.coins,fn("Erhalten "+fr(t.coins)),t.coins=0);for(let s=t.contents.length-1;s>=0;s--)(!r||t.contents[s]===r)&&_o(t.contents.splice(s,1)[0]);_n(),!t.coins&&!t.contents.length?Wm(t):(Ln=-1,Je(15))}t.coins&&e(Pn("TwoCoins")+fr(t.coins),()=>i("coins"));for(let r of t.contents){let s=Rt[r];e(Pn(s.icon,ji[s.rank])+s.name+" \xB7 "+Ao[s.rank],()=>i(r))}e("Alles nehmen",()=>i())}var na=()=>100+(B.level-1)*25;B.builds??={};function _u(){return B.builds[B.spec]??={}}function Xi(n){return _u()[n]||0}function mo(){return 2*(B.level-1)-Object.values(_u()).reduce((n,e)=>n+e,0)}function jf(n){return Re&&n<7&&!Nn(B)||Re&&n>=2&&n<7&&!Re.done.H12&&[2,6].includes(n)?!1:n<2||n>=7||Xi(n)>0}function Qf(){return+(1.05-.05*zn(B,qn(B)).rank-.045*Xi("tempo")).toFixed(2)}function ep(n,e=1,t=zn(B,qn(B))){return Vt(80,Math.round(si().power*([17,26,21,32][n]+B.power*4+(B.honed?2:0)+Xi("power")*3+t.bonus+B.level)*e))}function Vf(n=zn(B,qn(B))){return(ep(0,1,n)/(1.05-.05*n.rank-.045*Xi("tempo"))).toFixed(1)}function Jv(){let n=e=>[e,an[e][0],an[e][1],an[e][5],1];return[[si().name,n(2),["power","RuneSword","St\xE4rke","+3 Grundschaden je Rang",3],n(6)],["\xDCberleben",n(4),["guard","ChestArmor","Z\xE4higkeit","+20 Lebenspunkte je Rang",3],["ward","ShieldBash","Geh\xE4rtete Platte","\u22121 erlittener Schaden je Rang",3]],["Erkundung",n(3),n(5),["tempo","BootKick","Flinke H\xE4nde","Schnellere Grundangriffe je Rang",3]]]}function $v(n,e,t,i){n.className="talents",e('<div class="points">Stufe '+B.level+" \xB7 "+B.xp+" / "+na()+" EP &nbsp; \u25C6 &nbsp; "+mo()+' Punkte \xFCbrig</div><div id="paths"></div>'),Jv().forEach(([r,...s])=>{let a=document.createElement("section");a.innerHTML="<h3>"+r+"</h3>",ce("paths").append(a),s.forEach(([o,l,h,c,d],u)=>{let p=document.createElement("button"),g=Re&&!Re.done.H12&&[2,6].includes(o)||u>0&&!Xi(s[u-1][0]),M=Xi(o)>=d;p.className=M?"learned":g?"blocked":"",p.disabled=g||M||mo()<1,p.innerHTML=Pn(l)+"<strong>"+h+"</strong><small>"+c+"</small><em>"+(g?Re&&!Re.done.H12&&[2,6].includes(o)?"Nach der Aussage":"Ben\xF6tigt "+s[u-1][2]:d===1?"Taste "+ey(o)+(M?" \xB7 Gelernt":" \xB7 1 Punkt"):Xi(o)+" / "+d+(M?"":" \xB7 1 Punkt"))+"</em>",p.onclick=()=>{if(!mo()||g||M)return;let x=Wt();_u()[o]=Xi(o)+1,At=Math.round(At*Wt()/x),sa(),i()},a.append(p)})}),e("<small>Jede Stufe bringt zwei Punkte. Lerne einen Rang des vorigen Talents, um das n\xE4chste freizuschalten. Jede Spezialisierung hat eigene Talente.</small>"),!Ee&&Object.keys(_u()).length&&t("Punkte zur\xFCcksetzen",()=>{let r=Wt();bo=So=xo=0,B.builds[B.spec]={},At=dn(1,Math.round(At*Wt()/r)),sa(),i()})}var Pm=2.74;function jv(n,e,t,i){n.className="sheet",e('<div class="sheetHead"><strong id="sheetName"></strong> \xB7 '+Gm()+" \xB7 Stufe "+B.level+'</div><div class="sheetBody"><div class="doll"><canvas id="model" width="420" height="510"></canvas><small>\u2194 Zum Drehen ziehen</small></div><div id="wear"></div><div id="numbers"></div></div><div id="swap"></div><div class="sheetLinks"></div>'),ce("sheetName").textContent=B.name;let r=ce("model"),s=()=>Df(He,r,Pm);s(),r.onpointerdown=c=>r.setPointerCapture(c.pointerId),r.onpointermove=c=>{c.buttons&&(Pm+=c.movementX*.02,s())};let a=[["Leben",Math.ceil(At)+" / "+Wt()],["Schaden",Nn(B)?ep(0):"\u2013"],["Angriffszeit",Nn(B)?Qf()+" s":"\u2013"],["Waffen-SPS",Nn(B)?Vf():"\u2013"],["Abwehr",B.armor*2+zn(B,4).bonus+Xi("ward")],["Lauftempo","+"+zn(B,5).bonus+"%"],["Erfahrung",B.xp+" / "+na()],["Talentpunkte",mo()],["Geldbeutel",fr(B.coins)]];ce("numbers").innerHTML=a.map(([c,d])=>"<div>"+c+"<strong>"+d+"</strong></div>").join("");let o=c=>{let d=Object.keys(B.bag).map(u=>Rt[u]).filter(u=>u.type===c.type&&u.id!==c.id);c.type===3&&Re&&c.id!=="leinen"?d.push(Rt.leinen):c.rank&&d.push(Rt["g"+c.type+"0"]),ce("swap").innerHTML="<small>"+Eo[c.type]+" \xB7 "+(d.length?"Ersatz w\xE4hlen":"Kein Ersatz im Rucksack")+"</small>";for(let u of d){let p=document.createElement("button");p.style.color=ji[u.rank],p.textContent=u.name+" \xB7 "+(u.type<3?Vf(u)+" SPS":"+"+u.bonus+(u.type===5?"% ":" ")+Qm(u)),p.onclick=()=>{ra(u.id),i()},ce("swap").append(p)}};for(let c of ql(B)){let d=document.createElement("button");d.innerHTML=Pn(c.icon,ji[c.rank])+"<span>"+c.name+"<small>"+Eo[c.type]+" \xB7 "+Ao[c.rank]+"</small></span>",d.style.color=ji[c.rank],d.dataset.key=c.id,d.onclick=()=>o(c),ce("wear").append(d)}e('<h3>Beutel</h3><small>Zum Ausr\xFCsten auf den passenden Platz ziehen oder rechtsklicken. Zum Ablegen zur\xFCck in den Beutel ziehen.</small><div class="bagGrid pouch"></div>');let l=n.querySelector(".pouch");for(let c of Object.keys(B.bag).concat(B.potions?["potion"]:[])){let d=Rt[c];if(!d)continue;let u=document.createElement("button");u.dataset.key=c,u.title=d.name+" \xD7 "+bn(B,c),u.innerHTML=Pn(d.icon,ji[d.rank]),u.onclick=()=>d.type<6?o(zn(B,d.type)):Je(1),l.append(u)}l.children.length||(l.textContent="Leerer Beutel"),Pu(n,B,ra,i,pt),o(ql(B)[Re?1:0]);let h=(c,d)=>{let u=document.createElement("button");u.textContent=c,u.onclick=d,n.querySelector(".sheetLinks").append(u)};h("Spielst\xE4nde",()=>Je(8)),h("Klassen [H]",()=>Je(9)),h("Rucksack [B]",()=>Je(1)),h("Umbenennen",()=>{ce("swap").innerHTML='<input id="rename" maxlength="14"><button>Namen speichern</button>',ce("rename").value=B.name,ce("rename").focus(),ce("swap").querySelector("button").onclick=()=>{B.name=ce("rename").value.replace(/[^a-zA-Z0-9 ]/g,"").trim()||"Aldric",i()}})}function Wf(){return wo.filter(n=>n.visible&&vt(n)<2.9&&(!Mo()||vt(n)<vt(Mo().actor))).sort((n,e)=>vt(n)-vt(e))[0]}var Eu="1234567890-=".split(""),Lm=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal"];B.hotbar??=Eu.map((n,e)=>e);var co=-1,ta=[],_r=[],Ul=!1,jr=null,Xf=0,Dm,Jr=null,Xm=0,ho=localStorage.sound!=="off",Zr,ia=new Rr(16752460,0,9);st.add(ia);function qm(){ho&&(!Zr&&window.AudioContext&&(Zr=new AudioContext),Zr?.state==="suspended"&&Zr.resume())}window.addEventListener("keydown",qm);window.addEventListener("pointerdown",qm);function vr(n){if(!Zr||!ho)return;({strike:[142,72],spell:[335,547,860],heal:[523,659,784],coin:[986,1318],level:[392,494,587,784],hurt:[100,56],select:[300]})[n].forEach((t,i)=>{let r=Zr.createOscillator(),s=Zr.createGain(),a=Zr.currentTime+i*(n==="level"?.135:.056);r.type=["strike","hurt"].includes(n)?"sawtooth":"sine",r.frequency.setValueAtTime(t,a),r.frequency.exponentialRampToValueAtTime(t*(n==="strike"?.3:1.04),a+.16),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(.041,a+.009),s.gain.exponentialRampToValueAtTime(1e-4,a+.23),r.connect(s),s.connect(Zr.destination),r.start(a),r.stop(a+.24)})}function Km(n){let e=pn.indexOf(n);return Ee?[3,3,4,4,4,5][e]:e===6?3:e<3?1:2}function tp(){return Ie<Xf||pn.some(n=>n.visible&&n.victim===Ai)}function Qv(){ia.intensity=ia.intensity?0:24,pt(ia.intensity?"Laterne entz\xFCndet":"Laterne gel\xF6scht")}function Ym(){Ul=!Ul,pt(Ul?"Gegnernamen an":"Gegnernamen aus")}function np(){ce("actions").replaceChildren(),B.hotbar.forEach((n,e)=>{$m("actions",an[n],Eu[e],()=>Ms(n),n);let t=ce("actions").lastChild;Re&&(t.hidden=!jf(n)||!Nn(B)&&n===7&&!B.potions),t.dataset.slot=e,t.draggable=!0,t.ondragstart=i=>{co=e,i.dataTransfer.setData("text/plain",e),ce("tip").style.display="none"},t.ondragover=i=>i.preventDefault(),t.ondrop=i=>{if(i.preventDefault(),co<0)return;let r=B.hotbar;[r[co],r[e]]=[r[e],r[co]],co=-1,np(),_n()},t.ondragend=()=>co=-1})}function ey(n){return Eu[B.hotbar.indexOf(n)]}function Ss(n){jr&&(jr=null,ce("casting").hidden=!0,n&&pt(n))}function Nm(n,e){jr={i:n,duration:e,end:Ie+e,enemy:Mt},ce("casting").hidden=!1,ce("castName").textContent=an[n][1]}function ty(n){if(!jr)return;let{i:e,duration:t,end:i,enemy:r}=jr;if(n||po||e===3&&(!r?.visible||r!==Mt))return Ss("Unterbrochen");ce("castFill").style.width=100*Vt(1,1-(i-Ie)/t)+"%",ce("secs").textContent=dn(0,i-Ie).toFixed(1)+"s",Ie>=i&&(Ss(),Ms(e,!1,!0))}function ny(){let n=tp();if(ce("player").classList.toggle("combat",n),ce("shade").classList.toggle("critical",At<Wt()*.28),Mt){let i=ta.find(r=>r.id===Mt.victim);ce("victim").textContent=i?"Angriff auf "+(i.id===Ai?"dich":i.name):"Wartet",ce("distance").textContent=Math.round(vt(Mt))+" m",ce("enemyEffects").textContent=Mt.slow>Ie?"Unterk\xFChlt \xB7 "+Math.ceil(Mt.slow-Ie)+"s":Mt.taunt>Ie?"Gereizt \xB7 "+Math.ceil(Mt.taunt-Ie)+"s":""}let e=[[4,bo],[5,So],[6,xo]].filter(([i,r])=>r>Ie),t=e.map(([i,r])=>i+"-"+Math.ceil(r-Ie)).join();t!==ce("buffs").dataset.signature&&(ce("buffs").dataset.signature=t,ce("buffs").innerHTML=e.map(([i,r])=>'<div title="'+an[i][1]+'">'+Pn(an[i][0])+"<b>"+Math.ceil(r-Ie)+"</b></div>").join("")),ce("swing").hidden=!xr||!Mt,ce("swing").style.setProperty("--ready",100*Vt(1,(Ie-Xm)/Qf())+"%");for(let[i,r]of B.hotbar.entries()){let s=ce("actions").children[i],a=dn(fo[r],r<10?Bl:0)-Ie;s.lastChild.textContent=a>.01?a>=1?Math.ceil(a):a.toFixed(1):"",s.style.setProperty("--cool",Math.round(Vt(1,dn(0,a/dn(.5,an[r][4])))*360)+"deg"),s.classList.toggle("lit",r===0&&xr||r===10&&Ul||r===11&&ia.intensity>0),s.classList.toggle("far",!!Mt&&r<4&&!(B.spec===5&&[1,2].includes(r))&&vt(Mt)>(r===3?24:si().range)),s.classList.toggle("spent",gr<an[r][3]),r===7&&(s.dataset.count=B.potions)}}function iy(n,e,t){if(n("<small>Lade Spieler am Rabenpass ein. Im Umkreis von 30 Metern z\xE4hlen Siege f\xFCr alle Gruppenmitglieder. Jeder erh\xE4lt eigene Beute. Mit /p schreibst du der Gruppe.</small>"),_r.length&&(n("<h3>Gruppe \xB7 "+_r.length+" / 5</h3>"),_r.forEach((i,r)=>{e(Pn(Vi[i.spec].icon)+i.name+" \xB7 "+Vi[i.spec].name+(i.id===Ii?" \u2713":""),()=>{ip(r),t()})}),Ee?e("Zum Verlies",()=>Je(10)):e("Gruppe verlassen",()=>{qi({invite:"leave"}),Tn()})),!Ee){let i=ta.filter(r=>r.id!==Ai&&!r.group);n("<h3>Spieler am Pass</h3>"),i.length||n("<p>Keine freien Abenteurer in der N\xE4he. Mit J findest du Gef\xE4hrten f\xFCr das Verlies.</p>");for(let r of i)e("Einladen "+r.name+" #"+r.id+" \xB7 "+Vi[r.spec].name,()=>{qi({invite:r.id}),Tn()})}e("Liste aktualisieren",t)}function ip(n){let e=_r[n];e&&(Ii=Ii===e.id?null:e.id,pt(Ii?"Fokus \xB7 "+e.name:"Automatisch heilen"),Jm(_r))}function Zm(){let n=_r.find(t=>t.id===Ii);if(!n)return pt("W\xE4hle zuerst ein Gruppenmitglied");let e=pn[n.aim];if(!e?.visible)return pt("Dein Gef\xE4hrte hat kein Ziel");mi(e)}function ry(n){let e=ce("invitation");clearTimeout(Dm),e.hidden=!1,e.firstElementChild.textContent=n+" l\xE4dt dich in eine Gruppe ein.";for(let t of e.querySelectorAll("button"))t.onclick=()=>{qi({invite:t.dataset.answer}),e.hidden=!0};Dm=setTimeout(()=>e.hidden=!0,3e4)}function sa(){let n=[["Eisenhieb","Spalten","Schildprovokation"],["Doppelschnitt","Wirbelwind","Konter"],["Schnellschuss","Pfeilhagel","Durchbohren"],["Eisschuss","Hagelsturm","Frostfalle"],["Glut","Feuersturm","Sonneneruption"],["Sonnenlanze","Heilendes Licht","Zuflucht"]][B.spec];for(let t=0;t<3;t++)an[t][0]=[["Broadsword","SaberSlash","ShieldBash"],["CrossedSwords","SaberSlash","RuneSword"],["BowArrow","SplitArrows","RuneSword"],["BowArrow","SplitArrows","FrozenArrow"],["WizardStaff","MagicSwirl","Fireball"],["WizardStaff","Healing","WingedShield"]][B.spec][t],an[t][1]=n[t],an[t][2]=[si().color,B.spec===5?"#27ac77":"#ce6830",si().color][t],an[t][5]=[si().range+" m \xB7 Beginnt den automatischen Angriff.",B.spec===5?"Heilt dein Ziel oder den schwersten Verwundeten um 62 LP.":"Trifft Gegner im Umkreis von 6 m um dein Ziel.",si().blurb][t];let e=[["Letzte Bastion","Blockt 10 s lang fast allen Schaden und heilt 40 LP.","WingedShield"],["Klingenrausch","8 s lang doppelter Schaden und schnellere Hiebe.","CrossedSwords"],["Adlerauge","8 s lang doppelter Schaden und k\xFCrzere Abklingzeiten.","BowArrow"],["Wintersturm","8 s lang doppelter Schaden und Sprint.","FrozenArrow"],["Inferno","8 s lang doppelter Schaden und volles Mana.","Fireball"],["Strahlenkranz","Heilt nahe Verb\xFCndete und f\xFCllt Mana auf.","Healing"]][B.spec];an[6][0]=e[2],an[6][1]=e[0],an[6][5]=e[1],an[0][4]=Qf(),an[2][5]=["Provoziert 6,5 s lang und sch\xFCtzt dich 3 s lang.","Trifft und sch\xFCtzt dich 3 s lang.","Durchbohrt ein Ziel in bis zu 27 m Entfernung.","Verlangsamt einen Gegner f\xFCr 6 s.","Trifft einen Gegner in bis zu 21 m Entfernung.","Heilt nahe Verb\xFCndete um 32 LP."][B.spec],an[3][1]=["Glutblitz","Flammenmesser","Feuerpfeil","Frostfeuer","Meteorsplitter","Morgenfunke"][B.spec],ce("tip").style.display="none",np(),document.querySelector(".caption small").textContent=Gm(),ce("portrait").innerHTML=Pn(Nn(B)?B.spec===0?"VisoredHelm":si().icon:"FurShirt")}function sy(n){if(Re&&!Re.done.H12)return pt("Die Spezialisierung folgt nach der Aussage.");if(Ee)return Je(10);let e=Wt();bo=So=xo=0,Ss(),Jr=null,B.spec=n,At=Math.round(At/e*Wt());let t=He;t.dispose?.(),He=Au(n,B.gear.join("")),He.position.copy(t.position),st.remove(t),mi(null),sa(),_n(),Tn(),pt(si().name+" \xB7 "+si().role)}function Fm(n,e){Ts&&(Ts.visible=!1),Ss(),Jr=null,ce("invitation").hidden=!0,_r=[],ta=[],ce("party").dataset.hash="",Ee=n,dr=e,Ii=null,mi(null),Tn(),wm(!!n);for(let t of Ci)t.visible=t.area===n;n&&!Ff&&(Ff=[0,0,4,1,1,0].map((t,i)=>{let r=Qs(3347511,t,"000000",{npc:"gegner",stage:4,armed:!0});return r.scale.setScalar(i===5?2.16:i===2?1.77:1.26),r.rotation.y=bs,r.title=document.createElement("div"),r.title.className="tag foe",ce("labels").append(r.title),Gi(r,0,1.82,-.24,.68,16716322),r})),pn.forEach(t=>{t.visible=!1,t.title&&(t.title.style.display="none")}),pn=n?Ff:Vm,pn.forEach(t=>{t.visible=!1,t.to=null});for(let t of Dr.values())t.dispose?.(),st.remove(t),t.tag.remove();Dr.clear(),Un.visible=!n,mr.visible=!1,document.querySelector(".orn").textContent=n?"Der versunkene Chor":"Rabenpass",ce("region").textContent=n?"Gruppe \xB7 "+n:"Die Aschenmark",ce("party").replaceChildren(),gi=Ri=0,go=n?.16:.12,Zi(He,0,5),_n(),fn(n?"Im versunkenen Chor \xB7 "+n:"Zur\xFCck am Rabenpass.","#ffcb78")}function Jm(n){let e=ce("party"),t=n.map(i=>[i.id,i.hp,i.max,i.spec,i.name,Ii].join()).join("|");if(e.dataset.hash!==t){e.dataset.hash=t,e.replaceChildren();for(let i of n){let r=document.createElement("button");r.className=Ii===i.id?"chosen":"",r.innerHTML=Pn(Vi[i.spec].icon)+"<span></span><small></small>",r.querySelector("span").textContent=i.name+(i.id<0?" \xB7 KI":i.id===Ai?" \xB7 Du":""),r.querySelector("small").textContent=i.hp+" / "+i.max,r.style.setProperty("--life",i.hp/i.max*100+"%"),r.title="Fokus "+i.name+" \xB7 F"+(n.indexOf(i)+2),r.onclick=()=>ip(_r.findIndex(s=>s.id===i.id)),r.oncontextmenu=s=>{s.preventDefault(),Ii=i.id,Zm()},e.append(r)}}}var mr=new Qt(new ks(4,48),new gn({transparent:!0,opacity:.49,color:16720401,side:tn}));mr.rotation.x=-bs/2;mr.visible=!1;st.add(mr);(Re||B.spec||B.gear.some(Boolean)||He.setLook)&&(He.dispose?.(),st.remove(He),He=Au(B.spec,B.gear.join("")),Zi(He,0,Re&&!Re.cover?15:Re&&Re.carry?12:5));var an=[["Broadsword","Eisenhieb","#658ead",0,.8,"Trifft einen nahen Gegner und startet den automatischen Angriff."],["SaberSlash","Spalten","#f1691c",12,3,"Trifft alle Gegner in 4 m Entfernung."],["ShieldBash","Schildsto\xDF","#3677cc",10,4,"Trifft einen Gegner und sch\xFCtzt dich f\xFCr 3 s."],["Fireball","Glutblitz","#ec3713",18,2,"Schleudert Feuer bis zu 24 m weit."],["WingedShield","Bollwerk","#ba8220",15,12,"Verringert erlittenen Schaden 7 s lang."],["BootKick","Windschritt","#26aa86",8,9,"Verdoppelt das Lauftempo f\xFCr 5 s."],["WolfHowl","Schlachtruf","#9453ba",15,15,"Verdoppelt den Angriffsschaden f\xFCr 8 s."],["HealthPotion","Heiltrank","#ac1326",0,6,"Heilt 70 Lebenspunkte."],["HandBandage","Verband","#3d8b63",0,30,"Bleib au\xDFerhalb des Kampfes 2,5 s stehen, um 55 % Leben zu regenerieren."],["ForestCamp","Heimkehr","#635dba",0,60,"Bleib au\xDFerhalb des Kampfes 4 s stehen, um zum Rabenpass zur\xFCckzukehren."],["Compass","Gegnernamen","#7c573c",0,0,"Blendet Gegnernamen ein oder aus. Auch mit V."],["OldLantern","Reiselaterne","#bf7224",0,0,"Erhellt die Umgebung."]],vu=[["VisoredHelm","Charakter","C"],["ShoulderBag","Rucksack","B"],["SpellBook","Talente","M"],["ScrollUnfurled","Tagebuch","L"],["TreasureMap","Karte","\u21E7M"],["Cog","Spielmen\xFC","Esc"]],ay=0;function Pn(n,e="#e1be7e"){let t="grad"+ay++;return'<svg viewBox="0 0 512 512"><linearGradient id="'+t+'" x2=".42" y2="1"><stop stop-color="#fffce8"/><stop offset=".51" stop-color="'+e+'"/><stop offset="1" stop-color="#786047"/></linearGradient><path fill="url(#'+t+')" d="'+Im[n]+'"/></svg>'}ce("portrait").innerHTML=Pn("VisoredHelm","#c7cad0");function $m(n,e,t,i,r){let[s,a,o,l,h,c]=e,d=document.createElement("button");d.ariaLabel=a,d.innerHTML=Pn(s,n==="actions"?"#ffebc1":void 0)+"<kbd>"+t+"</kbd><span></span>",n==="actions"&&(d.className="skill",d.style.setProperty("--tone",o)),n==="actions"&&!jf(r)&&(a+=" \xB7 Gesperrt [M]",d.classList.add("sealed"),d.title=a+" \xB7 Unter Talente lernen [M]",i=()=>Je(2)),d.onclick=i,d.onmouseenter=()=>{let u=ce("tip");u.innerHTML="<strong>"+a+"</strong>"+(c?"<br>"+l+" Mana \xB7 "+h+"s Abklingzeit<br><small>"+c+"</small>":""),u.style.display="block";let p=oy();u.style.left=Vt((d.getBoundingClientRect().x+10)/p,innerWidth/p-u.offsetWidth-12)+"px"},d.onmouseleave=()=>ce("tip").style.display="none",ce(n).append(d)}function oy(){return ce("hud").getBoundingClientRect().width/ce("hud").offsetWidth}sa();vu.forEach(([n,e,t],i)=>$m("menus",[n,e],t,()=>Je(i)));var Wt=()=>(B.spec===0?200:120)+B.level*20+(B.elixir?20:0)+(B.route==="watch"?15:0)+B.armor*25+Xi("guard")*20+zn(B,3).bonus,At=Wt(),gr=100;function yo(n,e,t){let i=ce(n);i.style.setProperty("--p",100*e/t+"%"),i.textContent=Math.floor(e)+" / "+t}function jm(){ce("name").textContent=B.name,ce("level").textContent=B.level,ce("xp").textContent=B.xp+" / "+na()+" EP"+(mo()?" \xB7 "+mo()+" Punkte [M]":""),yo("hp",At,Wt()),yo("mana",gr,100),ce("xp").style.setProperty("--p",100*B.xp/na()+"%")}jm();var ly=ce("map").getContext("2d"),aa=document.createElement("div");aa.className="tag";aa.innerHTML="<b>!</b>W\xE4chter Elric";ce("labels").append(aa);function uo(n,e,t){let i=e.position.clone();i.y+=t,i.project(un),n.style.display=i.z>1||i.z<0?"none":"block",n.style.left=(i.x+1)*50+"%",n.style.top=(1-i.y)*50+"%"}var gi=0,go=Re?.095:.12,zl=Re?6.35:7.65;function cy(){let n=He.position.clone();if(n.y+=1.36+Vt(1,zl/6)*.68,un.position.copy(n).add(new X(pr(gi)*vs(go),pr(go),vs(gi)*vs(go)).multiplyScalar(zl)),!Ee){let e=un.position.clone().sub(n).normalize();for(let t=.8;t<zl;t+=.22)if(Dl(n.x+t*e.x,n.z+t*e.z)){un.position.copy(n).addScaledVector(e,Math.max(.5,t-.28));break}}un.position.y=dn(un.position.y,wn(un.position.x,un.position.z)+.6),Ee&&(un.position.x=dn(-10.6,Vt(10.6,un.position.x))),un.lookAt(n),un.updateMatrixWorld(),uo(aa,Un,2.24)}function Qm(n){return{damage:"Schaden",health:"Leben",defense:"Abwehr",speed:"Lauftempo"}[n.stat]}var pu=[[],[]],yu=0;function fn(n,e="#efe2c9",t=0){let i=document.createElement("div");i.textContent=n,i.style.color=e,pu[t].push(i),pu[t].length>70&&pu[t].shift(),eg()}function eg(){ce("lines").replaceChildren(...pu[yu]),ce("lines").scrollTop=99999,Array.from(ce("tabs").children).forEach((n,e)=>n.className=e===yu?"active":"")}Array.from(ce("tabs").children).forEach((n,e)=>n.onclick=()=>{yu=e,eg()});var Um;function pt(n){clearTimeout(Um),ce("notice").textContent=n,Um=setTimeout(()=>ce("notice").textContent="",2300)}function _n(){jm(),Xv(),localStorage[Zf(Gl)]=JSON.stringify(B)}_n();fn("Willkommen in der Aschenmark.","#ffd47d");fn("Umschalt + M \xF6ffnet die Karte mit den Lehrmeistern.","#b6d6a0");fn(Re?"Mit F interagieren \xB7 L \xF6ffnet dein Tagebuch.":"Freies Spiel \xB7 Die achte Marke \xFCber C in einem neuen Spielstand beginnen.");var vt=n=>di(He.position.x-n.position.x,He.position.z-n.position.z),Mt=null,xr=!1,Ie=0,qf=-1,bo=0,So=0,xo=0,Bl=0,fo=an.map(()=>0),kl,Ai,Dr=new Map,Ol=[],Vl=n=>Ee?["Chorwache","Chorwache","Bruder Veyr","Aschew\xE4chter","Aschew\xE4chter","F\xFCrst Malrec"][n]:n===6?"Schwarzfang":n===4?"Rostl\xE4ufer":"Waldwolf";function bu(n,e){for(B.coins+=e,B.xp+=n,fn("Erhalten "+n+" EP"+(e?" und "+fr(e):"")+".","#b7abff");B.xp>=na()&&B.level<Ou(Re);)B.xp-=na(),B.level++,vr("level"),At=Wt(),pt("Stufe "+B.level+" \u2022 2 neue Talentpunkte"),fn("Mit M \xF6ffnest du die Talente.","#ffce64");Re&&B.level>=Ou(Re)&&(B.xp=Vt(B.xp,na()-1)),_n()}function mi(n){if(Mt=n,xr=!1,Jr=null,jr?.i===3&&Ss(),ce("target").innerHTML="",!n)return;vr("select");let e=pn.indexOf(n);ce("target").innerHTML='<div class="frame"><div class="caption"><strong>'+Vl(e)+'</strong><small id="distance"></small></div><div class="bar" id="enemyHP"></div><div id="victim"></div></div><div id="foeIcon">'+Pn(Ee?"VisoredHelm":e===4?"BowArrow":"WolfHead","#e7b6a0")+'</div><b id="foeLevel">'+Km(n)+'</b><small id="enemyEffects"></small>',yo("enemyHP",n.hp,n.max)}function Su(){function n(e){let t=e.position.x-He.position.x,i=e.position.z-He.position.z,r=-(t*pr(gi)+i*vs(gi))/dn(.01,vt(e));return vt(e)+(r<.15?35:0)-(e.victim===Ai?9:0)}return pn.filter(e=>e.visible&&vt(e)<34).sort((e,t)=>n(e)-n(t))}function qi(n){kl?.readyState===1&&kl.send(JSON.stringify(n))}function Uf(n,e){let t=document.createElement("div");t.className="tag hit",t.textContent=e,ce("labels").append(t),uo(t,n,1.5),setTimeout(()=>t.remove(),900)}function tg(){kl=new WebSocket(location.origin.replace(/^http/,"ws")),kl.onclose=()=>{Ee&&Fm("",0),fn("Verbindung zum Rabenpass wird aufgebaut \u2026"),setTimeout(tg,1800)},kl.onmessage=({data:n})=>{let e=JSON.parse(n);if(e.id&&(Ai=e.id),e.invite&&ry(e.invite),e.chat&&fn(e.chat,"#c7e9ef"),e.error)if(fn(e.error),Ln===10){let t=ce("panel").querySelector(".error")||document.createElement("p");t.className="error",t.textContent=e.error,ce("panel").prepend(t)}else pt(e.error);if(e.zone!==void 0&&Fm(e.zone,e.wave),e.heal&&(vr("heal"),At=Vt(Wt(),At+e.heal)),e.mend){let t=e.mend===Ai?He:Dr.get(e.mend);t&&(Uf(t,"+"+e.amount),Ol.push({start:Ie,dest:t,origin:t.position.clone(),sprite:Gi(st,0,0,0,3.8,4521864)}))}if(e.cleared&&(dr=e.cleared,_n(),pt(Jf[dr]),dr===4&&(ku(Re,"dungeon"),bu(95,40),fn("Der Chor ist befreit! Mit J verlassen."))),e.mobs){dr=e.wave,ta=e.players;let t=ta.find(i=>i.id===Ai);_r=Ee?ta:t?.group?ta.filter(i=>i.group===t.group):[],Ii&&!_r.some(i=>i.id===Ii)&&(Ii=null),Jm(_r),mr.visible=!!e.blast,e.blast&&(mr.position.set(e.blast.x,.096,e.blast.z),mr.userData.deadline=Ie+(e.blast.left??Math.max(0,e.blast.end-Date.now()))/1e3),e.mobs.forEach(({x:i,z:r,h:s,id:a,max:o,wave:l,victim:h,tauntLeft:c,slowLeft:d})=>{let u=pn[a];u.victim=h,u.taunt=Ie+c/1e3,u.slow=Ie+d/1e3,u.visible=s>0&&dr===l,u.max=o,u.hp=s,!u.visible&&Mt===u&&mi(null),Mt===u&&yo("enemyHP",s,o),(!u.to||di(u.position.x-i,u.position.z-r)>6)&&Zi(u,i,r),u.to={x:i,z:r}});for(let[i,r]of Dr)e.players.some(s=>s.id===i)||(r.dispose?.(),st.remove(r),r.tag.remove(),Dr.delete(i));for(let i of e.players)if(i.id!==Ai){let r=Dr.get(i.id);if((!r||r.spec!==i.spec||r.gear!==i.gear)&&(r&&(r.dispose?.(),st.remove(r),r.tag.remove()),r=Au(i.spec,i.gear,i.look??{stage:4,armed:!0}),r.gear=i.gear,r.spec=i.spec,r.tag=document.createElement("div"),r.tag.className="tag",r.tag.style.color="#87d5ff",ce("labels").append(r.tag),Dr.set(i.id,r),Zi(r,i.x,i.z)),i.look){let s=JSON.stringify(i.look);s!==r.lookKey&&(r.setLook?.(i.look),r.lookKey=s)}r.visible=i.hp>0,r.tag.style.display=r.visible?"block":"none",r.tag.textContent=i.name+(i.id<0?" \xB7 KI":" \xB7 "+(i.look?.armed===!1?"Durchreisender":Vi[i.spec].name)),r.to=i}}if(e.damage){let t=pn[e.mob];Uf(t,e.damage),e.source===Ai&&(Xf=Ie+4,vr(e.skill===3||B.spec>=4?"spell":"strike")),e.source===Ai&&fn(an[e.skill][1]+" trifft "+Vl(e.mob)+" f\xFCr "+e.damage+".","#ffe4a8",1);let i=e.source===Ai?He:Dr.get(e.source);i&&(i.attack=Ie,Ol.push({start:Ie,dest:t,origin:i.position.clone(),sprite:Gi(st,0,0,0,e.skill===3?2.3:1.25,[16768162,16746564,12844936,5623039,13850879,16772770][i===He?B.spec:i.spec])}))}if(e.hurt){Xf=Ie+4,jr?.i>=8&&Ss("Unterbrochen"),vr("hurt");let t=Math.max(1,Math.round((e.hurt-Xi("ward")-B.armor*2-zn(B,4).bonus)*(Ie<bo?.22:1)));At-=t,fn("Erlittener Schaden "+t+" Schaden.","#ff8877",1),Uf(He,"\u2212"+t),At<=0&&(Ss(),Jr=null,At=Wt(),gr=100,Zi(He,0,5),gi=Ri=0,mi(null),Tn(),pt("Am Eingang wiederbelebt"),ws.clear(),$r=!1)}e.kill!==void 0&&(Ee||Nn(B))&&(Yv(e.kill),Ee?Fl([8,8,9,10,10,11][e.kill]):e.kill===6?Fl(13):e.kill!==4&&(Fl(7),Fl(12)),!Ee&&e.kill!==4&&ku(Re,e.kill===6?"boss":"wolf"),fn(Vl(e.kill)+" besiegt.","#f9ce79"),bu(Ee?12:e.kill===6?55:22,0))}}tg();function Ms(n,e=!1,t=!1){if(Re&&n<7&&!Nn(B)){xr=!1,e||pt("Die erste Waffe erh\xE4ltst du am \xDCbungsplatz im zweiten Kapitel.");return}if(n===10)return Ym();if(n===11)return Qv();if(jr)return;if(n>=8&&!t)return tp()?pt("Im Kampf nicht verf\xFCgbar"):Ie<fo[n]?pt("Noch nicht bereit"):n===8&&At>=Wt()?pt("Du bist bereits gesund"):n===9&&Ee?pt("Verlasse das Verlies mit J"):(xr=!1,$r=!1,Nm(n,n===8?2.5:4));if(n===8&&t&&(At=Vt(Wt(),At+Math.ceil(Wt()*.55)),vr("heal")),n===9&&t&&(Zi(He,0,5),gi=Ri=0,mi(null),vr("spell")),!jf(n))return pt("Lerne diese F\xE4higkeit unter Talente [M]");n===0&&!e&&(Mt||mi(Su()[0]),Mt&&(xr=!0));let[,i,,r]=an[n],s=a=>{e||pt(a)};if(!t&&(Ie<fo[n]||Ie<Bl)){if(!e&&dn(fo[n],Bl)-Ie<=.4){Jr={i:n,until:Ie+.51};return}return s("Noch nicht bereit")}if(gr<r)return s("Zu wenig Mana");if(B.spec===5&&(n===1||n===2))qi({mend:n,focus:Ii}),qf=Ie;else if(n<4){let a=Su();if((!Mt||n===1&&si().range===4)&&mi(a[0]),!Mt)return s("Kein Gegner in der N\xE4he");if(vt(Mt)>(n===3?24:si().range))return s("Au\xDFer Reichweite");if(n===3&&!t)return Nm(n,1.3);let o=ep(n,Ie<xo?2:1);n===0&&(Xm=Ie),!ws.size&&!pi&&(Ri=Math.atan2(He.position.x-Mt.position.x,He.position.z-Mt.position.z)),qi({id:pn.indexOf(Mt),dmg:o,skill:n}),qf=Ie,xr=!0}if((n===2&&B.spec<2||n===4)&&(bo=Ie+(n===2?3:7)),n===5&&(So=Ie+5),n===6&&(B.spec?B.spec===5?(qi({mend:2}),gr=100+r):(xo=Ie+8,B.spec===3&&(So=Ie+8),B.spec===4&&(gr=100+r)):(bo=Ie+10,At=Vt(Wt(),At+40))),n===7){if(!B.potions)return s("Kaufe Heiltr\xE4nke bei Bram oder Lysa");if(At>=Wt())return s("Du bist bereits gesund");B.potions--,At=Vt(Wt(),At+70),_n()}n>=4&&pt(i),fo[n]=Ie+an[n][4]*(Ie<xo&&[1,2].includes(B.spec)&&n<4?.72:1),Bl=Ie+.5,gr-=r}var ea,Wi;function hy(){if(ea)return ea;ea=document.createElement("canvas"),ea.width=1400,ea.height=1680;let n=ea.getContext("2d"),e=553,t=()=>(e=e*16807%2147483647)/2147483647;n.setTransform(14,0,0,14,700,980),n.fillStyle="#dab779",n.fillRect(-50,-70,100,120);function i(o,l,h,c){n.beginPath();for(let[d,u]of o)n.lineTo(d,u);c&&(n.closePath(),n.fillStyle=c,n.fill()),n.lineWidth=h,n.strokeStyle=l,n.stroke()}let r="#56371d";for(let o=0;o<90;o++){let l=t()*63-31,h=t()*86-55,c=t()*10+3,d=n.createRadialGradient(l,h,0,l,h,c);d.addColorStop(0,o%2?"#8b622147":"#ffefab42"),d.addColorStop(1,"#e3bf8300"),n.fillStyle=d,n.fillRect(l-c,h-c,2*c,2*c)}for(let o=-60;o<33;o+=2.9)for(let l of[-1,1])for(let h=0;h<5;h++){let c=l*(21+4*h+1.9*pr(o*.29)+t()*4),d=o+t()*2,u=3+t()*5;i([[c-4,d],[c-1.6,d-u*.57],[c,d-u],[c+1,d-u*.58],[c+1.5,d-u*.64],[c+4,d]],"#74512e",.18,"#c49e60");for(let p=.1;p<.97;p+=.09)i([[c+p*2,d-u+u*p],[c+p*3+.4,d-u+u*p+.8]],r,.08)}for(let o=0;o<900;o++){let l=t()*45-22,h=t()*85-55;if(Math.abs(l)<6+t()*5||Math.hypot((l+16)/9,(h+22)/10)<1||Math.abs(l)<15&&h>-14)continue;let c=.65+t()*1.1;i([[l-.6,h],[l,h-c],[l+.6,h],[l,h-.16]],"#594827",.095,o%3?"#868039":"#a8964b")}if(!Bt){for(let o=0;o<4;o++){let l=[];for(let h=0;h<83;h++){let c=h/13,d=1.03-o*.049+.038*vs(7*c)+.014*pr(22*c);l.push([-16+7*d*vs(c),-22+8*d*pr(c)])}i(l,o?"#f8eab46b":"#564329",o?.1:.22,o?null:"#568486")}i([[-13,-19],[-8,-19]],r,.6)}let s=[[],[[-1,4],[-5,4],[-6,0],[-5,-6],[-5,-14],[-8,-19],[-7,-25],[-11,-30],[-5,-35],[ur(-38),-38]],[[1,4],[5,4],[6,-4],[5,-12],[12,-16],[9,-19],[6,-27],[ur(-30),-30]],[[0,5],[5,10],[4,14],[0,17],[-4,12],[-5,9],[0,5]]];for(let o=-49;o<28;o+=.4)s[0].push([ur(o),o]);for(let[o,l]of s.entries())n.lineJoin="round",i(l,r,o?.91:1.75),i(l,"#ecd295",o?.62:1.33);function a(o,l,h,c){n.fillStyle="#4a3019",n.fillRect(o-h/2,l-c/2,h,c),n.fillStyle="#ab562c",n.fillRect(o-h/2+.24,l-c/2+.24,h-.48,c-.48),n.fillStyle="#75391c",n.fillRect(o-h/2+.24,l,h-.48,c/2-.24)}for(let o of[-1,1]){for(let l of[-10,10,17,23])a(10*o,l,5,4);a(5*o,3.55,3,2),a(6*o,-29,1.9,2.4)}a(0,-49,17,5);for(let o of[-9,-3,3,9])a(o,-47,3,3);for(let o=0;o<55e3;o++)n.fillStyle=o%2?"#3e2d1533":"#fff7c337",n.fillRect(t()*84-42,t()*90-60,.03+t()*.23,.09);return ea}function zf(n,e,t,i,r=2.2){n.font="bold "+r+"px Georgia",n.textAlign="center",n.lineWidth=.52,n.strokeStyle="#f1dba4",n.fillStyle="#382514",n.strokeText(e,t,i),n.fillText(e,t,i)}function uy(n,e,t){n.className="atlas",e('<canvas id="big" width="1200" height="1200"></canvas><small>\u25B2 Standort &nbsp; \u25C6 Lehrmeister &nbsp; \u25CF Gegner &nbsp; \u25A0 Auftragsziel<br>Klicke auf die Karte, um einen Wegpunkt zu setzen.</small>');let i=ce("big"),r=()=>rp(i.getContext("2d"),!0);i.onclick=s=>{let a=i.getBoundingClientRect();Wi={x:dn(-19,Vt(19,((s.clientX-a.left)/a.width-.5)*300/3.8)),z:dn(-44,Vt(17,((s.clientY-a.top)/a.height-.5)*300/3.8-15))},r()},t("Wegpunkt entfernen",()=>{Wi=null,r()}),r()}function rp(n,e=!1){let t=e?3.8:5.7,i=e?0:He.position.x,r=e?-15:He.position.z;if(n.save(),e&&n.scale(4,4),n.fillStyle="#594d31",n.fillRect(0,0,300,300),n.translate(150-i*t,150-r*t),n.scale(t,t),Ee||n.drawImage(hy(),-50,-70,100,120),Ee)n.fillStyle="#151426",n.fillRect(-60,-65,120,125),n.fillStyle="#565066",n.fillRect(-9,-47,18,59),n.fillStyle="#833849",n.fillRect(-2,-47,4,59);else for(let s of wo)if(s.visible){let a=s.job===Of()?1.65:.79;n.fillStyle=s.job===Of()?"#9cffff":"#eee0ae",n.fillRect(s.position.x-a,s.position.z-a,2*a,2*a)}for(let s of Ci)s.area===Ee&&(n.fillStyle="#ff9a28",n.fillRect(s.position.x-.72,s.position.z-.72,1.44,1.44));for(let s of[...pn,...Dr.values(),Un])s.visible&&(n.fillStyle=s===Un?"#ffcd31":pn.includes(s)?"#d94022":"#82c8ff",n.strokeStyle="#301b11",n.lineWidth=.27,n.beginPath(),n.arc(s.position.x,s.position.z,s===Un?1.31:s===pn[6]?1.45:.84,0,7),n.fill(),n.stroke());if(!Ee)for(let{actor:s}of Yi)n.fillStyle="#ffd979",n.font="bold 4px Georgia",n.textAlign="center",n.fillText("\xA4",s.position.x,s.position.z+1);if(!Ee){if(e){for(let[s,a,o,l]of[["RABENFESTE",0,-51,2.7],["Nordbogen",1,-32],["Wolfswald",14,-23],["Marktplatz",.5,8],["S\xFCdtor",0,20],["Osthang",17,-12],["Bram",-9,4],["Lysa",9,4],["Elric",-5,-3],["N",30,-45,3.2]])zf(n,s,a,o,l);zf(n,Bt?"Westhang":"Spiegelsee",-16,-23);for(let s=0;s<8;s++){let a=s*bs/4;n.save(),n.translate(30,-39),n.rotate(a),n.beginPath(),n.moveTo(-.55,0),n.lineTo(0,s%2?2:4),n.lineTo(.55,0),n.fillStyle="#5c3921",n.fill(),n.restore()}}for(let s of Ki){let{x:a,z:o}=s.actor.position;n.fillStyle="#214937",n.strokeStyle="#f9d697",n.lineWidth=.24,n.beginPath(),n.moveTo(a,o-1.25),n.lineTo(a+.9,o),n.lineTo(a,o+1.25),n.lineTo(a-.9,o),n.closePath(),n.fill(),n.stroke(),e&&zf(n,s.name,a+(a<0?-4:4),o+.5)}if(fi?.point){let[s,a]=fi.point,o=e?1:Math.min(1,21/Math.max(.1,di(s-i,a-r)));n.save(),n.translate(i+(s-i)*o,r+(a-r)*o),n.rotate(bs/4),n.fillStyle="#ffdf84",n.strokeStyle="#452808",n.lineWidth=.42,n.fillRect(-1.25,-1.25,2.5,2.5),n.strokeRect(-1.25,-1.25,2.5,2.5),n.restore()}if(Wi){let s=Wi.x-i,a=Wi.z-r,o=e?1:Vt(1,22/dn(.1,di(s,a)));n.lineWidth=.55,n.strokeStyle="#9f1612",n.beginPath();for(let l of[-1,1])n.moveTo(i+s*o-1.4,r+a*o-l*1.4),n.lineTo(i+s*o+1.4,r+a*o+l*1.4);n.stroke()}}n.strokeStyle="#33200d",n.lineWidth=.32,n.translate(He.position.x,He.position.z),n.rotate(-gi),n.fillStyle="white",n.beginPath(),n.moveTo(0,-3),n.lineTo(2,2),n.lineTo(0,1.3),n.lineTo(-2,2),n.closePath(),n.fill(),n.stroke(),n.restore()}var Ln=-1,ws=new Set,$r=!1,pi=0,Kf=!1,po=0,Yf=0;function Tn(){Ln=-1,ce("panel").hidden=!0}function Je(n){if(ce("panel").scrollTop=0,ce("tip").style.display="none",Ln===n)return Tn();Ln=n,ws.clear(),$r=!1,pi=0;let e=ce("panel");e.hidden=!1,e.className=n===9?"specializations":"",e.innerHTML="<h2>"+(vu[n]?.[1]||["W\xE4chter Elric","Tastenbelegung","Spielst\xE4nde","Klassen","Verlies",...Yi.map(s=>s.name),"Bram","Lysa","Beute","Freunde und Gruppe",...Ki.map(s=>s.name+" \xB7 "+s.title),"Die achte Marke",Yr?.title][n-6])+'</h2><button class="close">\xD7</button>',e.querySelector("button").onclick=Tn;function t(s){e.insertAdjacentHTML("beforeend",s)}function i(s,a){let o=document.createElement("button");o.innerHTML=s,o.onclick=a,e.append(o)}function r(){_n(),Ln=-1,Je(n)}if(n===20||n===21){if(e.classList.add("storyPanel"),n===20)return fi.panel(t,i);t("<p>"+Yr.line+"</p>"),Yr.earned&&t('<div class="wages">'+Yr.earned+"</div>"),Yr.item&&i("Anziehen \xB7 "+Rt[Yr.item].name,()=>{ra(Yr.item),He.action?.("dress"),Tn()}),i(Yr.item?"Im Rucksack lassen":"Weiter",Tn);return}if(n===16)return iy(t,i,r);if(n===1||n===11||n===12)return fy(e,n-11);if(n===2&&Re&&!Nn(B)){t("<p>Spare deine Punkte f\xFCr die Waffenprobe im zweiten Kapitel. Danach kannst du hier deine ersten Talente erlernen.</p>"),i("Tagebuch [L]",()=>Je(3));return}if(n===9){if(Re&&!Re.done.H12){t("<p>Du w\xE4hlst deine erste Waffe im zweiten Kapitel am \xDCbungsplatz. Nach \u201EAussage gegen Aussage\u201C sind alle sechs Spezialisierungen der Aschenwacht verf\xFCgbar.</p>");for(let s of Vi)t("<p><strong>"+s.name+" \xB7 "+s.role+"</strong><br>"+s.blurb+"</p>");return}t('<div class="faction">Die Aschenwacht</div><p>W\xE4hle am Rabenpass eine Spezialisierung. Stufe, Ausr\xFCstung und Talentpunkte bleiben erhalten.</p><div id="choices"></div>'),Vi.forEach((s,a)=>{let o=document.createElement("button");o.style.setProperty("--hue",s.color),o.className=B.spec===a?"picked":"",o.innerHTML="<div>"+Pn(a===0?"VisoredHelm":s.icon)+"</div><small>"+s.order+" \xB7 "+s.role+"</small><strong>"+s.name+(B.spec===a?" \u2713":"")+"</strong><span>"+s.blurb+"</span>",o.onclick=()=>sy(a),ce("choices").append(o)}),Ee&&t("<small>Kehre f\xFCr den Klassenwechsel zum Rabenpass zur\xFCck.</small>")}if(n===10){if(Re&&!Ee&&!Re.open.H16&&!Re.done.H16){t("<h3>Der versunkene Chor</h3><p>Im sechsten Kapitel \xF6ffnet Lysa die Kammer f\xFCr f\xFCnf Abenteurer. Nimm bei ihr den Auftrag zum Chor an.</p>"),i("Zum Tagebuch",()=>Je(3));return}[8,9,10,11].some(s=>xn(s)==="available")&&!Ee&&t("<small>Elric vergibt Auftr\xE4ge f\xFCr das Verlies. Nimm sie vor dem Betreten an.</small>"),t("<h3>Der versunkene Chor</h3>F\xFCnf Abenteurer \xB7 Vier K\xE4mpfe<p>Bezwinge die Wachen und F\xFCrst Malrec. Verlasse die roten Kreise, bevor sie explodieren.</p>"),Ee?(t("Gruppencode <b>"+Ee+"</b><p>"+Jf[dr]+"</p>"),i("Zur\xFCck zum Rabenpass",()=>qi({join:""}))):(t('Gib deinen Freunden auf diesem Server den gleichen Code. Der vorgeschlagene Code startet eine neue Gruppe.<p><input aria-label="Gruppencode" id="code" maxlength="10" value="'+Math.random().toString(36).slice(2,8).toUpperCase()+'"></p>'),i("Mit Gef\xE4hrten betreten",()=>qi({join:ce("code").value||" ",companions:!0})),i("Nur mit Spielern betreten",()=>qi({join:ce("code").value||" "})),t("<small>Der erste Spieler w\xE4hlt den Modus. Gef\xE4hrten machen Platz f\xFCr Freunde. Wenn der letzte Spieler geht, schlie\xDFt sich das Verlies.</small>"))}if([3,6,13,14,17,18,19].includes(n))return Kv(n,e,t,i);if(n===15)return Zv(t,i);if(n===0)return jv(e,t,i,r);if(n===2)return $v(e,t,i,r);if(n===4&&!Ee)return uy(e,t,i);if(n===4&&(t('<canvas id="big" width="300" height="300" style="width:100%"></canvas><small>\u25B2 Du &nbsp; \u{1F7E1} W\xE4chter Elric &nbsp; \u{1F534} Gegner<br>'+(Ee?"Im Norden liegt der Altar.":"Gold markiert H\xE4ndler. T\xFCrkise Quadrate zeigen das verfolgte Ziel, helle Quadrate weitere Ziele.")+"</small>"),rp(ce("big").getContext("2d"),!0)),n===5&&(i("Weiterspielen",Tn),i("Reisemodus [F8] \xB7 "+(document.body.classList.contains("wander")?"An":"Aus"),()=>{document.body.classList.toggle("wander"),localStorage.wander=document.body.classList.contains("wander")?"1":"0",r()}),i("Grafik \xB7 "+{Auto:"Automatisch",High:"Hoch",Performance:"Leistung",Balanced:"Ausgewogen"}[lo()]+" \xB7 "+sg+" Bilder/s",()=>{lo(!0),r()}),i("Landschaft \xB7 "+(Bt?"Kl\xF6tze":"Bergland")+" \xB7 Wechseln und neu laden",()=>{localStorage.landscape=Bt?"highlands":"blocks",location.reload()}),i("Ton \xB7 "+(ho?"An":"Aus"),()=>{ho=!ho,localStorage.sound=ho?"on":"off",r()}),i("Aktionsleiste zur\xFCcksetzen",()=>{B.hotbar=Eu.map((s,a)=>a),np(),r()}),i("Tastenbelegung",()=>Je(7)),i("Charakter",()=>Je(0)),i("Tagebuch",()=>Je(3)),i("Klassen [H]",()=>Je(9)),i("Verlies [J]",()=>Je(10)),i(Ee?"Verlies verlassen":"Heimkehr",()=>{Tn(),Ee?qi({join:""}):Ms(9)}),i("Spielst\xE4nde",()=>Je(8)),t("<small>Dein Fortschritt wird auf diesem Ger\xE4t gespeichert. Die Welt l\xE4uft im Men\xFC weiter.</small>")),n===7&&t("H &nbsp; Klassen \u2022 J &nbsp; Verlies<br>W / S &nbsp; Vorw\xE4rts / r\xFCckw\xE4rts<br>A / D &nbsp; Drehen \u2022 Q / E &nbsp; Seitw\xE4rts<br>Rechts ziehen &nbsp; Drehen und umsehen<br>Links ziehen &nbsp; Kamera schwenken<br>Beide Maustasten &nbsp; Vorw\xE4rts<br>Mausrad &nbsp; Abstand<br>Leertaste &nbsp; Springen \u2022 Num &nbsp; Dauerlauf \u2022 Num / &nbsp; Gehen<br>Tab / Umschalt Tab &nbsp; Ziel wechseln<br>Rechtsklick &nbsp; Angreifen oder ansprechen<br>F8 &nbsp; Reisemodus \u2022 Umschalt + M &nbsp; Karte<br>F &nbsp; Interagieren \u2022 T &nbsp; Autoangriff<br>1 \u2013 = &nbsp; Aktionsleiste \xB7 Zum Sortieren ziehen<br>O &nbsp; Gruppe \u2022 /p &nbsp; Gruppenchat<br>F2 \u2013 F6 &nbsp; Heilziel \u2022 G &nbsp; Ziel \xFCbernehmen<br>V &nbsp; Gegnernamen \u2022 Umschalt + Rechtsklick &nbsp; Alles pl\xFCndern<br>Eingabe &nbsp; Chat \u2022 Esc &nbsp; Abbruch / Men\xFC<h3>Fenster</h3>"+vu.map(s=>s[2]+" &nbsp; "+s[1]).join("<br>")),n===8){t("<p>Ein freier Platz beginnt die Geschichte \u201EDie achte Marke\u201C. Bisherige Charaktere behalten ihre Auftr\xE4ge.</p>"),t("Bis zu f\xFCnf Charaktere auf diesem Ger\xE4t. Beim Wechsel verl\xE4sst du deine Gruppe.");for(let s=0;s<5;s++){let a=JSON.parse(localStorage[Zf(s)]||"null"),o=document.createElement("button");o.textContent=(s===Gl?"\u2713 ":"")+(s+1)+" \xB7 "+(a?a.name+" \xB7 "+(a.story?"Die achte Marke":Vi[a.spec||0].name)+" \xB7 Stufe "+a.level:"Charakter erstellen"),o.onclick=()=>{if(s===Gl)return Je(0);localStorage.lastSlot=sessionStorage.slot=s,a||(sessionStorage.create="yes"),location.reload()},e.append(o)}}}ce("player").onclick=()=>Je(0);ce("mini").onclick=()=>Je(4);ce("quests").onclick=()=>Je(3);ce("qhead").onclick=()=>{ce("quests").hidden=!ce("quests").hidden,ce("qhead").firstElementChild.textContent=ce("quests").hidden?"+":"\u2212"};ce("social").onclick=()=>Je(16);ce("classes").onclick=()=>Je(9);ce("dungeon").onclick=()=>Je(10);var Ki=[["Falk","J\xE4ger",-6,-15,2,5460771,"Die W\xF6lfe kommen bis an den Steg. Lies ihre F\xE4hrte, dann zeige ich dir, wie du ein Fell ohne L\xF6cher abziehst."],["Mara","Alchemistin",5,11,5,7690126,"Die Leute zahlen gutes Geld f\xFCr meine Tr\xE4nke. Sie wissen nur nicht, dass die wichtigste Zutat im Schilf w\xE4chst."],["Nero","Kartograf",-5.1,13.8,4,7953206,"Ich suche eine sichere Route f\xFCr die H\xE4ndler. Die Wache will den Weg sperren. Wem vertraust du die Karte an?"]].map(([n,e,t,i,r,s,a],o)=>{let l=Qs(s,r,"000000",{npc:n.toLowerCase()}),h=document.createElement("button");return Zi(l,t,i),l.rotation.y=t<0?-1.5:1.5,h.className="tag trader",h.onclick=()=>Mu(o),ce("labels").append(h),{name:n,title:e,actor:l,el:h,line:a}});function Mu(n){if(Ee||vt(Ki[n].actor)>3.4)return pt("Geh n\xE4her zu "+Ki[n].name);Je(17+n)}function wu(){return!Ee&&Ki.find(n=>vt(n.actor)<3.4)}var ng=["Bram","Falk","Mara","Nero"],dy=["Schmiedekunst","Jagd","Alchemie","Wege der Mark"];function zm(n,e,t,i){let r=ng.indexOf(n),s=14+r;if(r<0)return;r===1&&(e("<h3>Federn vom Osthang</h3><p>\u201EDie Rostl\xE4ufer jagen \xF6stlich des Sees. Drei Schwungfedern und ein Wolfsfell halten dir den Regen vom R\xFCcken.\u201C</p>"),t("Moosumhang n\xE4hen \xB7 "+bn(B,"feder")+"/3 Federn \xB7 "+bn(B,"pelt")+"/1 Fell",()=>{if(!i()||bn(B,"feder")<3||!bn(B,"pelt"))return pt("Noch nicht genug Material");mn(B,"feder",-3),mn(B,"pelt",-1),_o("g41"),o()}));let a=xn(s)==="closed",o=()=>{_n();let c=Ln;Ln=-1,Je(c)};function l(c,d,u,p=0){t(c+" \xB7 "+fr(d)+(p?" + "+p+" Wolfsfelle":""),()=>{if(!i())return pt("Komm n\xE4her.");if(B.coins<d||bn(B,"pelt")<p)return pt("Dir fehlen Silber oder Felle.");p&&mn(B,"pelt",-p),B.coins-=d,u(),vr("coin"),o()})}if(r===3){if(!a)return;if(B.route)e("<p>"+(B.route==="watch"?"Die Wache patrouilliert dank dir wieder. Du tr\xE4gst ihr Schutzzeichen (+15 Leben).":"Deine Abschrift hat die H\xE4ndler erreicht. Der S\xFCdweg ist wieder offen.")+"</p>");else{e("<p>Nur eine Abschrift ist \xFCbrig. Wer erh\xE4lt die Karte? Diese Wahl bleibt bestehen.</p>");for(let[c,d]of[["watch","Der Wache geben \xB7 dauerhaft +15 Leben"],["guild","An die H\xE4ndler verkaufen \xB7 35 Silber"]])t(d,()=>{!i()||B.route||(B.route=c,c==="watch"?At+=15:B.coins+=35,o())})}return}let h=B.lessons[r];if(e("<h3>"+dy[r]+" \xB7 "+(h?"Geselle":a?"Lehrprobe bestanden":"Lehrprobe offen")+"</h3>"),!a){e("<small>Erledige zuerst \u201E"+Vn[s][0]+"\u201C. Danach kostet die Lehre 8 Silber.</small>");return}if(!h){l(["Schmieden lernen \xB7 Waffen herstellen","Jagd lernen \xB7 doppelte Felle und Gerben","Alchemie lernen \xB7 Tr\xE4nke brauen"][r],8,()=>B.lessons[r]=!0);return}if(Re&&!Re.done.H06){e("<small>Weitere Rezepte nach der Waffenprobe.</small>");return}if(r===0){let c="g"+qn(B)+2;e("<small>Rohstahl und Holzkohle sind im Preis enthalten. Deine Waffe erh\xE4ltst du im Rucksack.</small>"),l("Herstellen \xB7 "+Rt[c].name,22,()=>_o(c)),B.honed||l("Schleiftechnik lernen \xB7 dauerhaft +2 Schaden",15,()=>B.honed=!0)}r===1&&(e("<small>Du bekommst beim Pl\xFCndern jedes gew\xF6hnlichen Wolfs zwei Felle. Im Rucksack liegen "+bn(B,"pelt")+".</small>"),l("N\xE4hen \xB7 "+Rt.g42.name,4,()=>_o("g42"),2),bn(B,"pelt")&&t("Ein Wolfsfell f\xFCr 5 Silber abgeben",()=>{i()&&bn(B,"pelt")&&(mn(B,"pelt",-1),B.coins+=5,o())})),r===2&&(e("<small>Mara stellt dir ihren Kessel zur Verf\xFCgung. Du zahlst nur die Zutaten.</small>"),Re&&!bn(B,"kraut")?e("<small>Ein Wasserstern fehlt. Suche am Ufer unterhalb von Falk.</small>"):l(Re?"Drei Heiltr\xE4nke brauen \xB7 1 Wasserstern":"Drei Heiltr\xE4nke brauen",4,()=>{Re&&mn(B,"kraut",-1),mn(B,"potion",3)}),B.elixir||l("Elixier der Kraft \xB7 dauerhaft +20 Leben",19,()=>{B.elixir=!0,At+=20}))}var Yi=["Bram \xB7 Schmied","Lysa \xB7 Schneiderin"].map((n,e)=>{let t=Qs(e?2323822:10307623,e?4:1,"000000",{npc:e?"lysa":"bram"}),i=e?1:-1;Zi(t,i*4.85,3.8),t.rotation.y=i*1.95;let r=Tm(i*5.45,3.55,e),s=document.createElement("button");return s.className="tag trader",s.innerHTML=Pn(e?"SewingNeedle":"Anvil")+n,s.onclick=()=>Tu(e),ce("labels").append(s),{name:n,actor:t,stand:r,labelEl:s,i:e}});function Mo(){return Yi.find(n=>!Ee&&vt(n.actor)<3.35)}function Tu(n){if(Ee||vt(Yi[n].actor)>=3.35)return pt("Geh n\xE4her zu "+Yi[n].name);Je(13+n)}function fr(n){return(n>=100?Math.floor(n/100)+" Gold ":"")+(n%100||!n?n%100+" Silber":"")}function _o(n){let e=Rt[n];mn(B,n),vr("coin"),fn("Erhalten "+e.name+" \xB7 "+Ao[e.rank],ji[e.rank]),_n()}function ra(n){let e=Wt();if(vp(B,n)){if(At=Math.max(1,Math.round(At*Wt()/e)),He.setLook)He.setLook({...oa(B),gear:B.gear.join(""),spec:B.spec});else{let t=He;He=Au(B.spec,B.gear.join("")),He.position.copy(t.position),He.rotation.copy(t.rotation),st.remove(t)}sa(),_n()}}function fy(n,e){let t=Yi[e],i=t?"Kaufen":"Tasche",r="",s="";n.className="market";function a(){let o=n.querySelector(".marketBody");o&&o.remove();let l=document.createElement("div");l.className="marketBody",n.append(l);let h='<div class="money">'+Pn("TwoCoins")+fr(B.coins)+"</div>",c=i==="Kaufen"?Iu(e,B):Object.keys(B.bag).concat(B.potions?["potion"]:[]).map(L=>Rt[L]).filter(L=>L&&(!t||L.value));i==="Kaufen"&&c.sort((L,P)=>+(P.type===qn(B))-+(L.type===qn(B)));let d=ql(B),u=t?c:[...c,...d];u.some(L=>L.id===r)||(r=u[0]?.id);let p=Rt[r];function g(L,P=!1){let E=bn(B,L.id);return'<button class="tile '+(r===L.id?"selected":"")+'" data-key="'+L.id+'" aria-label="'+L.name+'" title="'+L.name+'" style="--tone:'+ji[L.rank]+'">'+Pn(L.icon,ji[L.rank])+(P?"<small>"+Eo[L.type]+"</small>":i!=="Kaufen"&&E>1?"<b>"+E+"</b>":"")+"</button>"}let M=t?'<div class="tradeTabs"><button data-mode="Kaufen">Kaufen</button><button data-mode="Verkaufen">Verkaufen</button></div>':"<h3>Angelegt</h3>",x=t?"":'<div class="gearRow">'+d.map(L=>g(L,!0)).join("")+"</div><h3>Rucksack <small> \xB7 "+c.length+" Stapel</small></h3>",m=c.map(L=>g(L)).join("")+"<i></i>".repeat(Math.max(0,(t?24:18)-c.length));l.innerHTML=h+'<div class="bagLayout"><div>'+M+x+'<div class="bagGrid">'+m+'</div></div><div class="inspect"></div></div><footer></footer>';let _=l.querySelector("footer");_.textContent=s||(t?"Angelegte Ausr\xFCstung beh\xE4ltst du. Verkaufe \xFCbersch\xFCssige Gegenst\xE4nde aus dem Rucksack.":"Besuche Bram und Lysa am Markt, um Ausr\xFCstung zu kaufen oder zu verkaufen.");for(let L of l.querySelectorAll("[data-key]"))L.onclick=()=>{r=L.dataset.key,s="",a()};for(let L of l.querySelectorAll("[data-mode]"))L.classList.toggle("picked",i===L.dataset.mode),L.onclick=()=>{i=L.dataset.mode,r="",s="",a()};t||Pu(n,B,ra,a,pt);let S=l.querySelector(".inspect");if(!p){S.textContent="Dein Rucksack ist leer.";return}S.style.setProperty("--tone",ji[p.rank]);let v=p.type<6,T=v?zn(B,p.type):null,w=p.type>=3||p.type===qn(B),f=!t&&d.includes(p)&&!bn(B,p.id),y=v?p.bonus-T.bonus:0,A=v?"+"+p.bonus+(p.type===5?"% Lauftempo":" "+Qm(p)):p.id==="potion"?"Heilt 70 Lebenspunkte.":p.info||"Verkaufe diese Troph\xE4e f\xFCr Silber.";S.innerHTML=Pn(p.icon,ji[p.rank])+"<strong>"+p.name+"</strong><small>"+Ao[p.rank]+" \xB7 "+(Eo[p.type]||(p.type===8?"Geschichte":p.type===6?"Handelsware":"Verbrauchsgut"))+"</small><p>"+A+"</p>",v&&p.type<3&&w&&Nn(B)&&S.insertAdjacentHTML("beforeend","<small>"+Vf(p)+" SPS \xB7 "+(1.05-.05*p.rank-.045*Xi("tempo")).toFixed(2)+" s pro Schlag</small>"),v&&!w&&S.insertAdjacentHTML("beforeend","<small>Ben\xF6tigt "+["Vorhut","Waldl\xE4ufer","Zirkel"][p.type]+"</small>"),y&&w&&S.insertAdjacentHTML("beforeend",'<small class="'+(y>0?"up":"down")+'">'+(y>0?"+":"")+y+(p.type===5?"%":"")+" vs. "+T.name+"</small>"),!t&&p.value&&S.insertAdjacentHTML("beforeend","<small>Verkaufswert \xB7 "+fr(Kl(B,p))+"</small>");function I(L,P,E=!1){let F=document.createElement("button");F.textContent=L,F.disabled=E,F.onclick=P,S.append(F)}if(t){S.insertAdjacentHTML("beforeend","<small>Im Rucksack \xB7 "+bn(B,p.id)+(d.includes(p)?" \xB7 Angelegt":"")+"</small>");let L=i==="Kaufen",P=L?p.price:Kl(B,p);I(i+" \xB7 "+fr(P),()=>{if(Ee||vt(t.actor)>=3.35)return Tn();yp(B,e,p.id,L)&&(s=(L?"Gekauft ":"Verkauft ")+p.name+" f\xFCr "+fr(P)+".",fn(s),_n(),a())},L&&B.coins<P),L&&B.coins<P&&S.insertAdjacentHTML("beforeend",'<small class="down">Ben\xF6tigt '+fr(P-B.coins)+" zus\xE4tzlich</small>"),L&&v&&w&&bn(B,p.id)&&!d.includes(p)&&I("Aus Rucksack anlegen",()=>{ra(p.id),s="Angelegt "+p.name,a()})}else p.id==="spange"?I(Re.pin?"Spange ablegen":"Spange anstecken",()=>{Re.pin=!Re.pin,He.setLook?.(oa(B)),_n(),a()}):p.id==="potion"?I("Trank trinken",()=>{let L=B.potions;Ms(7),s=B.potions<L?"Du hast einen Heiltrank getrunken.":At>=Wt()?"Du bist bereits gesund.":"Noch nicht bereit.",a()}):v&&w&&(f&&!p.rank&&!p.look?S.insertAdjacentHTML("beforeend","<small>Grundausr\xFCstung</small>"):I(f?"Ablegen":"Anlegen",()=>{ra(f?"g"+p.type+"0":p.id),s=(f?"Abgelegt ":"Angelegt ")+p.name,a()}))}a()}var Ts=Re?Nl(-10,-17,"herb"):null;Ts&&(Ts.visible=!1);function sp(){return Ts?.visible&&vt(Ts)<2.1}function py(){sp()&&(Re.harvest=Date.now()+6e4,Ts.visible=!1,_o("kraut"),pt("Wasserstern gepfl\xFCckt"))}var Ei=document.createElement("button");Ei.id="clue";Ei.className="tag";Ei.innerHTML="\u25C6";Ei.hidden=!0;Ei.onclick=ap;ce("labels").append(Ei);function my(){if(!Re)return;Ts.visible=!Ee&&Re.done.H05&&!((Re.harvest||0)>Date.now());let n=fi.target,e=ce("range");if(!e||!n?.pos)return;let[t,i]=n.pos,r=t-He.position.x,s=i-He.position.z,a=Math.atan2(r,-s)+gi,o=di(r,s);e.textContent=o<2.1?"In Reichweite \xB7 F":["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(a*4/bs)%8+8)%8]+"  "+Math.ceil(o)+" m"}function gy(){let n=fi?.target;if(!n?.pos||Ee||!n.step||n.step.kill||typeof n.at=="string"||Ln>=0){Ei.hidden=!0;return}let[e,t]=n.pos,i=di(e-He.position.x,t-He.position.z);if(Ei.hidden=i<1.6||i>26,Ei.hidden)return;Ei.title=n.label;let r=new X(e,wn(e,t)+1.08+pr(Ie*2)*.07,t).project(un);Ei.hidden=r.z>1||r.z<0||Math.abs(r.x)>.95||Math.abs(r.y)>.9,Ei.style.left=50*(1+r.x)+"%",Ei.style.top=50*(1-r.y)+"%"}function ap(){if(xu())return Gf(xu());if(Ee)return Je(10);if(fi?.talk())return;if(sp())return py();let n=Wf();if(n)return Fl(n.job,n.key);if(wu())return Mu(Ki.indexOf(wu()));if(Mo())return Tu(Mo().i);vt(Un)<4?Je(6):pt("Geh n\xE4her zu W\xE4chter Elric")}aa.onclick=ce("prompt").onclick=ap;document.addEventListener("contextmenu",n=>{let e=n.target.closest("#labels .tag,#prompt");e&&(n.preventDefault(),Ln<0&&e.click())});var ig,rg,Ri=0;Kr.oncontextmenu=n=>n.preventDefault();Kr.onpointerdown=n=>{if(!B.creating){if(Ln>=0){Tn();return}pi=n.buttons,ig=n.clientX,rg=n.clientY,Kr.setPointerCapture(n.pointerId)}};Kr.onpointermove=n=>{pi&&(pi=n.buttons,gi-=n.movementX*.005,go=dn(-.35,Vt(1.19,go+n.movementY*.004)),pi&2&&(Ri=gi))};Kr.onpointerup=n=>{if(pi===1&&(gi=Ri),!pi||(pi=n.buttons,di(n.clientX-ig,n.clientY-rg)>5))return;let e=new ul;if(e.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},un),n.button===2){let a=[...Ci.filter(h=>h.area===Ee),...Ee?[]:[Un,...Ki.map(h=>h.actor),...Yi.map(h=>h.actor)]],o=null,l=1/0;for(let h of a){let c=Ci.includes(h),d=new vi().setFromCenterAndSize(h.position.clone().add(new X(0,c?.35:.93,0)),new X(1,c?.95:1.98,1)),u=e.ray.intersectBox(d,new X);u&&u.distanceTo(un.position)<l&&(o=h,l=u.distanceTo(un.position))}if(o){if(Ci.includes(o)){Gf(o),n.shiftKey&&Ln===15&&ce("panel").lastElementChild.click();return}if(o===Un)return vt(Un)<4?Je(6):pt("Geh n\xE4her zu Elric");let h=Ki.findIndex(c=>c.actor===o);return h>=0?Mu(h):Tu(Yi.findIndex(c=>c.actor===o))}}let t=e.intersectObjects([...Ee?[]:[Un,...Ki.map(a=>a.actor),...Yi.map(a=>a.actor)],...Ci.filter(a=>a.area===Ee),...pn.filter(a=>a.visible)],!0);if(!t.length)return mi(null);let i=t[0].object;for(;i.parent!==st;)i=i.parent;if(Ci.includes(i)){Gf(i),n.shiftKey&&n.button===2&&Ln===15&&ce("panel").lastElementChild.click();return}if(i===Un)return vt(Un)<4?Je(6):pt("Geh n\xE4her zu Elric");let r=Ki.findIndex(a=>a.actor===i);if(r>=0)return Mu(r);let s=Yi.find(a=>a.actor===i);if(s)return Tu(s.i);mi(i),n.button===2&&(xr=Nn(B),Ms(0))};Kr.onwheel=n=>{zl=Vt(14,dn(2.4,zl+n.deltaY*.006))};window.onblur=()=>{ws.clear(),pi=0,$r=!1};window.onkeyup=n=>ws.delete(n.code);window.onkeydown=n=>{let e=n.code;if(document.activeElement.tagName==="INPUT"){(e==="Enter"||e==="Escape")&&(e==="Enter"&&document.activeElement===ce("say")&&ce("say").value.trim()&&(qi({chat:ce("say").value}),ce("say").value="",yu=0),document.activeElement.blur());return}if(n.ctrlKey||n.altKey||n.metaKey||(n.preventDefault(),n.repeat))return;if(e==="Escape"){jr?Ss("Abgebrochen"):Ln>=0?Tn():Mt?mi(null):Je(5);return}if(e==="F8"){document.body.classList.toggle("wander"),localStorage.wander=document.body.classList.contains("wander")?"1":"0";return}if(e==="KeyM"&&n.shiftKey)return Je(4);let t=vu.findIndex(i=>"Key"+i[2]===e);if(t>=0)return Je(t);if(e==="KeyP"||e==="KeyN"||e==="KeyK")return Je(2);if(e==="KeyI")return Je(1);if(e==="KeyO")return Je(16);if(e==="KeyH")return Je(9);if(e==="KeyJ")return Je(10);if(e==="F1")return Je(7);if(!(Ln>=0)){if(ws.add(e),e==="Enter"&&(ws.clear(),$r=!1,ce("say").focus()),e==="Tab"){let i=Su(),r=i.indexOf(Mt);mi(i[(r<0?0:r+(n.shiftKey?-1:1)+i.length)%i.length]),Mt||pt("Kein Gegner in der N\xE4he")}e==="Space"&&!po&&(Yf=6),e==="KeyF"&&ap(),e==="KeyX"&&fi?.drop(),e==="KeyT"&&Nn(B)&&(Mt||mi(Su()[0]),xr=!xr),e==="NumpadDivide"&&(Kf=!Kf),(e==="NumLock"||e==="Backquote")&&($r=!$r),(e==="KeyW"||e==="KeyS")&&($r=!1),e==="KeyV"&&Ym(),e==="KeyG"&&Zm(),/^F[2-6]$/.test(e)&&ip(Number(e[1])-2),Lm.includes(e)&&Ms(B.hotbar[Lm.indexOf(e)])}};var Hl=new Qt(new sl(.78,.85,42),new gn({color:16730145,side:tn}));st.add(Hl);Hl.rotation.x=-bs/2;var Bm=0,km=-1,Om=-1,sg=0,Bf=0,kf=0;function ag(n){Bf++,n-kf>=1e3&&(sg=Math.round(Bf*1e3/(n-kf)),kf=n,Bf=0),Ie=n*.001;let e=Vt(.14,Ie-Bm);Bm=Ie;let t=c=>Number(ws.has("Key"+c)),i=t("D")-t("A"),r=(t("W")||$r||pi===3?1:0)-t("S"),s=t("E")-t("Q");pi&2?s+=i:gi-=i*e*2.6,pi!==1&&(r||s||i||pi||!Mt)&&(Ri=gi),Re&&!Re.cover&&(r||s)&&(Re.cover=!0,_n());let a=(Re?.carry?2.45:Kf?2.3:5.7)*(1+zn(B,5).bonus/100)*(So>Ie?1.95:1)*e/dn(1,di(r,s)),o=dn(-19,Vt(19,He.position.x+a*(vs(Ri)*s-pr(Ri)*r))),l=dn(-44,Vt(17,He.position.z-a*(vs(Ri)*r+pr(Ri)*s)));if(Ee&&(o=dn(-6.7,Vt(6.7,o)),l=Vt(8,dn([-14,-26,-35,-44,-44][dr],l))),!Ee&&!Dl(He.position.x,He.position.z)&&(Dl(o,He.position.z)&&(o=He.position.x),Dl(o,l)&&(l=He.position.z)),Yf-=16*e,po=dn(0,po+Yf*e),Zi(He,o,l),He.position.y+=po,ia.position.copy(He.position),ia.position.y+=1.55,ty(r||s),Jr&&Ie>=Bl&&Ie>=fo[Jr.i]){let c=Jr;Jr=null,Ie<=c.until&&Ms(c.i)}He.rotation.y=Ri,He.animate(Ie,r||s,dn(0,pr(Vt(1,(Ie-qf)*2.6)*bs)),{carry:!!Re?.carry}),!B.creating&&Ie-Om>.075&&(qi({x:o,z:l,jump:po,a:Ri,name:B.name,spec:B.spec,level:B.level,aim:pn.indexOf(Mt),mp:Math.ceil(gr),gear:B.gear.join(""),look:oa(B),hp:Math.ceil(At),max:Wt()}),Om=Ie),cy(),gy();for(let c of[...pn,...Dr.values()]){if(!c.visible||!c.to)continue;let d=c.to.x-c.position.x,u=c.to.z-c.position.z,p=Vt(1,e*10);Zi(c,c.position.x+d*p,c.position.z+u*p),c.tag?(c.rotation.y=c.to.a,c.position.y+=c.to.jump||0,c.animate(Ie,di(d,u)>.1,Ie-(c.attack||-1)<.27?1:0,{carry:!!c.to.look?.carry}),uo(c.tag,c,2.2)):c===Vm[4]&&di(d,u)<=.014?c.animate(Ie,!1):di(d,u)>.014&&(c.rotation.y=Math.atan2(-d,-u),c.animate(Ie,!0,0))}if(pn.forEach((c,d)=>{if(c.title||(c.title=document.createElement("div"),c.title.className="tag foe",ce("labels").append(c.title)),!Ee&&!Ul&&c!==Mt&&c.victim!==Ai){c.title.style.display="none";return}if(!c.visible||vt(c)>28){c.title.style.display="none";return}uo(c.title,c,c.scale.y*(Ee?2.35:1.55)),c.title.textContent=Km(c)+" \xB7 "+Vl(d),c.title.classList.toggle("marked",Mt===c),c.title.style.setProperty("--life",c.hp/c.max*100+"%")}),ce("danger").hidden=!mr.visible,mr.visible){let c=dn(0,mr.userData.deadline-Ie),d=vt(mr)<4;ce("danger").textContent=(d?"Ausweichen!":"Au\xDFer Reichweite")+" \xB7 Ritual "+c.toFixed(1).replace(".",",")+" s",ce("danger").style.color=d?"#ff9479":"#b9efb2",ce("danger").style.background="linear-gradient(90deg,#71251ecd "+100*Vt(1,c/2.6)+"%,#160f13db 0)"}Hl.visible=!!Mt,Mt&&(Hl.position.copy(Mt.position),Hl.position.y+=.21,xr&&vt(Mt)<si().range&&Ms(0,!0),vt(Mt)>38&&mi(null));for(let c of[...Ci])c.visible=c.area===Ee,Date.now()>c.expires&&Wm(c);for(let c of Yi){let d=Hf(c.i?"Lysa":"Bram");c.symbol!==d&&(c.symbol=d,c.labelEl.innerHTML=(d||Pn(c.i?"SewingNeedle":"Anvil"))+c.name),c.stand.visible=c.actor.visible=!Ee,c.actor.animate(Ie,!1,0,{talk:Ln===13+c.i}),Ee||vt(c.actor)>(Re?8:14)?c.labelEl.style.display="none":uo(c.labelEl,c.actor,2.25)}for(let c of Ki)if(c.actor.visible=!Ee,Ee||vt(c.actor)>(Re?5:12))c.el.style.display="none";else{c.actor.animate(Ie,!1,0);let d=Hf(c.name);c.mark!==d&&(c.mark=d,c.el.innerHTML=d+c.name+" \xB7 "+c.title),uo(c.el,c.actor,2.4)}Un.animate(Ie,!1,0),(Ee||vt(Un)>(Re?10:18))&&(aa.style.display="none");let h=fi?.prompt();ce("prompt").textContent=Ln<0&&xu()?"[F]  Beute \xB7 "+xu().source:Ee||Ln>=0?"":h?"[F]  "+h:sp()?"[F]  Wasserstern pfl\xFCcken":Wf()?"[F]  "+Vn[Wf().job][0]:wu()?"[F]  Sprich mit "+wu().name:Mo()?"[F]  Sprich mit "+Mo().name:vt(Un)<4?"[F]  Sprich mit W\xE4chter Elric":"";for(let c=Ol.length-1;c>=0;c--){let d=Ol[c],u=(Ie-d.start)*3;u>=1?(st.remove(d.sprite),d.sprite.material.dispose(),Ol.splice(c,1)):(d.sprite.position.lerpVectors(d.origin,d.dest.position,u),d.sprite.position.y+=1+.5*pr(u*bs))}if(ny(),Ie-km>.2){if(rp(ly),!Ee){let{x:c,z:d}=He.position,u=d>8?"S\xFCdviertel":d<-35?"Rabenfeste":c<-7&&d<-13&&!Bt?"Spiegelsee":d<-26?"Nordbogen":d<-12?"Wolfswald":"Rabenpass";document.querySelector(".orn").textContent=u,Wi&&di(Wi.x-c,Wi.z-d)<1.9&&(Wi=null,pt("Wegpunkt erreicht")),ce("region").textContent=Wi?"Wegpunkt \xB7 "+Math.round(di(Wi.x-c,Wi.z-d))+" m":Re?Ro[Is(Re)]:"Die Aschenmark",my()}km=Ie,ce("clock").textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1})}gr=Vt(100,gr+e*5),!tp()&&!pn.some(c=>c.visible&&vt(c)<6)&&(At=Vt(Wt(),At+e*4)),yo("hp",At,Wt()),yo("mana",gr,100),Sm(Ie),requestAnimationFrame(ag)}requestAnimationFrame(ag);B.creating&&bp(B,Vi,He,Df,()=>{At=Wt(),sa(),_n(),pt("Willkommen am Rabenpass, "+B.name)},Pn);sessionStorage.create&&(sessionStorage.removeItem("create"),Re||Je(9))});xy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
