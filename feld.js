const paths={letter:'M5 7V4h14v3M12 4v16M8 20h8',back:'M15 5l-7 7 7 7',more:'M4 12h.2M12 12h.2M20 12h.2',share:'M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2',undo:'M8 5 2 11l6 6M2 11h11q9 0 8 9',layers:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',focus:'M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 12h.1',point:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3',line:'M6 17 17 6M2 17h5v5H2zm15-15h5v5h-5z',home:'M3 21V9l9-7 9 7v12zM9 21v-8h6v8',ruler:'m2 15 13-13 7 7L9 22zM6 11l3 3m0-6 2 2m1-5 3 3',pen:'M4 16 17 3q2-2 4 2l-13 14-6 2zM14 6l4 4',select:'M4 3l16 9-7 1 5 7-3 2-5-8-4 5z',link:'M10 14l4-4M7 11 4 14a4 4 0 0 0 6 6l4-4m-4-8 4-4a4 4 0 0 1 6 6l-3 3',file:'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h6',folder:'M2 6q0-2 2-2h6l3 3h7q2 0 2 2v10H2zM2 10h20',map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17',check:'M4 12l5 5L20 6',close:'M6 6l12 12M6 18 18 6',split:'M2 4h20v16H2zM11 4v16',arrow:'M3 12h17m-6-6 6 6-6 6',sat:'M6 6l12 12M2 8l6-6 4 4-6 6zm10 10 6-6 4 4-6 6zM3 15q6 0 6 6M3 19q2 0 2 2',right:'M5 3v16h16M5 13h6v6',battery:'M2 7h18v10H2zM23 11v2M5 10h12v4H5z'}
let studioStarted=false;
const pointView={ids:null,nas:true};
function pointVisible(pt){return pt.nas?pointView.nas:pointView.ids?pointView.ids.has(pt.id):!pt.jobHidden}
const book=()=>MD.sketch??={pts:[],edges:[],groups:[],name:'Neuer Auftrag',gps:false};
let studioLabelStart,studioPaint,studioTap,studioInit,studioDismiss,studioReset,studioRender,studioGrid,studioMeasurements,studioSync;
(()=>{
const $f=k=>document.getElementById('fx'+k), el=(p,t,c='',s='')=>{let v=document.createElement(t);v.className=c;v.textContent=s;p.append(v);return v},
 div=(p,c='',s)=>el(p,'div',c,s), icon=(b,k)=>{if(!k)return;let v=document.createElement('span');v.style.display='flex';v.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='more'?3.5:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';b.append(v)},
 btn=(p,k,t,fn,c='')=>{let b=el(p,'button',c);b.type='button';icon(b,k);if(t)el(b,'span','',t);b.onclick=fn;return b},
 ic=(p,k,t,fn)=>{const b=btn(p,k,'',fn,'ico');b.title=t;b.setAttribute('aria-label',t);return b},
 entry=(p,k,t,fn,val='',on=false)=>{let b=btn(p,k,t,fn,'entry'+(on?' on':''));if(val)el(b,'small','',val);return b},
 act=(p,t,fn,c='')=>btn(p,'',t,fn,'wide '+c), cap=(p,t)=>div(p,'cap',t), note=(p,t)=>div(p,'note',t),
 data=(p,k,v)=>{let r=div(p,'fl data');el(r,'small','',k);return el(r,'b','',v)},
 inp=(p,t,val='',numeric=false)=>{let i=el(el(p,'label','',t),'input');i.value=val;if(numeric)i.inputMode='decimal';return i},
 sel=(p,t,items,val)=>{let i=el(t?el(p,'label','',t):p,'select');items.forEach(a=>i.add(Array.isArray(a)?new Option(a[1],a[0]):new Option(a,a)));if(val!=null)i.value=val;return i},
 title=(p,t,fn)=>{p.replaceChildren();let r=div(p,'fl');el(r,'strong','grow',t);ic(r,'close','Schließen',fn);return p},
 near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), pos=id=>book().pts.find(a=>a.id===id), side=id=>book().edges.find(a=>a.id===id),
 m=v=>nf(v,2)+' m', len=e=>near(pos(e.a),pos(e.b))/2, msg=t=>toast(t,'warn',3200),
 mob=()=>innerWidth<=680, wide=()=>innerWidth>=1250, getP=()=>workPoints().filter(p=>fieldPoint(p)), findP=id=>workPoints().find(p=>p.id===id);
let active='Auswahl',stage='Riss',old=false,rightOpen=false,leftOpen=true,split=38,docs=[],files=[],docIndex=0,docPage=1,docScale=1,docRev=0,pdfCache=null;
let chain=[],pointer=null,dashes=[],dash='solid',angle=90,assign=null,target=null,preview=null,groupId=null,changes=false,unloaded=false,gridOn=true;
const menu=t=>{let p=$f('Menu');title(p,t,()=>p.close());if(!p.open)p.showModal();p.scrollTop=0;return p},
 shut=()=>$f('Menu').close(),go=fn=>()=>{shut();fn()},click=id=>go(()=>$(id).click());
function layout(){
 let docsOn=!$f('Docs').hidden;
 let left=wide()&&leftOpen&&!docsOn,right=rightOpen&&!mob();
 $f('Left').hidden=!left;$f('Detail').hidden=!rightOpen;$f('Handle').hidden=!docsOn;
 const st=document.body.style;st.setProperty('--left',left?'246px':'0px');st.setProperty('--right',right?(innerWidth<925?'268px':'308px'):'0px');st.setProperty('--split',docsOn&&!mob()?split+'%':'0px');
 requestAnimationFrame(()=>resize());
}
function detail(t){buildPreview=null;
 preview=null;
 $f('Detail').oninput=null;
 $('toasts').replaceChildren();
 if(!mob()&&innerWidth<1150)$f('Docs').hidden=true;
 rightOpen=true;$f('Detail').style.maxHeight='';layout();let p=title($f('Detail'),t,()=>{studioDismiss();toolbar()});p.scrollTop=0;return p
}
studioDismiss=()=>{buildPreview=null;arrowStart=null;if(active==='Maßkette')active='Auswahl';dimStart=null;dimDraft=null;if($f('Detail')&&rightOpen&&mob()&&book().pts.length&&book().pts.length<=30)refitSoon();preview=null;target=null;assign=null;rightOpen=false;pointer=null;chain=[];dashes=[];if($f('Detail')){layout();toolbar();requestRender()}};
studioReset=()=>{pointView.ids=null;pointView.nas=true;studioDismiss();active='Auswahl';files=[];docs=[];$f('Docs').hidden=true;studioStarted=true;groupId=null;changes=false;layout()};
function commit(){studioStarted=true;changes=true;pushHist();studioSync();requestRender()}
function done(){studioDismiss();commit()}
function autoFit(){
 let ps=book().pts.map(a=>preview?.moves?.get(a.id)||layoutPoint(a));
 if(ps.length>1&&fieldBounds(ps).w>2000&&book().pts.some(n=>n.ref)&&book().pts.some(n=>!n.ref)){
 const still=book().pts.filter(n=>!n.ref);if(still.length)ps=still.map(p=>layoutPoint(p))
 }
 for(const t of book().texts||[])ps.push(add(t,t.labelOffset||{x:0,y:0}));
 if(!ps.length)return MD.points.some(fieldPoint)?fieldFitPoints():fieldGoNas();
 const avail=CH-(mob()&&rightOpen?Math.min($f('Detail').offsetHeight,CH*.55):0);
 const base=$('stage').getBoundingClientRect().top;
 const top=Math.max(0,...[$f('Legend'),...$f('Legend').children].map(el=>el.getBoundingClientRect().bottom-base))+38;
 const low=Math.min(avail,...['Dock','Hint'].map(id=>$f(id).getBoundingClientRect()).filter(r=>r.height).map(r=>r.top-base))-40;
 const b=fieldBounds(ps),k=Math.max(.001,Math.min((CW-102)/Math.max(b.w,8),Math.max(65,low-top)/Math.max(b.h,8)));
 fieldCenter({x:b.x+b.w/2,y:b.y+b.h/2},Math.min(6,k/PX_PER_MM));S.view.oy+=(top+low-CH)/2
}
function refitSoon(){
 requestAnimationFrame(()=>{resize();if(book().pts.length)autoFit()})
}
function newPt(w,ref,existing=old){
 let n=book().pts.length,p={id:nid(),x:w.x,y:w.y,name:ref?.name||((n<26)?String.fromCharCode(65+n):'S'+(n+1)),old:existing,ref:ref?.id};
 book().pts.push(p);return p
}
function newEdge(a,b,style=dash,existing=old){
 const shared=book().edges.find(e=>e.a===a.id&&e.b===b.id||e.a===b.id&&e.b===a.id);if(shared)return shared;
 let e={id:nid(),a:a.id,b:b.id,dash:style,old:existing};book().edges.push(e);return e
}
function group(pts,edges,name,num='',code='',existing=old){
 let g={id:nid(),ids:pts.map(p=>p.id),walls:edges.map(e=>e.id),name,num,code,old:existing};book().groups.push(g);groupId=g.id;return g
}
function demo(){
 if(book().pts.length||MD.points.length||MAP.loaded||F.order||S.objects.length)return msg('Beispiel nur in einem leeren Auftrag öffnen.');
 studioStarted=true;F.layers.online=false;fieldSetRissView(true);book().name='26-40-23 · Beispiel';const origin=fieldWorld(549000,5802000),w=(x,y)=>({x:origin.x+x*2,y:origin.y+y*2});
 let pts=[[0,0],[3,0],[3,4],[0,4],[-6,-2],[0,-2],[0,6],[-6,6]].map(([x,y],i)=>newPt(w(x,y),null,i>=4));
 const ring=(ps,existing)=>ps.map((a,i)=>newEdge(a,ps[(i+1)%4],'solid',existing));
 group(pts.slice(4),ring(pts.slice(4),true),'Wohnhaus','12','GFK 1000',true);
 group(pts.slice(0,4),ring(pts.slice(0,4),false),'Anbau','','',false);
 [[0,0],[5,0],[5.02,4.01]].forEach(([x,y],i)=>MD.points.push({id:nid(),name:String(101+i),...fieldGrid(w(x,y)),crs:25832,code:'GE',kind:'Gebäudepunkt',source:'Beispiel',example:true}));
 F.layers.points=false;F.layers.codes=false;fieldSyncLayers();mdList();docs=[{name:'Beispiel · Blatt 03',demo:true}];commit();setTimeout(autoFit,60);toast('Tippe auf die obere rote Wand und gib 5,00 m ein.','ok')
}
function top(){
 let t=$f('Top'),previousStatus=$f('LocalStatus')?.textContent;t.replaceChildren();ic(t,'folder','Auftrag',project);
 let name=div(t);name.id='fxBrand';el(name,'strong','',innerWidth<590?'Feldriss':'HWR Feldriss');el(name,'small','',book().name);let state=el(name,'small','',previousStatus||'Lokaler Speicher');state.id='fxLocalStatus';state.onclick=localProjects;div(t,'grow');
 let tabs=div(t);tabs.id='fxTabs';
 for(let a of ['Bestand','Riss','Messung','Prüfung'])btn(tabs,'',a,()=>phase(a),stage===a?'on':'');
 ic(t,'undo','Rückgängig',()=>{undo();studioSync()});
 let b=btn(t,'split',innerWidth>1120?'Feldrisse':'',showDocs,'ico');if(innerWidth>1120)b.className='';b.title='Feldrisse';
 ic(t,'share','Sichern und ausgeben',output).id='fxSave';ic(t,'more','Weitere Funktionen',options)
}
function phase(a){
 if(chain.length&&!confirm('Offenen Entwurf verwerfen?'))return;shut();studioDismiss();if(a!=='Riss')book().loose=false;stage=a;tool('Auswahl');
 if(a==='Bestand'){pointView.ids=null;pointView.nas=true;fieldSetRissView(false);F.layers.nas=true;fieldSyncLayers();if(!MAP.loaded&&!F.layers.online)$('fieldLayers').click()}
 if(a==='Riss')fieldSetRissView(true);
 if(a==='Messung'){F.layers.points=true;fieldSyncLayers();tool('Zuordnen')}
 if(a==='Prüfung')review();
 studioSync()
}
function sidebar(){
 let l=$f('Left');l.replaceChildren();el(l,'strong','',book().name);cap(l,'Unterlagen');
 entry(l,'map','Liegenschaftskarte',()=>phase('Bestand'));entry(l,'folder','Feldrisse',showDocs,String(docs.length));entry(l,'point','Meine Messpunkte',()=>measurementBrowser(),String(ownMeasurements().length));entry(l,'file','Messdaten laden',importMenu);
 cap(l,'Gebäude');for(const g of book().groups)entry(l,'home',g.name,()=>building(g),g.num||g.ids.filter(id=>pos(id)?.ref).length+' / '+g.ids.length,g.id===groupId);
 entry(l,'plus','Gebäude zeichnen',()=>tool('Gebäude'));
 cap(l,'Kartenebenen');entry(l,'layers','Ebenen',click('fieldLayers'));entry(l,'point','Messpunkte',()=>{F.layers.points=!F.layers.points;fieldSyncLayers();studioSync()},F.layers.points?'An':'Aus');
 entry(l,'sat','GNSS',gpsMenu,book().gps?'An':'Aus');entry(l,'right','Berechnen',calculate);
 cap(l,'Projekt');entry(l,'folder','Lokale Aufträge',localProjects);entry(l,'share','Projekt sichern',save);el(l,'small','',changes?'Änderungen noch nicht gesichert':'Lokale Arbeitskopie')
}
function toolbar(){
 let dock=$f('Dock');dock.replaceChildren();
 ['Auswahl','Punkt','Linie','Gebäude','Maß','Zuordnen','Text','Stift'].forEach((t,i)=>btn(dock,['select','point','line','home','ruler','link','letter','pen'][i],t,()=>tool(t),active===t?'on':''));
 let h=$f('Hint');h.replaceChildren();h.hidden=rightOpen||active==='Auswahl';
 if(active==='Text'){
  el(h,'span','','Text setzen');btn(h,'right','Fortführungspfeil',()=>tool('Fortführungspfeil'),'primary')
 }else if(active==='Fortführungspfeil'||active==='Pfeilspitze'){
  el(h,'span','',arrowStart?'Richtung zum Anbau antippen':'Text oder Pfeilanfang antippen');ic(h,'close','Abbrechen',()=>tool('Auswahl'))
 }else if(dimDraft)stationTools(h);
 else if(active==='Maßkette'){
  el(h,'span','',dimStart?'Ab '+pos(dimStart).name+' · Endpunkt wählen':'Startpunkt wählen');
  btn(h,'close','',()=>tool('Auswahl'))
 }else if(active==='Maß'&&!h.hidden){
  el(h,'span','','Wand antippen');btn(h,'ruler','Maßkette',()=>beginDimension(),'primary')
 }else if(active==='Linie'||active==='Gebäude'){
  let a=sel(h,'',[['solid','Linie'],['dash','Gestrichelt'],['dot','Gepunktet']],dash);a.onchange=()=>dash=a.value;
  let b=sel(h,'',[[90,'90°'],[45,'45°'],[0,'Frei']],angle);b.onchange=()=>angle=+b.value;
  if(chain.length){btn(h,'ruler','Länge',lengthEntry);btn(h,'undo','',()=>{chain.pop();dashes.pop();toolbar();requestRender()});btn(h,'',active==='Linie'?'Fertig':'Schließen',()=>finish(active==='Gebäude'),'primary')}
  else el(h,'span','','Startpunkt setzen');
 }else if(active==='Stift'){
  if(navigator.maxTouchPoints>0){
   const finger=$('fieldFingerDrawing').checked;
   const mode=btn(h,'',finger?'Finger + Pencil':'Nur Pencil',()=>{fieldSetFingerDrawing(!finger,true);toolbar()},finger?'on':'');
   mode.setAttribute('aria-pressed',String(finger));mode.title='Zeichnen mit Finger ein- oder ausschalten'
  }
  btn(h,'','Stiftoptionen',click('btnPanel'));btn(h,'','Fertig',()=>tool('Auswahl'))}
 else if(!h.hidden)el(h,'span','',({Text:'Position für den Text antippen',Versetzen:'Neue Lage antippen',Punkt:'Punkt auf der Karte setzen',Maß:'Wand oder Maß antippen',Zuordnen:assign?'Jetzt Messpunkt wählen':'Skizzenecke wählen'})[active]||'');
 let legend=$f('Legend');legend.replaceChildren();['Bestand','Neu'].forEach((t,i)=>btn(legend,'',t,()=>{old=i===0;toolbar()},old===(i===0)?'on':''));
 if(MD.points.length||MAP.loaded){
  const b=btn(legend,'',pointView.ids?'Filter · '+MD.points.filter(pointVisible).length:'Meine · '+ownMeasurements().length,()=>measurementBrowser(),'mineButton');
  b.title='Meine Messpunkte';b.setAttribute('aria-label','Meine Messpunkte')
 }
 if(book().edges.length){
  const on=!!book().loose;
  const toggle=btn(legend,'',on?'Unmaßstäblich':'Freier Riss',()=>switchLayout(!on),'layoutToggle'+(on?' on':''));
  toggle.setAttribute('aria-pressed',String(on));toggle.title=on?'Zurück zu den Messpositionen':'Wände ohne Maßänderung verschieben'
 }
}
function switchLayout(on){
 if(chain.length)return msg('Bitte zuerst die Linie oder das Gebäude abschließen.');
 book().loose=on;
 if(on){stage='Riss';fieldSetRissView(true);F.layers.drawing=true;fieldSyncLayers()}
 tool('Auswahl');commit();refitSoon();
 if(on)toast('Wand in der Mitte ziehen. Die Maße bleiben erhalten.','ok')
}
function layoutPoint(p,print=false){
 if(!p||!book().loose)return p;
 const off=book().layoutOffsets?.['p_'+p.id];
 let q=off?add(p,off):p;
 if(!print)for(const rec of pointers.values()){
  const drag=rec.label;
  if(!rec.suppressed&&drag?.wallIds?.includes(p.id)&&drag.delta)q=add(q,drag.delta)
 }
 return q
}
function wallDrag(w,k){
 if(!book().loose||active!=='Auswahl'||nearest(w,book().pts,10))return;
 let edge,n,best=12/k;
 for(const e of book().edges){
  const a=layoutPoint(pos(e.a)),b=layoutPoint(pos(e.b));
  if(!a||!b||near(a,b)<.001)continue;
  const v=unit(a,b),t=dot(dif(w,a),v);
  if(t<=0||t>=near(a,b))continue;
  const gap=near(w,add(a,v,t));
  if(gap<best){best=gap;edge=e;n=normal(v)}
 }
 if(!edge)return;
 return {wallIds:[edge.a,edge.b],move(q){
  if(!this.delta&&near(q,w)*k<5)return;
  this.delta=add({x:0,y:0},n,dot(dif(q,w),n));requestRender()
 },end(q){
  this.move(q);
  if(!this.delta)return wall(edge);
  const offsets=book().layoutOffsets??={};
  for(const id of this.wallIds){
   const key='p_'+id;offsets[key]=add(offsets[key]||{x:0,y:0},this.delta)
  }
  this.delta=null;commit()
 }}
}
function tool(t){
 if(chain.length&&!confirm('Offenen Entwurf verwerfen?'))return;
 if(book().loose&&['Linie','Gebäude','Punkt','Zuordnen'].includes(t)){
  book().loose=false;refitSoon();msg('Für die Konstruktion und Zuordnung gelten wieder die Messpositionen.')
 }
 studioDismiss();active=t;workControl=false;setTool(t==='Stift'?'pen':'hand');S.sel.clear();
 if(t==='Text'||t==='Fortführungspfeil'){studioStarted=true;F.layers.drawing=true;fieldSyncLayers()}
 if(t==='Zuordnen'){stage='Messung';if(ownMeasurements().length)pointView.nas=false;F.layers.points=true;fieldSyncLayers();linkList()}
 else if(!['Auswahl','Stift'].includes(t))stage=F.rissView?'Riss':'Bestand';
 if(t==='Gebäude'||t==='Linie'||t==='Punkt'){studioStarted=true;F.layers.drawing=true;if(S.view.zoom<.55)fieldCenter(s2w(CW/2,CH/2),1.85)}
 studioSync()
}
studioSync=()=>{if(!$f('Top'))return;top();sidebar();toolbar();layout();requestRender()};
function save(){shut();fieldSave();changes=false;sidebar()}
function output(){const p=menu('Sichern und ausgeben');entry(p,'share','Projekt als JSON sichern',save);entry(p,'file','Druckvorschau · PDF oder PNG',go(()=>{F.print.center=null;fieldPrintOpen()}));entry(p,'point','Messpunkte als CSV',go(mdCsv));note(p,'GNSS-Anschlusspunkte bleiben aus dem Riss ausgeblendet. Alte PDF- und Bilddateien bitte beim nächsten Öffnen erneut auswählen.')}
function project(){const p=menu('Auftrag');let i=inp(p,'Auftragsnummer oder Name',book().name);i.onchange=()=>{book().name=i.value.trim()||'Auftrag';commit()};
 entry(p,'folder','Auftragsordner einlesen',go(()=>$f('Folder').click()));entry(p,'file','Dateien auswählen',go(()=>$f('Files').click()));if(files.length)entry(p,'folder','Auftragsdateien',fileList,String(files.length));
 entry(p,'map','NAS hinzufügen',go(()=>chooseInput('Nas')));entry(p,'point','Messdaten importieren',importMenu);entry(p,'split','Feldrisse vergleichen',go(showDocs));
 cap(p,'Projekt');entry(p,'folder','Lokale Aufträge und Sicherungsstände',localProjects);entry(p,'share','Sichern und ausgeben',output);entry(p,'file','Projekt öffnen',click('btnLoad'));
 entry(p,'plus','Leeres Projekt',go(()=>{localChange(localBlank)}))
}
function options(){let p=menu('Werkzeuge');if(innerWidth<=850)for(let a of ['Bestand','Riss','Messung','Prüfung'])entry(p,'map',a,()=>phase(a),'',stage===a);
 entry(p,'layers','Ebenen und Hintergrund',click('fieldLayers'));entry(p,'home','Zur Skizze',go(autoFit));if(MD.points.length)entry(p,'point','Zu Messpunkten',()=>focusMeasurements(ownMeasurements()));if(MAP.loaded)entry(p,'map','Zu NAS',go(fieldGoNas));if(F.order)entry(p,'map','Zum Auftrag',go(orderGo));entry(p,'map',F.rissView?'Karte einblenden':'Nur Riss anzeigen',go(()=>fieldSetRissView(!F.rissView)));
 entry(p,'home','Gebäudekonstruktion',go(()=>{tool('Auswahl');construction()}));entry(p,'right','Fortführungspfeil',go(()=>tool('Fortführungspfeil')));entry(p,'point','Alle Punkte',go(()=>allPoints()));entry(p,'right','Berechnen',calculate);entry(p,'sat','GNSS und Mittelbildung',gpsMenu);entry(p,'ruler','Messpunktkontrolle',controlOverview);entry(p,'ruler','Wandmaße prüfen',go(review));entry(p,'home','Gebäude',go(buildingList));
 entry(p,'focus','Standort',click('fieldLocate'));entry(p,'share','Sichern und ausgeben',output);entry(p,'undo','Wiederholen',go(()=>{redo();studioSync()}));
 entry(p,'pen','Zeichenoptionen',click('btnPanel'));entry(p,'pen','Mit Finger zeichnen',()=>{fieldSetFingerDrawing(!$('fieldFingerDrawing').checked,true);options()},$('fieldFingerDrawing').checked?'An':'Aus');
 entry(p,'map',fieldUi.dark?'Heller Modus':'Dunkler Modus',go(()=>fieldSetTheme(!fieldUi.dark)));
 if(wide())entry(p,'split','Seitenleiste umschalten',go(()=>{leftOpen=!leftOpen;layout()}));
 entry(p,'more','Weitere HWR-Werkzeuge',extra)
}
function extra(){let p=menu('Weitere Werkzeuge');for(const b of $('toolbar').querySelectorAll('button[data-tool]'))entry(p,'pen',b.title||b.textContent,go(()=>{tool('Auswahl');setTool(b.dataset.tool)}));entry(p,'ruler','Maßkette und Risseinstellungen',click('rissMenuOpen'));entry(p,'file','Plotbox',go(()=>{tool('Auswahl');setTool('plotbox')}))}
const xy=(p)=>({x:p.x,y:p.y}), add=(p,v,t=1)=>({x:p.x+t*v.x,y:p.y+t*v.y}), dif=(a,b)=>({x:a.x-b.x,y:a.y-b.y}), dot=(a,b)=>a.x*b.x+a.y*b.y, unit=(a,b)=>{let l=near(a,b)||1;return{x:(b.x-a.x)/l,y:(b.y-a.y)/l}}, normal=u=>({x:-u.y,y:u.x});
let dimHits=[],dimStart=null,dimDraft=null;
function stations(d,get){
 const a=get(d.a),b=get(d.b);
 if(!a||!b||near(a,b)<.002)return null;
 const v=unit(a,b),n=normal(v),length=near(a,b);
 const candidates=[],selected=d.v14?new Set(d.via):null;
 for(const p of book().pts){
  if(p.id===d.a||p.id===d.b)continue;
  const delta=dif(get(p.id),a),t=dot(delta,v);
  // Two drawing units represent one metre. Legacy chains keep their 1 mm tolerance.
  if(t>.002&&t<length-.002&&Math.abs(dot(delta,n))<=(selected ? .04 : .002))candidates.push({id:p.id,t});
 }
 candidates.sort((x,y)=>x.t-y.t);
 const points=[{id:d.a,t:0}];
 for(const pt of candidates)if((!selected||selected.has(pt.id))&&pt.t-points.at(-1).t>.002)points.push(pt);
 points.push({id:d.b,t:length});
 return {a,b,v,n,length,points,candidates}
}
function visibleChains(print){
 const saved=book().dimensions||[];
 return !print&&dimDraft?[...saved.filter(d=>d!==dimDraft.original),dimDraft.d]:saved
}
function stationSide(d,geo,id,get){
 const wanted=d.flip?-1:1;
 let right=false,left=false;
 for(const e of book().edges){
  const u=get(e.a),v=get(e.b);
  if(!u||!v)continue;
  for(const [at,to] of [[u,v],[v,u]]){
   if(near(at,get(id))>.04)continue;
   const delta=dif(to,at),dist=dot(delta,geo.n);
   if(Math.abs(dist)<Math.max(.002,near(at,to)*.08))continue;
   if(dist>0)right=true;else left=true
  }
 }
 return right===left?wanted:right?-1:1
}
function drawDimensions(c,get,sz,print,black,red,bg){
 if(!print)dimHits=[];
 for(const d of visibleChains(print)){
  const geo=stations(d,get);if(!geo)continue;
  if(book().loose){
   const original=stations(d,pos);if(!original)continue;
   geo.points=original.points.map(pt=>({...pt,value:pt.t,t:dot(dif(get(pt.id),geo.a),geo.v)}))
  }
  const {a,b,v,n,length,points}=geo,color=d.v14?red:pos(d.a).old?black:red;
  const out=d.flip?1:-1,offset=(d.gap||3)*sz*out;
  const from=add(a,n,offset),to=add(b,n,offset);
  let rot=Math.atan2(v.y,v.x)+(out>0?Math.PI:0);
  if(d.v14){
   rot=Math.atan2(n.y,n.x);
   if(rot>Math.PI/2||rot<=-Math.PI/2)rot+=Math.PI;
   if(!print&&dimDraft?.d===d)stroke(c,a,b,'#1675ee',sz*.14,[sz*.4,sz*.3])
  }else{
   stroke(c,from,to,color,sz*.075);
   if(!print)dimHits.push({d,a:from,v,length})
  }
  let prev=-Infinity,lane=0;
  for(const {t,id,value} of points){
   const tick=add(from,v,t),origin=book().loose?get(id):add(a,v,t),str=nf((value??t)/2,2);
   const obj=(d.labels??={})['pt_'+id]??={};
   let dest;
   if(d.v14){
    const side=obj.side||stationSide(d,geo,id,get);
    const gap=(d.gap||2.8)+(str.length-4)*.26;
    dest=add(origin,n,side*sz*gap*(obj.labelScale||1))
   }else{
    stroke(c,add(tick,n,-sz*.32),add(tick,n,sz*.32),color,sz*.085);
    lane=t-prev<sz*2.7?lane+1:0;prev=t;
    dest=add(tick,n,out*sz*(1.15+1.55*lane));
    if(!print)dimHits.push({d,a:dest,v,length:0})
   }
   caption(c,obj,origin,dif(dest,origin),[['chain',str,.91]],sz,color,bg,print,rot,{d,id,last:id===d.b})
  }
 }
}
function beginDimension(q){
 studioDismiss();active='Maßkette';dimStart=q?.id??null;assign=dimStart;toolbar();requestRender()
}
function selectStations(original,a=original.a,b=original.b){
 const d=original?structuredClone(original):{a,b,v14:true,via:[]};
 if(original&&a!==d.a){d.a=a;d.b=b;for(const item of Object.values(d.labels||{}))delete item.side}
 const prior=stations(d,pos);
 if(!prior)return msg('Start und Ende prüfen.');
 if(!d.v14){d.v14=true;d.via=prior.points.slice(1,-1).map(p=>p.id);delete d.gap;delete d.flip}
 studioDismiss();active='Maßkette';dimDraft={d,original};toolbar();requestRender()
}
function finishStations(){
 const {d,original}=dimDraft;
 const dims=book().dimensions??=[];
 if(original)dims[dims.indexOf(original)]=d;else dims.push(d);
 active='Auswahl';dimDraft=null;done()
}
function stationTools(h){
 const {d}=dimDraft,geo=stations(d,pos);
 if(!geo){btn(h,'close','Abbrechen',()=>tool('Auswahl'));return}
 const mid=geo.points.slice(1,-1),all=geo.candidates.filter((p,i,a)=>!i||p.t-a[i-1].t>.002);
 el(h,'span','',pos(d.a).name+' → '+pos(d.b).name+' · '+(all.length?'Zwischenpunkte antippen ('+mid.length+'/'+all.length+')':'Keine Zwischenpunkte'));
 if(all.length)btn(h,'',mid.length===all.length?'Keine':'Alle',()=>{d.via=mid.length===all.length?[]:all.map(p=>p.id);toolbar();requestRender()});
 btn(h,'','Fertig',finishStations,'primary');ic(h,'close','Abbrechen',()=>tool('Auswahl'))
}
function stationMarkers(c,get,u){
 const d=dimDraft.d,geo=stations(d,book().loose?pos:get);if(!geo)return;
 const ids=new Set(geo.points.map(p=>p.id));
 for(const pt of [...geo.candidates,{id:d.a},{id:d.b}]){
  const p=get(pt.id),on=ids.has(pt.id);
  mark(c,p,10*u,'transparent','#fff',4*u);
  mark(c,p,10*u,'transparent',on?'#0068ef':'#e99314',2.4*u);
  if(on)mark(c,p,5*u,'#0068ef','#fff',1.3*u)
 }
}
function dimensionDetail(d){
 if(mob())refitSoon();
 let p=detail('Maßkette '+pos(d.a).name+' → '+pos(d.b).name),geo=stations(d,pos);
 if(geo)for(const pt of geo.points)data(p,pos(pt.id).name,m(pt.t/2));
 else note(p,'Start und Ende liegen zusammen. Punkte prüfen.');
 act(p,'Zwischenpunkte wählen',()=>selectStations(d),'primary');
 note(p,'Blau markierte Punkte erhalten ein Maß. Orange Punkte kannst du antippen, um sie hinzuzufügen.');
 const gap=inp(p,'Abstand zur Linie',d.gap||(d.v14?2.8:3));gap.type='range';gap.min=1.8;gap.max=8;gap.step=.1;gap.oninput=()=>{d.gap=+gap.value;requestRender()};gap.onchange=commit;
 act(p,'Seite wechseln',()=>{flipChain(d);commit()});
 act(p,'Richtung umkehren',()=>{[d.a,d.b]=[d.b,d.a];if(!d.v14)d.flip=!d.flip;else for(const item of Object.values(d.labels||{}))delete item.side;commit();dimensionDetail(d)});
 act(p,'Maßkette entfernen',()=>{book().dimensions=book().dimensions.filter(x=>x!==d);done()},'danger');
}
function dimensionTap(w){
 if(dimDraft){
  const d=dimDraft.d,geo=stations(d,pos);if(!geo)return;
  const q=nearest(w,geo.candidates.map(pt=>pos(pt.id)),21);
  if(!q)return msg('Orange oder blaue Zwischenpunkte antippen. Start und Ende bleiben gesetzt.');
  const at=geo.candidates.find(pt=>pt.id===q.id);
  const remove=d.via.includes(q.id);
  d.via=d.via.filter(id=>!geo.candidates.some(pt=>pt.id===id&&Math.abs(pt.t-at.t)<=.002));
  if(!remove)d.via.push(q.id);
  toolbar();requestRender();return
 }
 let q=nearest(w,book().pts);
 if(!q)return msg('Bitte eine Skizzenecke antippen.');
 if(dimStart==null)return beginDimension(q);
 if(!pos(dimStart)||near(q,pos(dimStart))<.002)return msg('Anderen Endpunkt auswählen.');
 const existing=book().dimensions?.find(x=>[x.a,x.b].includes(dimStart)&&[x.a,x.b].includes(q.id));
 selectStations(existing,dimStart,q.id)
}


// Labels are laid out separately for the display and the printed sheet.
let captions=[],pendingLabels=[];
function caption(c,owner,origin,fallback,lines,size,color,bg,print,base=0,chainInfo=null){
 let offset=owner.labelOffset||fallback,manual=!!owner.labelOffset;
 if(!print)for(const rec of pointers.values()){
  if(!rec.suppressed&&rec.label?.owner===owner&&rec.label.offset){offset=rec.label.offset;manual=true}
 }
 if(!lines.length)return;
 const key=lines[0][0],rot=base+(owner.labelAngle||0)*Math.PI/180;
 const v={x:Math.cos(rot),y:Math.sin(rot)},n=normal(v);
 const step=size*(owner.labelScale||1);
 c.save();c.font='500 20px -apple-system,Inter,Arial,sans-serif';
 const rows=lines.map(([key,value,factor],i)=>{
  const font=step*factor;
  return {key,value,font,half:c.measureText(value).width*font/40,dy:(i-(lines.length-1)/2)*step*1.35}
 });
 c.restore();
 const w=Math.max(...rows.map(r=>r.half))+size*.13,h=step*.675*rows.length;
 const rx=Math.abs(v.x)*w+Math.abs(v.y)*h,ry=Math.abs(v.y)*w+Math.abs(v.x)*h;
 const fixed=manual||key==='text';
 pendingLabels.push({priority:fixed?0:chainInfo?1:key==='wall'?2:owner.ids?3:key==='use'?4:5,draw(place){
  let center=add(origin,offset);
  const variants=[center];
  if(!fixed){
   if(chainInfo?.d.v14){
    const dir=dot(offset,v)<0?-1:1;
    for(const delta of [1.4,2.8,4.2,5.6])variants.push(add(center,v,dir*delta*step))
   }else if(!owner.ids&&key==='name'){
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1],[-1,0],[1,0],[0,-1],[0,1]])
     variants.push(add(origin,{x:x*(rx+size*.62),y:y*(ry+size*.62)}))
   }else{
    for(const t of [1,-1,2,-2])variants.push(add(center,v,t*step*1.3));
    for(const t of [1,-1,2,-2])variants.push(add(center,n,t*step*1.45))
   }
  }
  center=place(variants,rx,ry,key==='name'&&!owner.ids?owner:null);
  if(!print&&key==='wall')labelHits.push({g:center,e:owner});
  for(const row of rows){
   const at=add(center,n,row.dy);
   if(owner.arrows)continuation(c,owner,row.key,at,size,print,print?'#cf2128':fieldTheme('#d62c30','#ff6969'),{v,n,half:row.half,h:row.font*.55});
   textAt(c,at,row.value,row.font,color,bg,rot);
   if(chainInfo?.last)for(const y of [.57,.76]){
    const mid=add(at,n,step*y);
    stroke(c,add(mid,v,-row.half),add(mid,v,row.half),color,step*.065)
   }
   if(!print)captions.push({owner,key:row.key,at,offset:dif(center,origin),half:row.half,h:row.font*.55,v,n,chainInfo})
  }
 }})
}
function paintLabels(d,get,sz){
 const bins=new Map(),cell=sz*5;
 const walls=new Map();
 for(const edge of d.edges){
  for(const [a,b] of [[edge.a,edge.b],[edge.b,edge.a]]){
   if(!get(a)||!get(b))continue;
   if(!walls.has(a))walls.set(a,[]);
   walls.get(a).push(dif(get(b),get(a)))
  }
 }
 function place(options,w,h,corner){
  let best=Infinity,chosen;
  for(const p of options){
   const box={x:p.x,y:p.y,w,h},keys=[],seen=new Set();let cost=0;
   const ix=Math.floor(p.x/cell),iy=Math.floor(p.y/cell);
   const dx=Math.min(40,Math.ceil(w/cell)),dy=Math.min(40,Math.ceil(h/cell));
   for(let i=-dx;i<=dx;i++)for(let j=-dy;j<=dy;j++){
    const key=(ix+i)+','+(iy+j);keys.push(key);
    for(const q of bins.get(key)||[]){
     if(seen.has(q))continue;seen.add(q);
     cost+=Math.max(0,Math.min(w+q.w-Math.abs(q.x-p.x),2*w,2*q.w))*Math.max(0,Math.min(h+q.h-Math.abs(q.y-p.y),2*h,2*q.h))
    }
   }
   if(corner)for(const dir of walls.get(corner.id)||[]){
    const q=dif(p,corner),t=Math.max(0,Math.min(1,dot(q,dir)/(dot(dir,dir)||1)));
    if(Math.abs(q.x-dir.x*t)<w&&Math.abs(q.y-dir.y*t)<h)cost+=sz*sz
   }
   if(cost<best){best=cost;chosen={p,box,keys}}
   if(!cost)break
  }
  for(const key of chosen.keys){if(!bins.has(key))bins.set(key,[]);bins.get(key).push(chosen.box)}
  return chosen.p
 }
 for(const p of d.pts)place([get(p.id)],sz*.5,sz*.5);
 for(const l of pendingLabels.sort((a,b)=>a.priority-b.priority))l.draw(place);
 pendingLabels=[]
}
function labelControls(panel,obj,title='Schrift',save=commit){
 const line=div(panel,'fl');
 const size=sel(line,title+' (%)',[60,75,85,100,115,125,150,175,200].map(x=>[String(x),x+' %']),Math.round((obj.labelScale||1)*100));
 const angle=inp(line,'Drehung (°)',obj.labelAngle||0,true);
 for(const field of [size,angle]){field.parentNode.style.flex='1';field.parentNode.style.minWidth='0'}
 const apply=()=>{obj.labelScale=+size.value/100;const a=Number(angle.value.replace(',','.'));if(Number.isFinite(a))obj.labelAngle=a%360;requestRender()};
 size.onchange=()=>{apply();save()};angle.oninput=apply;angle.onchange=()=>{apply();save()};
 const row=div(panel);row.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;width:100%';
 for(const deg of [-90,90,180])act(row,(deg>0?'+':'')+deg+'°',()=>{angle.value=((obj.labelAngle||0)+deg)%360;apply();save()}).style.padding='6px';
}
function reflectLabel(obj,v){
 if(obj.labelOffset){const n=normal(v);obj.labelOffset=add(obj.labelOffset,n,-2*dot(obj.labelOffset,n))}
}
function measurePanel(e,info){
 const panel=detail(info?'Maßkette · '+pos(info.id).name:'Wandmaß '+pos(e.a).name+' – '+pos(e.b).name);
 labelControls(panel,e,'Maßzahl');
 if(info){
  const d=info.d;
  if(d.v14){
   act(panel,'Dieses Maß umklappen',()=>{
    const geo=stations(d,pos);if(!geo)return;
    const side=e.side||stationSide(d,geo,info.id,pos);
    e.side=-side;reflectLabel(e,geo.v);commit()
   });
   act(panel,'Zwischenpunkte wählen',()=>selectStations(d))
  }else act(panel,'Maßkette umklappen',()=>{flipChain(d);commit()});
  act(panel,'Maßkette bearbeiten',()=>dimensionDetail(d))
 }else{
  act(panel,'Maß umklappen',()=>{e.flip=!e.flip;reflectLabel(e,unit(pos(e.a),pos(e.b)));commit()});
  act(panel,'Wandmaß bearbeiten',()=>wall(e),'primary')
 }
 resetCaption(panel,e)
}
function flipChain(d){
 d.flip=!d.flip;
 for(const [key,obj] of Object.entries(d.labels||{})){
  if(d.v14){
   const id=book().pts.find(p=>'pt_'+p.id===key)?.id;
   if(id!=null)obj.side=-(obj.side||stationSide({...d,flip:!d.flip},stations(d,pos),id,pos))
  }
  reflectLabel(obj,unit(pos(d.a),pos(d.b)))
 }
}
studioLabelStart=(w,type)=>{
 if(!['Auswahl','Maß'].includes(active)||!F.layers.drawing||workControl||preview?.moves?.size)return;
 const k=K();
 const overPoint=nearest(w,book().pts,8);
 let hit,best=Infinity;
 for(const item of captions){
  if(active==='Maß'&&!['chain','wall'].includes(item.key))continue;
  const delta=dif(w,item.at),x=Math.abs(dot(delta,item.v)),y=Math.abs(dot(delta,item.n));
  const gap=Math.hypot(Math.max(0,x-item.half),Math.max(0,y-item.h))*k;
  const score=gap+near(w,item.at)*k*.001;
  if(overPoint&&gap>0)continue;
  if(gap<=(type==='touch'?7:3)&&score<best){best=score;hit=item}
 }
 if(!hit)return wallDrag(w,k);
 const {owner,key,offset}=hit;
 return {owner,move(q){
  if(!this.offset&&near(q,w)*k<5)return;
  this.offset=add(offset,dif(q,w));requestRender()
 },end(q){
  this.move(q);
  if(this.offset){owner.labelOffset=this.offset;commit();return}
  if(key==='wall'||key==='chain')measurePanel(owner,hit.chainInfo);
  else if(key==='text')editText(owner);
  else if(key==='use')building(book().groups.find(g=>g.usage===owner),'usage');
  else if(owner.ids)building(owner,key);else pointDetail(owner,true)
 }};
};
function resetCaption(panel,owner){
 act(panel,'Textposition zurücksetzen',()=>{delete owner.labelOffset;delete owner.side;if(owner.a)delete owner.shift;commit()});
}
let labelHits=[],coordMap=new Map();
studioGrid=(c,k)=>{c.save();c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=fieldTheme('#d9dfe5','#373e47');let st=22;for(let x=S.view.ox%st;x<CW;x+=st)for(let y=S.view.oy%st;y<CH;y+=st)c.fillRect(x,y,1.3,1.3);c.restore()};
function stroke(c,a,b,color,width,dots=[]){c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dots);c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.setLineDash([])}
function mark(c,p,r,color,bg,width){c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle=bg;c.lineWidth=width;c.stroke()}
function textAt(c,p,t,size,color,bg,rot=0){
 c.save();c.translate(p.x,p.y);c.rotate(rot);c.textAlign='center';c.textBaseline='middle';c.scale(size/20,size/20);c.font='500 20px -apple-system,Inter,Arial,sans-serif';c.lineJoin='round';c.lineWidth=5.6;c.strokeStyle=bg;c.strokeText(t,0,0);c.fillStyle=color;c.fillText(t,0,0);c.restore()
}
studioMeasurements=(c,k)=>{
 if(!F.layers.points)return;
 let layer=fieldLayer();c.save();
 for(const l of layer.lines)for(let j=1;j<l.points.length;j++)stroke(c,l.points[j-1],l.points[j],'#008685',2/k);
 const linked=new Set(F.layers.drawing?book().pts.map(p=>p.ref):[]);
 for(const [id,p] of layer.points){
  if(linked.has(id)&&!pointView.ids)continue;
  const a=w2s(p.x,p.y);if(a.x<-50||a.y<-50||a.x>CW+50||a.y>CH+50)continue;
  let col=fieldTheme('#0668ed','#68acff'),bg=fieldTheme('#fff','#191c21');
  mark(c,p,(target?.id===id?8:5)/k,col,bg,1.8/k);if(controlHighlight===id)mark(c,p,12/k,'transparent','#f2a500',3/k);
  if(p.name)textAt(c,add(p,{x:0,y:-16/k}),p.name,13/k,col,bg)
 }c.restore()
}
studioRender=(c,k,print=false,settings=F.print)=>{
 let d=book(),u=print?(settings.style||1)/k:1/k,sz=print?2.7*u:14*u,bg=print?'white':fieldTheme('#fff','#191c21'),black=print?'#111':fieldTheme('#181a1f','#f4f4f6'),red=print?'#cf2128':fieldTheme('#d62c30','#ff6969'),blue=fieldTheme('#0668ed','#68acff'),col=x=>x.old?black:red;
 const index=new Map(d.pts.map(q=>[q.id,q]));const get=id=>!print&&preview?.moves?.get(id)||layoutPoint(index.get(id),print);
 pendingLabels=[];if(!print){arrowHits=[];labelHits=[];captions=[]}
 c.save();
 const signs=new Map();
 for(const g of d.groups){
  let ps=g.ids.map(get);if(ps.some(x=>!x))continue;
  const area=ps.reduce((s,p,i)=>{const a=ps[(i+1)%ps.length];return s+p.x*a.y-p.y*a.x},0);
  for(const id of g.walls)signs.set(id,area>0?-1:1);
  let center=ps.reduce((s,p)=>add(s,p,1/ps.length),{x:0,y:0});
  const lines=['num','name','code'].filter(key=>g[key]).map((key,i)=>[key,g[key],i===0?1.12:.9]);
  if(print||k>3)caption(c,g,center,{x:0,y:0},lines,sz,col(g),bg,print);
  if(g.usage?.text&&(print||k>3))caption(c,g.usage,center,add(g.labelOffset||{x:0,y:0},{x:0,y:(lines.length*(g.labelScale||1)+(g.usage.labelScale||1))*sz*.675}),[['use',g.usage.text,1]],sz,col(g),bg,print);
 }
 for(const e of d.edges){
  const a=get(e.a),b=get(e.b);if(!a||!b)continue;
  let length=near(a,b),v=unit(a,b),n=normal(v),color=!print&&preview?.edge===e.id?blue:col(e);
  if(!print&&preview?.moves&&(preview.moves.has(e.a)||preview.moves.has(e.b)))stroke(c,pos(e.a),pos(e.b),'#9097a1',1.4*u,[4*u,4*u]);
  stroke(c,a,b,color,print?.38*u:2.25*u,e.dash==='dash'?[sz*.65,sz*.4]:e.dash==='dot'?[sz*.15,sz*.28]:[]);
  let rot=Math.atan2(v.y,v.x);
  const labelSide=(e.flip?-1:1)*(signs.get(e.id)||-1);
  if(e.foot?labelSide>0:(rot>Math.PI/2+.001||rot< -Math.PI/2-.001))rot+=Math.PI;
  const g=add(add(a,v,length/2+((e.shift||0)*sz)),n,labelSide*sz*1.55);
  const control=!print&&preview?.edge===e.id?preview.value:e.control;
  if(!visibleChains(print).some(x=>x.v14&&((x.a===e.a&&x.b===e.b)||(x.b===e.a&&x.a===e.b))&&e.control==null)&&e.hide!==true&&(print||d.loose||length*k>35)){
   caption(c,e,add(a,v,length/2),dif(g,add(a,v,length/2)),[['wall',nf(control??(d.loose?len(e):length/2),2),1]],sz,color,bg,print,rot)
  }
 }
 drawDimensions(c,get,sz,print,black,red,bg);
 for(const t of d.texts||[])caption(c,t,t,{x:0,y:0},[['text',t.text,1]],sz,col(t),bg,print);
 for(const p of d.pts){
  const a=get(p.id);mark(c,a,print?.86*u:5.7*u,col(p),bg,print?.44*u:2.7*u);
  if(!print&&assign===p.id)mark(c,a,13*u,'transparent',blue,2*u);
  if((print?settings.names:F.layers.names)&& (print||k>2.2))caption(c,p,a,{x:-sz*(.95+String(p.name).length*.22),y:-sz*.84},[['name',[p.name,(print?settings.codes:F.layers.codes)?p.code:''].filter(Boolean).join(' · '),.85]],sz,col(p),bg,print)
 }
 continuation(c,d,undefined,null,sz,print,red);
 paintLabels(d,get,sz);
 if(!print&&arrowStart)mark(c,arrowStart.at,6*u,red,bg,2*u);
 if(!print&&buildPreview)for(let i=1;i<buildPreview.length;i++)stroke(c,buildPreview[i-1],buildPreview[i],blue,3*u,[7*u,4*u]);
 if(!print&&dimDraft)stationMarkers(c,get,u);
 if(!print){
  if(assign&&target)stroke(c,pos(assign),fieldPoint(target),blue,2*u,[4*u,4*u]);
  const ps=chain.map(a=>a.p);if(pointer&&ps.length)ps.push(pointer);
  ps.forEach((p,i)=>{if(i){let a=ps[i-1];stroke(c,a,p,blue,2*u,(dashes[i-1]||dash)==='solid'&&i<chain.length?[]:[6*u,4*u]);textAt(c,{x:(a.x+p.x)/2,y:(a.y+p.y)/2-15*u},m(near(a,p)/2),13*u,blue,bg)}mark(c,p,5*u,blue,bg,2*u)})
 }c.restore()
}
studioPaint=()=>{
 if(!$f('Start'))return;
 const empty=!studioStarted&&!book().texts?.length&&!book().pts.length&&!MD.points.length&&!S.objects.length&&!F.order&&!MAP.loaded;
 $f('Start').hidden=!empty;
 $f('Scale').hidden=empty||!!book().loose;
 let scale=[.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,50000].find(v=>v*2*K()>39)||50000;
 $f('Scale').textContent=String(scale).replace('.',',')+' m';$f('Scale').style.width=scale*2*K()+'px';
 if(F.layers.drawing){let k=K();ctx.save();ctx.setTransform(DPR*k,0,0,DPR*k,DPR*S.view.ox,DPR*S.view.oy);studioRender(ctx,k);ctx.restore()}
}
function nearest(w,ps,limit=17){let hit=null,min=limit/K();for(const p of ps){if(!p)continue;let d=near(w,ps===book().pts?layoutPoint(p):p);if(d<min){min=d;hit=p}}return hit}
function hitWall(w){
 let hit=null,best=20/K();
 for(const {g,e} of labelHits)if(near(g,w)<best){best=near(g,w);hit=e}
 if(hit)return hit;
 for(const e of book().edges){const a=layoutPoint(pos(e.a)),b=layoutPoint(pos(e.b)),v=unit(a,b),q=add(a,v,Math.max(0,Math.min(near(a,b),dot(v,dif(w,a)))));if(near(w,q)<best){best=near(w,q);hit=e}}return hit
}
function snap(w){
 const p=nearest(w,book().pts);if(p)return {p,id:p.id};
 const hit=workNear(w,13).find(([p])=>!p.gps||book().gps);
 if(hit)return {p:fieldPoint(hit[0]),ref:hit[0]};
 if(angle&&chain.length>=2){let a=chain.at(-1).p,b=chain.at(-2).p,dir=Math.atan2(a.y-b.y,a.x-b.x),step=angle*Math.PI/180;
 let t=dir+Math.round((Math.atan2(w.y-a.y,w.x-a.x)-dir)/step)*step,v={x:Math.cos(t),y:Math.sin(t)};
 w=add(a,v,dot(v,dif(w,a)))}
 return {p:alignFirst(w)}
}
function finish(close){
 if(chain.length<(close?3:2))return msg('Weitere Ecke setzen.');
 if(close&&rissRingArea(chain.map(x=>x.p))===null)return msg('Umring überschneidet sich oder hat keine Fläche.');
 let ps=chain.map(a=>a.id?pos(a.id):newPt(a.p,a.ref)),es=[];
 for(let i=0;i<ps.length-(close?0:1);i++)es.push(newEdge(ps[i],ps[(i+1)%ps.length],dashes[i]||dash));
 const g=close&&group(ps,es,old?'Bestand':'Neubau');active='Auswahl';done();if(g)building(g)
}
let arrowStart=null,arrowHits=[];
function arrowTap(w){
 if(!arrowStart){
  const hit=captions.filter(h=>['text','use'].includes(h.key)||h.owner.ids).filter(h=>{
   const d=dif(w,h.at);return Math.abs(dot(d,h.v))<=h.half+10/K()&&Math.abs(dot(d,h.n))<=h.h+10/K()
  }).sort((a,b)=>near(a.at,w)-near(b.at,w))[0];
  arrowStart=hit?{owner:hit.owner,key:hit.key,at:xy(hit.at)}:{at:xy(w)};
  toolbar();requestRender();return
 }
 const a=arrowStart;
 if(near(a.at,w)*K()<10)return msg('Pfeilspitze etwas weiter vom Text setzen.');
 const item={id:nid(),tip:xy(w),key:a.key,symbolScale:1};
 if(a.owner)(a.owner.arrows??=[]).push(item);
 else (book().arrows??=[]).push({...item,from:a.at});
 active='Auswahl';done()
}
function continuation(c,owner,key,from,sz,print,red,frame){
 for(const item of owner.arrows||[]){
  if(item.key!==key)continue;
  const a=from||item.from,targetPoint=item.tip;
  if(!a||!targetPoint||near(a,targetPoint)<.00001)continue;
  const dir=unit(a,targetPoint),n=normal(dir);
  const gap=frame?Math.min(frame.half/(Math.abs(dot(dir,frame.v))||1e-10),frame.h/(Math.abs(dot(dir,frame.n))||1e-10))+sz*.28:0;
  const start=add(a,dir,gap);
  const length=sz*(item.symbolScale||1),b=add(start,dir,length);
  const half=length*.22;
  const p=add(start,n,half),q=add(start,n,-half);
  c.save();c.fillStyle=red;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.lineTo(b.x,b.y);c.closePath();c.fill();c.restore();
  if(!print)arrowHits.push({item,owner,start,b,dir,half})
 }
}
function arrowPick(w){
 for(const h of arrowHits){
  const t=dot(dif(w,h.start),h.dir),len=near(h.start,h.b);
  if(t< -3/K()||t>len+4/K()||near(w,add(h.start,h.dir,t))>h.half*(1-t/len)+6/K())continue;
  const p=detail('Fortführungspfeil'),i=inp(p,'Größe in % der Maßzahl',Math.round((h.item.symbolScale||1)*100));
  i.type='range';i.min=50;i.max=160;i.step=5;const status=note(p,i.value+' %');i.oninput=()=>{status.textContent=i.value+' %';h.item.symbolScale=+i.value/100;requestRender()};i.onchange=commit;
  act(p,'Richtung ändern',()=>{tool('Pfeilspitze');arrowStart={item:h.item,at:h.start};toolbar();requestRender()});
  act(p,'Pfeil entfernen',()=>{h.owner.arrows=h.owner.arrows.filter(a=>a!==h.item);done()},'danger');
  return true
 }
}
function pointSolution(mode,ps,x,y){
 const [a,b,c,d]=ps;
 if(!a||!b||near(a,b)<.002)throw Error('Zwei verschiedene Basispunkte wählen.');
 const u=unit(a,b),n=normal(u);
 let t=0,h=0;
 if(mode==='Orthogonalpunkt'){
  if(x==null||y==null)throw Error('Abszisse und Ordinate in Metern eingeben.');
  t=2*x;h=2*y
 }else if(mode==='Lotfußpunkt'){
  t=dot(dif(c,a),u)
 }else{
  if(near(c,d)<.002)throw Error('Zwei verschiedene Punkte für CD wählen.');
  const m=normal(unit(c,d)),den=dot(u,m);
  if(Math.abs(den)<1e-8)throw Error('Die Geraden sind parallel oder identisch.');
  t=dot(dif(c,a),m)/den
 }
 const pt=add(add(a,u,t),n,h);
 return {pt,t:t/2,h:h/2,lot:c?near(pt,c)/2:null,out:t<-.00001||t>near(a,b)+.00001||!!d&&dot(dif(pt,c),dif(pt,d))>.00001}
}
function computePoint(mode){
 const p=menu(mode),base=book().pts.map(q=>({q,label:q.name+' · Riss',w:q}));
 const rows=base.concat(getP().filter(q=>!q.gps&&pointVisible(q)).map(q=>({q,label:q.name+' · Messung',w:fieldPoint(q)})));
 const count=mode==='Orthogonalpunkt'?2:mode==='Lotfußpunkt'?3:4;
 if(rows.length<count){note(p,'Für diese Berechnung werden '+count+' Punkte benötigt.');return}
 const options=rows.map(({label},i)=>[i,label]);
 const fields=['A · Anfang','B · Ende',count===3?'C · Lot von':'C · zweite Gerade','D · zweite Gerade'].slice(0,count).map((t,i)=>sel(p,t,options,i));
 const x=count===2&&inp(p,'Abszisse ab A (m)','',true),y=count===2&&inp(p,'Ordinate (m)','',true),side=count===2&&sel(p,'In Richtung A → B',['Rechts','Links']);
 let num=1;while(rows.some(r=>r.q.name==='K'+num))num++;
 const name=inp(p,'Punktnummer','K'+num),info=note(p,'');
 const save=act(p,'Punkt anlegen',()=>{
  const r=read();if(!r)return;
  const record={method:mode,ids:r.rows.map(o=>o.q.id),abscissa:r.t,ordinate:r.h};
  shut();tool('Auswahl');
  if(r.sketch){
   const q=newPt(r.pt,null,false);q.name=name.value.trim();q.calculation=record;F.layers.drawing=true;fieldSyncLayers();commit();pointDetail(q)
  }else{
   const q={id:nid(),name:name.value.trim(),...fieldGrid(r.pt),crs:25832,source:mode,kind:'Berechnet',calculation:record};
   pointView.ids=null;MD.points.push(q);F.layers.points=true;fieldSyncLayers();mdList();commit();workDetail(q)
  }
 },'primary');
 function read(){
  save.disabled=true;
  try{
   const chosen=fields.map(f=>rows[f.value]),sketch=chosen.some(o=>base.includes(o));
   const dy=y?mdNum(y.value):0;
   if(dy<0)throw Error('Ordinate positiv eingeben und Seite wählen.');
   const result=pointSolution(mode,chosen.map(o=>o.w),x?mdNum(x.value):0,dy==null?null:side&&side.value==='Links'?-dy:dy);
   const grid=fieldGrid(result.pt);
   if(!Number.isFinite(grid.e+grid.n)||(!sketch&&!fieldPoint({...grid,crs:25832})))throw Error('Außerhalb des Lagebereichs.');
   if(!name.value.trim()||rows.some(o=>String(o.q.name)===name.value.trim()))throw Error('Eine freie Punktnummer eingeben.');
   info.textContent=(sketch?'Skizzenpunkt':'Messpunkt · E '+nf(grid.e,3)+' · N '+nf(grid.n,3))+' · ab A '+nf(result.t,3)+' m'+(count===3?' · Lot '+nf(result.lot,3)+' m':'')+(result.out?' · Auf der Verlängerung':'');
   save.disabled=false;return {...result,rows:chosen,sketch}
  }catch(err){info.textContent=err.message}
 }
 for(const i of [...fields,x,y,side,name].filter(Boolean))i.oninput=read;
 read()
}
function buildShape(mode,a,b,side,offset,width,depth){
 if(!a||!b||near(a,b)<.002)throw Error('Eine längere Basis wählen.');
 const u=unit(a,b),n=normal(u),l=near(a,b)/2;
 const at=(s,t)=>add(add(a,u,s*2),n,side*t*2);
 if(!(Number.isFinite(offset)&&(offset>0||mode==='Anbau'&&offset===0)&&offset<=10000))throw Error('Länge größer als null eingeben.');
 if(mode==='Rechteck')return [a,b,at(l,offset),at(0,offset)];
 if(mode==='Anbau'){if(!(width>=.001&&depth>=.001&&depth<=10000&&offset+width<=l+1e-8))throw Error('Anbaubreite und Abstand prüfen.');return [at(offset,0),at(offset+width,0),at(offset+width,depth),at(offset,depth)]}
 if(mode==='Parallele')return [at(0,offset),at(l,offset)];
 if(mode==='Flucht')return [b,at(l+offset,0)];
 if(mode==='Rechter Winkel')return [b,at(l,offset)];
 if(!(width>0&&depth>0&&depth<=10000&&offset+width<l-.0001))throw Error('Breite und Tiefe prüfen. Vor und nach dem Rücksprung muss ein Wandstück bleiben.');
 return [at(offset,0),at(offset,depth),at(offset+width,depth),at(offset+width,0)]
}
let buildPreview=null;
function splitAttachment(e,ps){
 const a=pos(e.a),b=pos(e.b);
 const mid=ps.slice(0,2).filter(q=>q.id!==a.id&&q.id!==b.id).sort((x,y)=>near(a,x)-near(a,y));
 if(!mid.length)return;
 const path=[a,...mid,b];
 const parts=path.slice(1).map((q,i)=>newEdge(path[i],q,e.dash,e.old).id);
 for(const g of book().groups){
  const i=g.walls.indexOf(e.id);if(i<0)continue;
  const forward=g.ids[i]===e.a;
  g.ids.splice(i+1,0,...(forward?mid:[...mid].reverse()).map(q=>q.id));
  g.walls.splice(i,1,...(forward?parts:[...parts].reverse()))
 }
 book().edges=book().edges.filter(x=>x!==e)
}
function construction(edge){
 if(book().loose)return msg('Für die Konstruktion zuerst zur maßstäblichen Ansicht wechseln.');
 const walls=book().edges.filter(e=>pos(e.a)&&pos(e.b));
 if(!walls.length)return msg('Zuerst eine Linie oder Gebäudewand zeichnen.');
 F.layers.drawing=true;fieldSyncLayers();const p=detail('Konstruieren'),wallPick=sel(p,'Bezugswand',walls.map((e,i)=>[i,pos(e.a).name+' → '+pos(e.b).name+' · '+m(len(e))]),Math.max(0,walls.indexOf(edge)));
 const mode=sel(p,'Konstruktion',['Rechteck','Anbau','Parallele','Rechter Winkel','Flucht','Rücksprung','Vorsprung']);
 const dir=sel(p,'Richtung',['A → B','B → A']),side=sel(p,'Seite in Pfeilrichtung',['Rechts','Links']);
 const dist=inp(p,'Abstand (m)','1,00',true),width=inp(p,'Breite (m)','1,00',true),depth=inp(p,'Tiefe (m)','0,50',true);
 const info=note(p,'');
 const save=act(p,'Übernehmen',()=>{
  const r=read();if(!r)return;
  const {e,a,b,points,g,idx}=r;
   if(['Rechteck','Anbau'].includes(mode.value)){
    const ps=points.map(q=>book().pts.find(p=>near(p,q)<.002)||newPt(q,null,old));
    if(mode.value==='Anbau')splitAttachment(e,ps);
    const edges=ps.map((q,i)=>newEdge(q,ps[(i+1)%ps.length],dash,old));group(ps,edges,mode.value);
   }else if(g){
   const ps=points.map(q=>newPt(q,null,e.old));
   const sequence=[a,...ps,b],parts=sequence.slice(1).map((q,i)=>newEdge(sequence[i],q,e.dash,e.old));
   book().edges=book().edges.filter(x=>x!==e);
   g.ids.splice(idx+1,0,...ps.map(q=>q.id));g.walls.splice(idx,1,...parts.map(x=>x.id))
  }else{
   const ps=points.map(w=>w===b?b:newPt(w,null,old));
   newEdge(ps[0],ps[1],dash,old)
  }
  active='Auswahl';done()
 },'primary');
 act(p,'Abbrechen',()=>studioDismiss());
 function read(){
  buildPreview=null;save.disabled=true;requestRender();
  const e=walls[+wallPick.value],recess=['Rücksprung','Vorsprung'].includes(mode.value),reverse=dir.value==='B → A';
  const a=pos(reverse?e.b:e.a),b=pos(reverse?e.a:e.b);
  dir.options[0].textContent=pos(e.a).name+' → '+pos(e.b).name;
  dir.options[1].textContent=pos(e.b).name+' → '+pos(e.a).name;
  width.parentNode.hidden=depth.parentNode.hidden=!(recess||mode.value==='Anbau');side.parentNode.hidden=mode.value==='Flucht';
  dist.parentNode.firstChild.nodeValue=mode.value==='Rechteck'?'Tiefe (m)':recess||mode.value==='Anbau'?'Beginn ab '+a.name+' (m)':mode.value==='Parallele'?'Abstand (m)':'Länge ab '+b.name+' (m)';
  try{
   let sign=side.value==='Rechts'?1:-1;
   side.parentNode.hidden=recess||mode.value==='Flucht';
   if(recess){
    const owner=book().groups.find(g=>g.walls.includes(e.id));
    if(owner){
     const ring=owner.ids.map(pos),origin=ring[0];
     let sum=0;
     ring.forEach((v,i)=>{const u=dif(v,origin),w=dif(ring[(i+1)%ring.length],origin);sum+=u.x*w.y-u.y*w.x});
     const forward=owner.ids[owner.walls.indexOf(e.id)]===a.id;
     sign=Math.sign(sum)*(forward?1:-1)*(mode.value==='Vorsprung'?-1:1)
    }
   }
   const points=buildShape(mode.value,a,b,sign,mdNum(dist.value),mdNum(width.value),mdNum(depth.value));
   let g,idx;
   if(['Rechteck','Anbau'].includes(mode.value)){
    if(rissRingArea(points)===null||points.some((q,i)=>near(q,points[(i+1)%4])<.002))throw Error('Breite und Tiefe prüfen.');
    if(mode.value==='Anbau'&&points.slice(0,2).some(q=>Math.min(near(q,a),near(q,b))>=.002)&&
      (e.control!=null||e.labelOffset||e.hide||e.shift))throw Error('Die Bezugswand hat ein festgelegtes Maß oder eine angepasste Beschriftung. Vor dem Teilen prüfen.');
    const matches=points.map(q=>book().pts.filter(p=>near(p,q)<.002));
    if(matches.some(m=>m.length>1))throw Error('Mehrdeutige Ecke. Deckungsgleiche Punkte prüfen.');
    if(book().groups.some(g=>g.ids.length===4&&matches.every(m=>m.length&&g.ids.includes(m[0].id))))throw Error('Dieser Umring ist bereits vorhanden.')
   }
   if(recess){
    const groups=book().groups.filter(x=>x.walls.includes(e.id));
    if(groups.length!==1)throw Error('Eine eindeutige Gebäudewand wählen.');
    if(e.control!=null)throw Error('Diese Wand hat ein Kontrollmaß. Vor dem Teilen bitte prüfen.');
    g=groups[0];idx=g.walls.indexOf(e.id);
    if(g.ids[idx]!==a.id)points.reverse();
    const ring=g.ids.map(pos);ring.splice(idx+1,0,...points);
    if(rissRingArea(ring)===null)throw Error('Der neue Umring überschneidet sich.');
   }
   buildPreview=recess?[pos(g.ids[idx]),...points,pos(g.ids[(idx+1)%g.ids.length])]:['Rechteck','Anbau'].includes(mode.value)?[...points,points[0]]:points;
   info.textContent=recess?'Die blaue Linie ersetzt die Wand. Beide Endpunkte bleiben erhalten.':['Rechteck','Anbau'].includes(mode.value)?'Der blaue Umring nutzt die gemeinsame Wand.':'Die blaue Vorschau wird als eigene Linie angelegt.';
   save.disabled=false;return {e,a:g?pos(g.ids[idx]):a,b:g?pos(g.ids[(idx+1)%g.ids.length]):b,points,g,idx}
  }catch(err){info.textContent=err.message}
 }
 for(const i of [wallPick,mode,dir,side,dist,width,depth])i.oninput=read;
 read()
}

function editText(item,fresh=false){
 const panel=detail('Freier Text'),input=inp(panel,'Text oder Gebäudenutzung',item.text);
 input.placeholder='z. B. Garage';
 const state=sel(panel,'Bestand',['Neu','Alt'],item.old?'Alt':'Neu');
 const save=act(panel,'Übernehmen',()=>{
  if(!input.value.trim())return input.focus();
  item.text=input.value.trim();item.old=state.value==='Alt';
  if(fresh)(book().texts??=[]).push(item);
  done()
 },'primary');
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();save.click()}};
 labelControls(panel,item,undefined,fresh?()=>{}:commit);
 if(!fresh)act(panel,'Fortführungspfeil',()=>{tool('Fortführungspfeil');arrowStart={owner:item,key:'text',at:add(item,item.labelOffset||{x:0,y:0})};toolbar();requestRender()});
 if(!fresh)act(panel,'Text löschen',()=>{book().texts=book().texts.filter(t=>t!==item);done()},'danger');
 input.focus();input.select()
}
studioTap=(w,type)=>{
 if(active==='Fortführungspfeil')return arrowTap(w);
 if(active==='Pfeilspitze'&&arrowStart){arrowStart.item.tip=xy(w);active='Auswahl';done();return}
 if(active==='Auswahl'&&F.layers.drawing&&arrowPick(w))return;
 if(active==='Text'){active='Auswahl';toolbar();return editText({id:nid(),...xy(w),text:'',old},true)}
 if(active==='Maßkette')return dimensionTap(w);
 if(F.layers.drawing&&['Maß','Auswahl'].includes(active)&&!nearest(w,book().pts,12)){
  const hit=dimHits.find(h=>near(w,add(h.a,h.v,Math.max(0,Math.min(h.length,dot(dif(w,h.a),h.v)))))<11/K());
  if(hit)return dimensionDetail(hit.d);
 }
 if(active==='Versetzen'&&assign){let q=pos(assign);if(q&&!q.ref){Object.assign(q,xy(w));active='Auswahl';done()}return}
 if(['Linie','Gebäude','Punkt'].includes(active)){
  if(chain.length>=3&&near(w,chain[0].p)*K()<18)return finish(true);
  let a=snap(w);if(active==='Punkt'){if(a.id)return pointDetail(a.p);let p=newPt(a.p,a.ref);commit();return pointDetail(p)}
  if(chain.some(b=>near(b.p,a.p)<.002))return msg('Ecke bereits gewählt.');
  if(chain.length)dashes.push(dash);chain.push(a);pointer=null;toolbar();requestRender();return
 }
 let p=F.layers.drawing&&nearest(w,book().pts),e=F.layers.drawing&&hitWall(w);
 if(active==='Zuordnen'){
  if(!assign){if(p)return choose(p);return msg('Zuerst eine Skizzenecke wählen.')}
  let hits=workNear(w,20).filter(([a])=>!a.gps);if(hits.some(([a])=>!a.nas))hits=hits.filter(([a])=>!a.nas);
  if(hits.length>1)return candidates(hits.map(a=>a[0]));
  if(hits.length)return propose(hits[0][0]);
  if(p)return choose(p);return msg('Messpunkt antippen oder aus Liste wählen.')
 }
 if(p&&active!=='Maß')return pointDetail(p);
 if(e)return wall(e);
 if(rightOpen){studioDismiss();return}
 if(!workTap(w,type)&&active==='Maß')msg('Eine Wand nahe der Mitte antippen.')
}
function wall(e){
 const p=detail('Wand '+pos(e.a).name+' – '+pos(e.b).name),a=pos(e.a),b=pos(e.b),L=len(e),v=unit(a,b);
 if(book().loose){
  data(p,'Gespeichertes Maß',m(e.control??L));
  note(p,'Ziehe die Wand quer zu ihrer Richtung. Beide Ecken und die anschließenden Wände folgen.');
  act(p,'Wand zurücksetzen',()=>{for(const id of [e.a,e.b])delete book().layoutOffsets?.['p_'+id];done()});
  act(p,'Alle Wandpositionen zurücksetzen',()=>{delete book().layoutOffsets;done();refitSoon()});
  act(p,'Zur maßstäblichen Ansicht',()=>switchLayout(false));return
 }
 let locked=a.ref&&b.ref;
 data(p,locked?'Aus Koordinaten · UTM':'Skizze',m(L));
 const value=inp(p,'Vor Ort gemessen (m)',String(e.control??L.toFixed(2)).replace('.',','),true);value.className='big';
 const how=sel(p,'Anpassung',[[0,'Nur Kontrollmaß speichern'],[1,'Rechte Winkel erhalten'],[2,'Nur Endpunkt verschieben']],locked?0:1);
 how.disabled=!!locked;
 const anchor=sel(p,'Festhalten',[[e.a,a.name],[e.b,b.name]],b.ref?e.b:e.a);anchor.disabled=!!(a.ref||b.ref);
 let tip=note(p,''),style=sel(p,'Linientyp',[['solid','Durchgezogen'],['dash','Gestrichelt'],['dot','Gepunktet']],e.dash);
 let saveB=act(p,'Maß übernehmen',()=>{
  update();if(saveB.disabled)return;
  for(const [id,q] of preview.moves)Object.assign(pos(id),xy(q));
  e.control=preview.value;e.dash=style.value;done();refitSoon()
 },'primary');
 function update(){
  let n=mdNum(value.value),moves=new Map(),error='',fixed=anchor.value===e.a?a:b,moving=fixed===a?b:a;
  if(!(n>0)||n>100000||L<.0001)error='Gültige Länge eingeben.';
  if(!error&&how.value!=='0'&&Math.abs(n-L)>.00001){
   let q=[moving],delta=2*(n-L)*(moving===b?1:-1);
   for(const pt of q){
    if(pt.ref||pt===fixed){error='Eine verbundene Ecke ist fest. Nur Kontrollmaß speichern oder Zuordnung lösen.';break}
    moves.set(pt.id,add(pt,v,delta));
    if(how.value==='1')for(const s of book().edges){
     if(s===e||![s.a,s.b].includes(pt.id))continue;
     let other=pos(s.a===pt.id?s.b:s.a);
     if(!q.includes(other)&&Math.abs(dot(unit(pt,other),v))<.0001)q.push(other)
    }
   }
   if(!error)error=HWR20.constraints(book().pts,book().edges,moves,e,.001,how.value==='1');
    for(const g of book().groups)if(g.ids.some(id=>moves.has(id))&&rissRingArea(g.ids.map(id=>moves.get(id)||pos(id)))===null)error='Der Umring würde sich überschneiden.';
  }
  saveB.disabled=!!error;tip.classList.toggle('warn',!!error);
  tip.textContent=error||(moves.size?[...moves.keys()].map(id=>pos(id).name).join(', ')+' verschieben sich um '+m(Math.abs(n-L))+'.':'Kontrolle − Strecke: '+nf((n-L)*100,1)+' cm · Lage bleibt erhalten.');
  preview=error?null:{moves,edge:e.id,value:n};if(!error&&n<1000&&book().pts.length<=30)refitSoon();requestRender()
 }
 act(p,'Konstruieren an dieser Wand',()=>construction(e));
 const foot=act(p,'',()=>{e.foot=!e.foot;syncFoot();commit()});
 function syncFoot(){foot.textContent=e.foot?'✓ Textfuß zur Linie':'Textfuß zur Linie';foot.classList.toggle('on',!!e.foot);foot.setAttribute('aria-pressed',String(!!e.foot))}
 syncFoot();
 let extra=el(p,'details'),summary=el(extra,'summary','','Anpassung und Linientyp');
 extra.append(how.parentNode,anchor.parentNode,style.parentNode);
 if(!mob())extra.open=true;
 value.onfocus=()=>value.select();value.oninput=how.onchange=anchor.onchange=update;update();
 act(p,'Maß auf andere Seite',()=>{e.flip=!e.flip;reflectLabel(e,v);commit()});
 let shift=inp(p,'Text entlang der Wand verschieben',e.shift||0);shift.type='range';shift.min=-5;shift.max=5;shift.step=.1;shift.oninput=()=>{delete e.labelOffset;e.shift=+shift.value;requestRender()};shift.onchange=commit;
 act(p,e.old?'Als Neubestand':'Als Altbestand',()=>{e.old=!e.old;done()});
 if(e.control!=null)act(p,'Kontrollmaß entfernen',()=>{delete e.control;done()});
 act(p,'Wand entfernen',()=>{const count=book().groups.filter(g=>g.walls.includes(e.id)).length;if(confirm('Wand entfernen? Betroffene Gebäudeumringe werden aufgelöst ('+count+'). Übrige Linien bleiben erhalten.')){book().groups=book().groups.filter(g=>!g.walls.includes(e.id));book().edges=book().edges.filter(o=>o!==e);done()}},'danger');while(extra.nextSibling)extra.append(extra.nextSibling);
}
function buildingList(){
 let p=menu('Gebäude');for(const g of book().groups)entry(p,'home',g.name,go(()=>building(g)),g.num);entry(p,'plus','Gebäude zeichnen',go(()=>tool('Gebäude')))
}
function building(g,key){
 groupId=g.id;sidebar();let p=detail('Gebäude'),name=inp(p,'Bezeichnung',g.name),usage=inp(p,'Gebäudenutzung',g.usage?.text||''),num=inp(p,'Hausnummer',g.num),code=inp(p,'GFK oder BWF',g.code),state=sel(p,'Bestand',['Neu','Alt'],g.old?'Alt':'Neu');
 usage.placeholder='z. B. Wohnhaus oder Garage';
 let roof=act(p,'Überdachung · gestrichelt',()=>{name.value='Überdachung';code.value='BWF 1610';roof.dataset.dash='dash';roof.textContent='Gestrichelt beim Übernehmen'});
 act(p,'Übernehmen',()=>{g.name=name.value.trim()||'Gebäude';if(usage.value.trim())(g.usage??={}).text=usage.value.trim();else delete g.usage;g.num=num.value;g.code=code.value;g.old=state.value==='Alt';for(const id of g.walls){let e=side(id);if(book().groups.some(x=>x!==g&&x.walls.includes(id)))continue;e.old=g.old;if(roof.dataset.dash)e.dash='dash'}for(const id of g.ids)if(!book().groups.some(a=>a!==g&&a.ids.includes(id)))pos(id).old=g.old;done()},'primary');
 labelControls(p,g,'Gebäudetext');resetCaption(p,g);
 if(g.usage)labelControls(p,g.usage,'Nutzung');
 if(g.usage)act(p,'Nutzung zurück unter die Bezeichnung',()=>{delete g.usage.labelOffset;commit()});
 if(key){const input={name,num,code,usage}[key];input.focus();input.select()}
 cap(p,'Seiten');for(let id of g.walls){let e=side(id);entry(p,'ruler',pos(e.a).name+' – '+pos(e.b).name,()=>wall(e),m(e.control??len(e)))}
 act(p,'Zum Gebäude',()=>{let b=fieldBounds(g.ids.map(pos));fieldFit({...b,x:b.x-6,y:b.y-6,w:b.w+12,h:b.h+12},6)})
}
function pointDetail(q,editLabel=false){
 let p=detail('Ecke '+q.name),t=inp(p,'Punktnummer',q.name),c=inp(p,'Punktcode',q.code||'');
 act(p,'Maßkette ab '+q.name,()=>beginDimension(q));
 for(const d of book().dimensions||[])if([d.a,d.b].includes(q.id))entry(p,'ruler',pos(d.a).name+' → '+pos(d.b).name,()=>dimensionDetail(d));
 let src=findP(q.ref);
 data(p,'Position',src?.name||'Skizze');if(src){data(p,'Herkunft',src.source);data(p,'DH / VW',[src.dh,src.vw].map(s=>s||'–').join(' / '))}
 act(p,'Übernehmen',()=>{q.name=t.value.trim()||q.name;q.code=c.value;done()},'primary');
 labelControls(p,q,'Punktnummer');resetCaption(p,q);
 if(editLabel){t.focus();t.select()}
 act(p,'Messpunkt zuordnen',()=>{tool('Zuordnen');choose(q)});
 if(!q.ref&&!book().loose)act(p,'Auf Karte versetzen',()=>{studioDismiss();active='Versetzen';assign=q.id;toolbar();requestRender()});
 if(q.ref)act(p,'Zuordnung lösen',()=>{delete q.ref;done()});
 act(p,'Punkt löschen',()=>{if(book().dimensions?.some(d=>[d.a,d.b].includes(q.id)||d.via?.includes(q.id)))return msg('Zuerst die Maßkette entfernen.');if(book().edges.some(e=>[e.a,e.b].includes(q.id)))return msg('Zuerst verbundene Wände entfernen.');book().pts=book().pts.filter(a=>a!==q);done()},'danger')
}
// Display filter only. Never remove source records or change the export.
function ownMeasurements(){return MD.points.filter(a=>!a.gps&&!a.calculation&&(!a.jobRole||a.jobRole==="building"))}
function focusMeasurements(items){
 const points=items.map(fieldPoint).filter(Boolean);
 if(!points.length){msg('Keine Lage im Projektbezug. Bitte den Koordinatenbezug im Messdatenimport prüfen.');return}
 shut();pointView.ids=new Set(items.map(a=>a.id));pointView.nas=false;
 F.layers.points=true;F.layers.names=true;fieldSyncLayers();studioSync();
 const bounds=fieldBounds(points);
 const fit=()=>{resize();fieldFit(bounds,3);if(mob()&&rightOpen){
   const h=Math.max(90,CH-$f('Detail').offsetHeight-130);
   fieldCenter({x:bounds.x+bounds.w/2,y:bounds.y+bounds.h/2},Math.min(S.view.zoom,h/Math.max(1,bounds.h)/PX_PER_MM));S.view.oy-=$f('Detail').offsetHeight/2;
 }requestRender()};
 requestAnimationFrame(fit)
}
function clearFocus(){
 pointView.ids=null;pointView.nas=true;
 if(MAP.loaded){fieldSetRissView(false);F.layers.nas=true;MAP.layers.punkte=true}
 fieldSyncLayers();studioSync()
}
function measurementBrowser(pick=false,tab='mine'){
 const p=menu(pick?'Punkt zuordnen':'Messpunkte');
 const groups=[['mine','Meine',ownMeasurements()],['nas','NAS',nasPoints()],['calc','Berechnet',MD.points.filter(a=>a.calculation)]];
 if(!pick)groups.push(['gps','GNSS',MD.points.filter(a=>a.gps)]);
 if(!pick){toggle90000(p);act(p,'Messpunktkontrolle und Mittelwerte',controlOverview)}
 if(MD.points.some(a=>a.jobRole)&&MAP.loaded)entry(p,'map','NAS-Abgleich',()=>reviewJob(MD.points.filter(a=>a.jobRole),true));
 if(MD.points.some(a=>a.jobRole))entry(p,'layers','Importgruppen und Standpunkte',()=>reviewJob(MD.points.filter(a=>a.jobRole),true));
 const tabs=div(p,'sourceTabs');
 for(const [key,name,pts] of groups){
  let b=btn(tabs,'',name,()=>measurementBrowser(pick,key),key===tab?'on':'');
  el(b,'small','',String(pts.length))
 }
 const items=groups.find(g=>g[0]===tab)[2];
 const mine=tab==='mine';
 if(!pick&&(pointView.ids||(!pointView.nas&&MAP.loaded)))entry(p,'layers','Punktfilter aufheben',go(clearFocus));
 if(!items.length){
  note(p,mine?'Noch keine eigenen Messpunkte importiert. Eine NAS-Datei enthält den Katasterbestand. Für deine Aufnahmen öffne die Punktliste aus Data.':'Keine Punkte in dieser Gruppe.');
  if(mine)act(p,'Messdatei öffnen',importMenu,'primary');
  if(files.length)act(p,'Auftragsdateien ansehen',fileList);
  return
 }
 const search=inp(p,'Punktnummer, Code oder Datei');search.type='search';search.placeholder='Suchen …';
 const sources=[...new Set(items.map(a=>a.source).filter(Boolean))];
 const file=sources.length>1?sel(p,'Quelldatei',[['','Alle Dateien'],...sources]):null;
 const codes=[...new Set(items.map(a=>a.code).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'de',{numeric:true}));
 const code=codes.length>1?sel(p,'Punktcode',[['','Alle Codes'],...codes]):null;
 const result=div(p,'sub');result.style.margin='12px 0';
 const list=div(p,'sourceResults');let found=[];
 const omit=code?sel(p,'Codefilter',['Nur gewählten Code','Gewählten Code ausblenden']):null;
 if(omit){omit.parentNode.hidden=true;omit.onchange=()=>filter()}
 let show;
 if(mine&&!pick){show=act(p,'Auf Karte zeigen',()=>focusMeasurements(found),'primary');list.before(show)}
 function filter(){
  const q=search.value.toLowerCase().trim();
  if(omit)omit.parentNode.hidden=!code.value;
  found=items.filter(a=>(!file?.value||a.source===file.value)&&(!code?.value||((String(a.code)===code.value)!==!!omit.selectedIndex))&&[a.name,a.code,a.source,a.kind,a.sig,a.gst,a.vw].join(' ').toLowerCase().includes(q));
  const located=found.filter(a=>fieldPoint(a)).length;
  result.textContent=found.length+' Treffer'+(located===found.length?'':' · '+(found.length-located)+' ohne Kartenbezug');
  if(show){show.textContent=located===1?'1 Punkt auf Karte zeigen':located+' Punkte auf Karte zeigen';show.disabled=!located}
  list.replaceChildren();let start=0;
  function page(){
   for(const a of found.slice(start,start+60)){
    let b=entry(list,'point',String(a.name),go(()=>pick?propose(a):workDetail(a)),[a.code,a.kind,a.source].filter(Boolean).join(' · '));
    if(pick&&!fieldPoint(a))b.disabled=true
   }
   start+=60;if(found.length>start)act(list,'Weitere anzeigen',e=>{e.currentTarget.remove();page()})
  }
  page()
 }
 search.oninput=filter;if(file)file.onchange=filter;if(code)code.onchange=filter;filter();
 if(mine&&!pick)act(p,'Weitere Messdaten laden',importMenu)
}

function allPoints(){
 let p=menu('Punkte');entry(p,'right','Bogenschlag · zwei Radien',arcDialog);entry(p,'point','Meine Messpunkte',()=>measurementBrowser(),String(ownMeasurements().length));entry(p,'layers','Amtliche NAS-Punkte',()=>measurementBrowser(false,'nas'),String(nasPoints().length));cap(p,'Skizze');for(const q of book().pts)entry(p,'point',q.name,go(()=>pointDetail(q)),q.ref?'Zugeordnet':'Offen')
}
function is90000(p){
 return !p.nas&&!p.gps&&!p.sketchOnly&&!['control','station','reference'].includes(p.jobRole)&&/^90\d{3}$/.test(String(p.name).trim())&&!!fieldPoint(p)
}
function set90000(points,on){
 if(on)F.layers.points=true;
 for(const p of points){
  p.jobHidden=!on;
  if(pointView.ids){if(on)pointView.ids.add(p.id);else pointView.ids.delete(p.id)}
 }
}
function toggle90000(parent){
 const points=MD.points.filter(is90000);
 const button=entry(parent,'point','90000er-Punkte',()=>{
  const on=!F.layers.points||!points.every(pointVisible);
  set90000(points,on);fieldSyncLayers();changes=true;pushHist();studioSync();refresh()
 });
 const status=el(button,'small');
 function refresh(){
  const count=F.layers.points?points.filter(pointVisible).length:0;
  const all=points.length>0&&count===points.length;
  button.disabled=!points.length;
  button.classList.toggle('on',all);
  button.setAttribute('aria-pressed',all?'true':count?'mixed':'false');
  button.title='Punktnummern 90000 bis 90999 ein- oder ausblenden';
  status.textContent=!points.length?'Keine geladen':all?'An':count?'Teilweise':'Aus'
 }
 refresh()
}
function linkList(){
 refitSoon();let p=detail('Punkte zuordnen'),g=book().groups.find(g=>g.id===groupId),ps=g?g.ids.map(pos):book().pts,linked=ps.filter(a=>a.ref).length;
 if(book().groups.length){let chooser=sel(p,'Gebäude',[['','Alle Skizzenecken'],...book().groups.map(g=>[g.id,g.name+' '+g.num])],g?.id||'');chooser.onchange=()=>{groupId=chooser.value;linkList()}}
 el(p,'small','',linked+' von '+ps.length+' zugeordnet');let bar=el(p,'progress');bar.max=ps.length||1;bar.value=linked;
 toggle90000(p);
 if(!ps.length)note(p,'Setze zuerst Punkte oder zeichne einen Umring.');
 for(let a of ps)entry(p,'point',a.originalName||a.name,()=>choose(a),findP(a.ref)?.name||'Offen');
 act(p,'Messpunkte laden',importMenu);act(p,'Fehlende Ecke berechnen',calculate);act(p,'Bogenschlag',arcDialog);
}
function choose(q){
 assign=q.id;target=null;let p=detail('Ecke '+q.name);toggle90000(p);
 note(p,'Messpunkt auf der Karte antippen oder aus der Liste wählen.');act(p,'Messpunkte durchsuchen',()=>measurementBrowser(true),'primary');
 let match=ownMeasurements().filter(a=>!a.gps&&fieldPoint(a)&&a.name===q.name);for(const a of match)entry(p,'point',a.name,()=>propose(a),'Gleicher Name');
 act(p,'Zu den Messpunkten',()=>focusMeasurements(ownMeasurements()));act(p,'Zur Skizze',autoFit);act(p,'Andere Ecke',()=>{assign=null;linkList()});
 if(mob()){p.style.maxHeight='38%';refitSoon()}requestRender()
}
function candidates(items){
 let p=menu('Messpunkt wählen'),i=inp(p,'Nummer oder Code'),list=div(p);
 function show(){list.replaceChildren();let filtered=items.filter(a=>[a.name,a.code].join(' ').toLowerCase().includes(i.value.toLowerCase()));el(list,'small','',filtered.length+' Treffer');let start=0;
 function page(){for(let a of filtered.slice(start,start+70))entry(list,'point',a.name,go(()=>propose(a)),[a.code,a.source].filter(Boolean).join(' · '));start+=70;if(start<filtered.length)act(list,'Weitere',e=>{e.currentTarget.remove();page()})}page()}
 i.oninput=show;show()
}
function propose(a){
 const q=pos(assign);if(!q)return;target=a;
 let p=detail('Punkte zuordnen');data(p,'Skizzenecke',q.name);data(p,'Messpunkt',a.name);data(p,'Verschiebung',m(near(q,fieldPoint(a))/2));data(p,'Punktcode',a.code||'–');data(p,'Quelle',a.source);data(p,'DH / VW',(a.dh||'–')+' / '+(a.vw||'–'));data(p,'Einzelwerte',a.observations?.length??(a.calculation?0:1));
 for(const e of book().edges.filter(e=>[e.a,e.b].includes(q.id)&&e.control!=null)){
  let t=pos(e.a===q.id?e.b:e.a),d=near(t,fieldPoint(a))/2-e.control;
  data(p,'Zu '+t.name+' · Δ',nf(d*100,1)+' cm').classList.toggle('warn',Math.abs(d)>.04000001)
 }
 note(p,'Nur '+q.name+' wird verschoben. Alle anderen Ecken und Kontrollmaße bleiben erhalten.');
 act(p,q.name+' mit '+a.name+' verbinden',()=>{
 if(book().pts.some(n=>n!==q&&n.ref===a.id))return msg('Dieser Messpunkt ist bereits zugeordnet.');
 if(!q.originalName)q.originalName=q.name;
 Object.assign(q,fieldPoint(a),{ref:a.id,name:a.name,code:a.code||q.code});assign=null;target=null;commit();linkList()
 },'primary');
 act(p,'Anderen Punkt wählen',()=>choose(q));refitSoon();requestRender()
}
function review(){
 const p=detail('Prüfung');note(p,'Arbeitskontrolle · UTM-Strecken ohne Reduktion. Die 4-cm-Markierung für Wandmaße ist eine zusätzliche Prüfhilfe.');
 for(const g of book().groups){
  cap(p,g.name);const ps=g.ids.map(pos),n=ps.length;let x=0,y=0,max=0,all=true;
  const u=unit(ps[0],ps[1]),v=normal(u);
  for(let i=0;i<n;i++){
   let edge=side(g.walls[i]),a=unit(ps[i],ps[(i+1)%n]),b=unit(ps[(i+1)%n],ps[(i+2)%n]);
   max=Math.max(max,Math.abs(Math.asin(Math.min(1,Math.max(-1,dot(a,b))))*200/Math.PI));
   if(edge.control==null)all=false;
   let dx=dot(a,u),dy=dot(a,v);
   if(Math.abs(dx)>Math.abs(dy))x+=Math.sign(dx)*(edge.control||0);else y+=Math.sign(dy)*(edge.control||0)
  }
  data(p,'Max. Abweichung von 100 gon',nf(max,3)+' gon');
  if(all&&max<5){
   const lim=.06*Math.sqrt(n);
   data(p,'Schluss X / Y',nf(x,3)+' / '+nf(y,3)+' m').classList.toggle('warn',Math.max(Math.abs(x),Math.abs(y))>lim+1e-8);
   data(p,'Richtwert je Achse',m(lim));
   if(n===4)for(let i=0;i<2;i++){let d=Math.abs(side(g.walls[i]).control-side(g.walls[i+2]).control);data(p,'Gegenseiten '+(i+1)+' / '+(i+3),nf(d*100,1)+' cm').classList.toggle('warn',d>.04000001)}
  }else el(p,'small','',all?'Rechtwinklige Geometrie prüfen.':'Umringsmaße noch unvollständig.')
 }
 cap(p,'Wände · Kontrolle − Strecke');
 for(let e of book().edges){let d=e.control-len(e),b=entry(p,'ruler',pos(e.a).name+' – '+pos(e.b).name,()=>wall(e),e.control==null?'Offen':nf(d*100,1)+' cm');if(e.control!=null&&Math.abs(d)>.04000001)b.lastChild.classList.add('warn')}
 if(!book().edges.length)note(p,'Noch keine Skizzenwände.');act(p,'Bestehende HWR-Wandmaße',workReview);act(p,'Berechnen',calculate)
}
function circleFix(a,b,rounds){
 const dx=b.e-a.e,dy=b.n-a.n,d=Math.hypot(dx,dy);
 if(!Number.isFinite(d)||d<1e-8)throw Error('Zwei unterschiedliche Mittelpunkte wählen.');
 if(!rounds.length||rounds.some(r=>r.length!==2||r.some(v=>!Number.isFinite(v)||v<=0)))throw Error('Für jeden Durchgang beide Radien größer als 0 eingeben.');
 const mean=i=>rounds.reduce((sum,r)=>sum+r[i],0)/rounds.length;
 const ra=mean(0),rb=mean(1),sum=ra+rb,diff=Math.abs(ra-rb);
 if(!Number.isFinite(sum)||sum>1e8)throw Error('Radien außerhalb des Kartenbereichs.');
 const eps=Number.EPSILON*Math.max(1,sum,d)*32;
 const result={ra,rb,d,points:[]};
 if(d>sum+eps||d<diff-eps)return result;
 const x=(d+(ra-rb)*sum/d)/2;
 const h=Math.min(sum-d,d-diff)<=eps?0:Math.sqrt((sum-d)*(sum+d)*(d-diff)*(d+diff))/(2*d);
 for(const side of h?[1,-1]:[0])result.points.push({e:a.e+(x*dx-side*h*dy)/d,n:a.n+(x*dy+side*h*dx)/d});
 return result
}
function arcInput(value){
 const t=value.trim().replace(',','.');
 return /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)?Number(t):NaN
}
function arcPreview(parent,A,B,result,chosen,pick){
 const canvas=el(parent,'canvas','arcPlot');canvas.width=700;canvas.height=320;
 canvas.setAttribute('aria-label','Kreisschnitt mit Norden oben. A und B sind die Mittelpunkte.');
 const ctx=canvas.getContext('2d');ctx.scale(2,2);
 const {points,ra,rb}=result,all=[A,B,...points];
 const es=all.map(q=>q.e),ns=all.map(q=>q.n),min=Math.min(...es),max=Math.max(...es),low=Math.min(...ns),high=Math.max(...ns);
 const scale=Math.min(286/(max-min||1e-12),112/(high-low||1e-12));
 const xy=q=>[175+(q.e-(min+max)/2)*scale,80-(q.n-(low+high)/2)*scale];
 const ink=getComputedStyle(parent).color;
 ctx.lineWidth=1.5;ctx.strokeStyle='#8292a8';ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(...xy(A));ctx.lineTo(...xy(B));ctx.stroke();ctx.setLineDash([]);
 for(const [q,r,col] of [[A,ra,'#3989ed'],[B,rb,'#13a38b']]){
  ctx.beginPath();ctx.strokeStyle=col;ctx.arc(...xy(q),scale*r,0,Math.PI*2);ctx.stroke()
 }
 ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 for(const [q,t] of [[A,'A'],[B,'B']]){
  const [x,y]=xy(q);ctx.fillStyle=ink;ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill();ctx.fillText(t,x,y+(y>=80?13:-13))
 }
 points.forEach((q,i)=>{
  const [x,y]=xy(q);ctx.fillStyle=i===chosen?'#0868db':'#53637b';ctx.beginPath();ctx.arc(x,y,i===chosen?12:10,0,Math.PI*2);ctx.fill();ctx.fillStyle='white';ctx.fillText(String(i+1),x,y)
 });
 canvas.onclick=e=>{
  const box=canvas.getBoundingClientRect(),x=(e.clientX-box.left)*350/box.width,y=(e.clientY-box.top)*160/box.height;
  const dist=points.map(q=>{const [u,v]=xy(q);return Math.hypot(u-x,v-y)});
  if(Math.min(...dist)<20)pick(dist.indexOf(Math.min(...dist)))
 }
}
function arcDialog(){
 const p=menu('Bogenschlag'),ps=getP().filter(q=>!q.gps&&Number.isFinite(q.e)&&Number.isFinite(q.n));
 ps.sort((a,b)=>Number(pointVisible(b))-Number(pointVisible(a))||Number(!!a.nas)-Number(!!b.nas));
 if(ps.length<2){note(p,'Zuerst zwei Punkte mit bekannten Koordinaten laden.');return}
 const body=div(p,'arcForm'),base=div(body,'arcPair');
 const options=ps.map((q,i)=>[i,[q.name,q.ref,q.setup,q.source].filter(Boolean).join(' · ')]);
 const a=sel(base,'Mittelpunkt A',options,0),b=sel(base,'Mittelpunkt B',options,1);
 const basis=div(body,'arcCaption'),rows=div(body),rounds=[];
 const plus=btn(body,'plus','Messdurchgang hinzufügen',()=>addRound(true),'wide');
 const summary=div(body,'arcSummary'),out=div(body);
 const name=inp(body,'Neue Punktnummer','');
 const save=act(body,'Punkt übernehmen',storePoint,'primary');
 let chosen=-1,solution;
 function addRound(focus){
  const row=div(rows,'arcRound'),r={row};
  r.a=inp(row,'Radius A (m)','',true);r.b=inp(row,'Radius B (m)','',true);
  r.remove=btn(row,'','×',()=>{rounds.splice(rounds.indexOf(r),1);row.remove();relabel();reset()});
  rounds.push(r);relabel();reset();if(focus)r.a.focus()
 }
 function relabel(){rounds.forEach((r,i)=>{
  for(const k of ['a','b'])r[k].parentElement.firstChild.textContent=(i+1)+'. Radius '+k.toUpperCase()+' (m)';
  r.remove.disabled=rounds.length===1;r.remove.setAttribute('aria-label','Durchgang '+(i+1)+' entfernen')
 })}
 function reset(){chosen=-1;render()}
 function ready(){save.disabled=!solution?.points[chosen]||!name.value.trim()}
 function render(){
  out.replaceChildren();summary.replaceChildren();solution=null;ready();
  const A=fieldGrid(fieldPoint(ps[a.value])),B=fieldGrid(fieldPoint(ps[b.value]));
  basis.textContent='Basis A → B · '+nf(Math.hypot(B.e-A.e,B.n-A.n),3)+' m';
  const values=rounds.map(r=>[arcInput(r.a.value),arcInput(r.b.value)]);
  try{solution=circleFix(A,B,values)}catch(e){summary.textContent=e.message;return}
  const {ra,rb,points}=solution;
  summary.textContent='Mittel A '+nf(ra,3)+' m · B '+nf(rb,3)+' m';
  if(!points.length){note(out,'Die Kreise schneiden sich nicht. Basis und Radien prüfen.');return}
  if(points.length===1)chosen=0;
  function pick(i){chosen=i;render()}
  arcPreview(out,A,B,solution,chosen,pick);
  el(out,'small','arcCaption','Norden oben · Seiten in Richtung A → B');
  points.forEach((q,i)=>{
   const label=points.length===1?'1 · Berührpunkt':i===0?'1 · Links':'2 · Rechts';
   const button=btn(out,'',label,()=>pick(i),'wide arcChoice'+(chosen===i?' on':''));
   button.setAttribute('aria-pressed',String(chosen===i));
   el(button,'small','','E '+nf(q.e,3)+' · N '+nf(q.n,3))
  });
  ready()
 }
 function storePoint(){
  render();if(save.disabled)return;
  const t=name.value.trim(),r=solution;
  if(MD.points.some(q=>String(q.name)===t)&&!confirm('Punktnummer bereits vorhanden. Als eigenen Punkt anlegen?'))return;
  const centers=[ps[a.value],ps[b.value]];
  const pt={id:nid(),name:t,...r.points[chosen],crs:25832,source:'Bogenschlag',kind:'Berechnet',
   calculation:{method:'circleFix',ids:centers.map(q=>q.id),centers:centers.map(q=>({name:q.name,ref:q.ref,...fieldGrid(fieldPoint(q))})),
    rounds:rounds.map(row=>[arcInput(row.a.value),arcInput(row.b.value)]),ra:r.ra,rb:r.rb,d:r.d,intersection:chosen+1,dir:r.points.length===1?'Berührpunkt':chosen===0?'Links':'Rechts'}};
  if(!fieldPoint(pt))return msg('Außerhalb des Lagebereichs.');
  pointView.ids=null;MD.points.push(pt);F.layers.points=true;fieldSyncLayers();mdList();shut();commit();
  const matches=book().pts.filter(q=>!q.ref&&q.name===t);
  if(matches.length===1){tool('Zuordnen');assign=matches[0].id;propose(pt)}else workDetail(pt)
 }
 a.onchange=b.onchange=reset;rows.oninput=reset;name.oninput=ready;addRound(false)
}

function calculate(){const p=menu('Berechnen');entry(p,'right','Bogenschlag · zwei Radien',arcDialog);for(const t of ['Orthogonalpunkt','Geradenschnitt','Lotfußpunkt'])entry(p,'right',t,()=>computePoint(t));entry(p,'home','Vierte Rechteckecke',()=>ortho(true));entry(p,'sat','Messungen mitteln',gpsMenu);entry(p,'ruler','Messpunktkontrolle',controlOverview);note(p,'Konstruktionshilfe in der UTM-Ebene. Keine amtlich geprüfte Auswertung.')}
function ortho(rect){
 let p=menu(rect?'Vierte Ecke':'Orthogonalpunkt'),ps=getP().filter(a=>!a.gps&&pointVisible(a));if(ps.length<(rect?3:2)){note(p,'Zuerst genügend Messpunkte mit Lagebezug importieren.');return}
 let list=ps.map((a,i)=>[i,a.name+' · '+(a.code||a.source||'')]),a=sel(p,'Basisanfang A',list,0),b=sel(p,'Basisende B',list,1),c=rect?sel(p,'Folgeecke C',list,2):null;
 let x=!rect&&inp(p,'Abszisse ab A (m)','',true),y=!rect&&inp(p,'Ordinate (m)','',true),dir=!rect&&sel(p,'Seite in Richtung A → B',['Rechts','Links']);
 let name=inp(p,'Neue Punktnummer','D'),result=div(p,'note');
 const read=()=>{
 let u=fieldPoint(ps[a.value]),v=fieldPoint(ps[b.value]),w=c&&fieldPoint(ps[c.value]),axis=unit(u,v),n=normal(axis),dx=rect?0:mdNum(x.value),dy=rect?dot(dif(w,v),n)/2:mdNum(y.value);
 if(near(u,v)<.001||dx==null||dy==null||(!rect&&dy<0)||rect&&Math.abs(dy)<.0001){result.textContent='Basis und Maße prüfen.';return}
 const q=add(add(u,axis,dx*2),n,2*dy*(dir&&dir.value==='Links'?-1:1)),grid=fieldGrid(q);
 result.textContent=(rect?'Senkrecht zu AB durch A, parallel zu AB durch C. Versatz C zur Senkrechten durch B: '+m(Math.abs(dot(dif(w,v),axis))/2)+' · ':'')+'E '+nf(grid.e,3)+' · N '+nf(grid.n,3);
 return {grid,dx,dy}
 };
 p.oninput=read;read();act(p,'Berechneten Punkt anlegen',()=>{
 let r=read(),t=name.value.trim();if(!r||!t)return msg('Eingaben prüfen.');
 let pt={id:nid(),name:t,...r.grid,crs:25832,source:rect?'Rechteckkonstruktion':'Orthogonal berechnet',kind:'Berechnet',calculation:{ids:[a,b,c].filter(Boolean).map(s=>ps[s.value].id),x:r.dx,y:r.dy,dir:dir?.value}};
 if(!fieldPoint(pt))return msg('Außerhalb des Lagebereichs.');
 pointView.ids=null;MD.points.push(pt);F.layers.points=true;fieldSyncLayers();mdList();shut();commit();
 let match=book().pts.filter(q=>!q.ref&&q.name===t);if(match.length===1){tool('Zuordnen');assign=match[0].id;propose(pt)}else workDetail(pt)
 },'primary');p.addEventListener('close',()=>p.oninput=null,{once:true})
}
function gpsMenu(){
 let p=menu('Messungen mitteln');el(p,'small','','Für GNSS nur Messwerte desselben Punktes verwenden. Zeit und Neuinitialisierung anhand des Messprotokolls bestätigen. Die 12-mm-Prüfung gilt hier für das Schema mit mindestens drei Einzelmessungen je Aufstellung.');entry(p,'sat','GNSS auf der Karte',()=>{book().gps=!book().gps;if(book().gps)F.layers.points=true;fieldSyncLayers();commit();gpsMenu()},book().gps?'An':'Aus');
 const mode=sel(p,'Verfahren',['Zwei GNSS-Aufstellungen','Mehrfachmessung · Lage']),name=inp(p,'Punktnummer des Mittels'),query=inp(p,'Messwerte filtern');
 let ps=MD.points.filter(a=>fieldPoint(a)&&!a.observations&&!a.calculation),groups=new Map(),list=div(p),out=div(p,'note');
 if(!ps.length)note(list,'Zuerst Messpunkte importieren.');
 function show(){list.replaceChildren();let hits=ps.filter(a=>String(a.name).toLowerCase().includes(query.value.toLowerCase()));if(hits.length>100)el(list,'small','','Erste 100 Treffer · Suche eingrenzen');
 for(const a of hits.slice(0,100)){let s=sel(list,a.name+' · '+nf(a.e,3)+' / '+nf(a.n,3),['Auslassen','Aufstellung 1','Aufstellung 2'],groups.get(a.id));s.onchange=()=>{groups.set(a.id,s.value);evaluate()}}}
 query.oninput=show;show();
 let interval=inp(p,'Zeit zwischen Aufstellungen (Minuten)','',true),check=sel(p,'Neuinitialisierung vor jeder Einzelmessung',['Ungeklärt','Bestätigt']);
 const mean=arr=>arr.reduce((s,a)=>add(s,fieldPoint(a),1/arr.length),{x:0,y:0});
 function evaluate(){
 let gps=!mode.selectedIndex,sets=[1,2].map(j=>ps.filter(a=>groups.get(a.id)==='Aufstellung '+j)),values=sets.flat();
 out.replaceChildren();if(gps&&sets.some(s=>s.length<3)||!gps&&values.length<2){out.textContent=gps?'Je Aufstellung mindestens drei Einzelwerte zuordnen.':'Mindestens zwei Werte auswählen. Beide Gruppen werden gemeinsam gemittelt.';return}
 let av=sets.map(mean),center=gps?add(av[0],dif(av[1],av[0]),.5):mean(values),grid=fieldGrid(center);
 let ok=true;const diff=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y))/2;
 if(gps){
  sets.forEach((s,j)=>{let d=Math.max(...s.map(a=>diff(fieldPoint(a),av[j])),diff(av[j],center));data(out,'Aufst. '+(j+1)+' · '+s.length+' Werte',nf(d*1000,1)+' mm');if(d>.012000001)ok=false});
  el(out,'small','','Maximaler Komponentenbetrag inkl. Aufstellung zum Gesamtmittel. Grenze 12 mm.');
  if(mdNum(interval.value)<15||!check.selectedIndex)ok=false
 }else{
 let coords=values.map(fieldPoint),xs=coords.map(q=>q.x),ys=coords.map(q=>q.y),d=Math.hypot(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))/2;
 data(out,'Lagespanne',m(d));if(d>.040000001)ok=false
 }
 data(out,'E',nf(grid.e,3));data(out,'N',nf(grid.n,3));if(!ok)div(out,'warn','Abweichungen oder Nachweise prüfen.');return ok&&{grid,values,gps}
 }
 mode.onchange=()=>{interval.parentNode.hidden=check.parentNode.hidden=!!mode.selectedIndex;evaluate()};interval.oninput=check.onchange=evaluate;evaluate();
 act(p,'Mittel als eigenen Punkt speichern',()=>{let r=evaluate(),t=name.value.trim();if(!r||!t)return msg('Punktnummer und Prüfwerte kontrollieren.');
 let pt={name:t,id:nid(),...r.grid,crs:25832,gps:r.gps,source:'Mittel aus '+r.values.length+' Messungen',observations:r.values.map(a=>({id:a.id,e:a.e,n:a.n,crs:a.crs,set:groups.get(a.id)})),interval:interval.value,init:check.value};
 if(r.gps){for(const a of r.values)a.gps=true;book().gps=true}pointView.ids=null;MD.points.push(pt);F.layers.points=true;fieldSyncLayers();mdList();commit();shut();workDetail(pt)},'primary')
}
function importMenu(){shut();$('mdCrs').value='';$('mdSep').value='auto';$('mdHeader').value='auto';$('btnMeasureImport').click()}
function hintCrs(){
 let info=$f('Crs');if(!info)return;
 info.replaceChildren();if(!MD.valid.length){if(MD.fileText)el(info,'small','', $('mdInfo').textContent);return}
 let prefix=MD.valid.every(p=>p.e>=32090000&&p.e<=32910000),utm=MD.valid.every(p=>p.e>=90000&&p.e<=910000),id=prefix?'4647':utm?'25832':'';
 const a=MD.valid[0];div(info,'note',MD.valid.length+' Punkte · '+(MD.rows.length-MD.valid.length)+' ungültig · '+a.name+' · E '+nf(a.e,3)+' · N '+nf(a.n,3)+' · '+(prefix?'Zonenpräfix 32 erkannt.':utm?'Sechsstelliger Ostwert.':'Spalten und Koordinatenbezug prüfen.')+' Bezug anhand der Exportangaben bestätigen.');
 if(id)act(info,'UTM 32N '+(prefix?'mit Präfix ':'')+'bestätigen und anzeigen',()=>{$('mdCrs').value=id;$('mdImport').click();if(!$('mdShowMap').hidden)$('mdShowMap').click()},'primary');
}
async function classify(f){
 let n=f.name.toLowerCase();if(/\.(pdf|jpg|jpeg|png|webp)$/.test(n))return 'Feldrisse und Bilder';
 if(/\.info\.json$/.test(n))return 'Auftrags-Info';
 if(/\.(zip|gz|gml|nas)$/.test(n))return 'NAS / Archiv';
 if(/\.xml$/.test(n)){let s=await f.slice(0,65536).text();if(/AX_|AAA-Fachschema|Bestandsdatenauszug|NAS-Operationen|urn:adv:/.test(s))return 'NAS / Archiv'}
 if(/\.(txt|asc|csv|xyz|xml|landxml)$/.test(n))return 'Messdaten';
 return /\.json$/.test(n)?'Projektdateien':'Weitere Dateien'
}
const skipJob=s=>/(^|\/)(\._|__MACOSX|\.DS_Store|Thumbs.db)/i.test(s);
const roles={building:'Gebäudepunkte',station:'Freie Stationierungen',base:'Anschluss / Bogenschlag',check:'Kontrollmessungen',control:'Bestand / Kontrollpunkte',reference:'Referenzstationen',other:'Zu prüfen'};
const orderNo=s=>jobId(s);
function readLeica(text,f){
 if(!/CgPoint/.test(text)||!/uniqueID/.test(text))return;
 const xml=new DOMParser().parseFromString(text,'application/xml');
 const all=t=>Array.from(xml.getElementsByTagNameNS('*',t)),get=(x,k)=>x.getAttribute(k)||'';
 if(all('parsererror').length)throw Error('Ungültige Leica-XML.');
 const meta=new Map();
 for(const x of all('Point')){
  const id=get(x,'uniqueID');if(!id)continue;
  if(meta.has(id))throw Error('Doppelte Leica-Referenz '+id);
  meta.set(id,x)
 }
 if(!meta.size)return;
 const seenRefs=new Set();
 for(const x of all('CgPoint')){
  const id=get(x,'name');
  if(!id||seenRefs.has(id))throw Error('Fehlende oder doppelte Punktreferenz '+id);
  seenRefs.add(id)
 }
 const setups=new Map(),stationRefs=new Map();
 for(const x of all('InstrumentSetup')){
  const id=get(x,'id');if(!id)continue;
  if(setups.has(id))throw Error('Doppelte Aufstellung '+id);
  setups.set(id,get(x,'stationName')||id);
  stationRefs.set(id,get(x.getElementsByTagNameNS('*','InstrumentPoint')[0]||x,'pntRef')||get(x,'stationName')||id)
 }
 const shots=new Map(),targets=new Set(),stations=new Map();
 for(const x of all('RawObservation')){
  const setup=get(x,'setupID'),station=setups.get(setup);
  const target=x.getElementsByTagNameNS('*','TargetPoint')[0];if(!target)continue;
  const ref=get(target,'pntRef'),name=get(target,'name'),purpose=get(x,'purpose');
  if(ref){
   if(!shots.has(ref))shots.set(ref,[]);
   shots.get(ref).push({setup,station,purpose});
  }
  const stationKey=stationRefs.get(setup)||setup;
  if(purpose==='resection'){
   if(ref)targets.add(ref);if(!stationKey)continue;
   if(!stations.has(stationKey))stations.set(stationKey,[]);
   stations.get(stationKey).push({setup,name,ref});
  }
 }
 const groups=new Map(),rows=[],controls=new Set();
 for(const a of all('CgPoint')){
  const ref=get(a,'name'),name=get(a,'oID')||ref,m=meta.get(ref);
  const cls=m?get(m,'class'):'unknown',[n,e,z]=a.textContent.trim().split(/\s+/).map(Number);
  if(!Number.isFinite(n+e)&&['reference','indefinite'].includes(cls))continue; if(!Number.isFinite(n+e))throw Error('Fehlende Punktlage bei '+ref);
  const rec={name,e,n,z:Number.isFinite(z)?z:null,code:get(a,'code'),ref,cls,time:get(a,'timeStamp'),links:shots.get(ref)||[],...(shots.get(ref)?.length===1?shots.get(ref)[0]:{})};
  if(cls==='control')controls.add(name);if(cls==='measured'||cls==='averaged'){
   if(!groups.has(name))groups.set(name,[]);
   groups.get(name).push(rec)
  }else rows.push(rec)
 }
 for(const group of groups.values()){
  const avg=group.filter(a=>a.cls==='averaged'),raw=group.filter(a=>a.cls==='measured').sort((a,b)=>a.time.localeCompare(b.time));
  if(group.some(a=>/^9\d{4}$/.test(a.name)||targets.has(a.ref))){
   for(const a of group){a.separate=true;rows.push(a)}
   continue
  }
  for(const a of group){
   if(group.length>1&&a.cls==='measured')a.ambiguous=true;
   rows.push(a)
  }
 }
 if(!rows.length)return;rows.omitted=all('CgPoint').filter(x=>!x.textContent.trim()).length;
 const crs=rows.every(x=>x.e>32090000&&x.e<32910000)?4647:rows.every(x=>x.e>90000&&x.e<910000)?25832:0;
 if(!crs)throw Error('Uneinheitliche Ostwerte. Bitte Koordinatensystem im Export prüfen.');
 for(const a of rows){
  const k=a.name;
  a.jobRole=a.cls==='control'?'control':a.cls==='reference'?(stations.has(a.ref)?'station':'reference'):a.ambiguous||!['averaged','measured'].includes(a.cls)?'other':a.separate||/^9\d{4}$/.test(k)?'base':controls.has(k)||/^Y+\d+$/i.test(k)?'check':/^\d+$/.test(k)&&+k>=1001&&+k<90000?'building':'other';
  if(a.jobRole==='station')a.targets=stations.get(a.ref);
  Object.assign(a,{id:mdUid(),crs,source:f.name,kind:roles[a.jobRole],jobHidden:a.jobRole!=='building',original:{name:k,e:a.e,n:a.n,z:a.z,crs,code:a.code}});
 }
 return rows.sort((a,b)=>a.name.localeCompare(b.name,'de',{numeric:true}))
}
function jobTree(){
 shut();reviewJob([],false)
}
function compareNas(rows,points){
 const pos=new Map(),ids=new Map(),refs=new Map();
 const push=(m,k,p)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(p)};
 const east=p=>p.e-fieldPrefix(p.crs);
 const valid=p=>fieldCompatible(p.crs)&&Number.isFinite(p.e)&&Number.isFinite(p.n)&&east(p)>=90000&&east(p)<=910000&&p.n>=0&&p.n<=1e7;
 const key=p=>Math.round(east(p)*1000)+'/'+Math.round(p.n*1000);
 for(const p of points)if(valid(p)){push(pos,key(p),p);if(p.name)push(ids,String(p.name),p)}
 for(const a of rows)if(a.jobRole==='control'&&valid(a))push(refs,a.source+'|'+a.name,a);
 return rows.map(a=>{
  const result={a,status:'Kein Treffer'};
  if(!valid(a))return {...result,status:'Bezug prüfen'};
  const same=pos.get(key(a))||[];
  let byId=ids.get(String(a.name))||[],via='';
  if(!byId.length&&a.jobRole==='check'){
   const base=refs.get(a.source+'|'+a.name.replace(/^Y+/i,''))||[];
   if(base.length===1){byId=pos.get(key(base[0]))||[];via='über Bestand'}
   else if(base.length>1)return {...result,status:'Mehrdeutig'}
  }
  const hits=byId.length?byId:same;
  if(hits.length>1)return {...result,status:'Mehrdeutig',via:hits.length+' Kandidaten'};
  if(!hits.length)return result;
  const p=hits[0],de=east(a)-east(p),dn=a.n-p.n;
  return {a,p,de,dn,via,status:key(a)===key(p)?(byId.length?'Lage und Bezug':'Nur Lage'):(same.length?'Widerspruch':'Abweichung')}
 })
}
function matching(rows){
 if(!MAP.loaded)return {error:'Für den NAS-Abgleich die NAS-Karte laden.'};
 if(!fieldNasCode())return {error:'NAS-Abgleich ausgesetzt. Kartenbezug und Achsen prüfen.'};
 const job=String(MAP.stats?.file||'').match(/(?:^|\D)(\d{2}-\d{4})(?!\d)/)?.[1];
 if(job&&rows.some(a=>orderNo(a.source)&&orderNo(a.source)!==job))return {error:'NAS-Abgleich ausgesetzt. Unterschiedliche Auftragsnummern.'};
 const points=nasPoints();if(!points.length)return {error:'Keine aktiven NAS-Punkte mit Koordinaten.'};
 const results=compareNas(rows,points),controls=results.filter(r=>r.a.jobRole==='control');
 const ok=controls.filter(r=>['Nur Lage','Lage und Bezug'].includes(r.status)).length;
 return {results,summary:controls.length?ok+' von '+controls.length+' Bestandslagen stimmen überein':results.length+' Punkte verglichen'}
}
function showMatchNotice(){
 const rows=MD.points.filter(a=>a.jobRole);if(!rows.length||!MAP.loaded)return;
 const r=matching(rows);toast(r.error||'NAS · '+r.summary+' · Details unter Meine Messpunkte',r.error?'warn':'info',6000)
}
window.hwrMatchNotice=showMatchNotice;
function matchPanel(main,rows){
 const r=matching(rows);
 if(r.error){el(main,'small','',r.error);return}
 const d=el(main,'details','nasCheck');el(d,'summary','','NAS-Abgleich · '+r.summary);
 el(d,'small','',(MAP.stats?.file||'NAS')+' · Vergleich auf ganze Millimeter. Gleiche Lage allein belegt keine Punktidentität. Differenzen in m (Import minus NAS).');
 const select=el(d,'select');select.setAttribute('aria-label','Ergebnis filtern');
 const search=el(d,'input');search.placeholder='Punktnummer oder NAS-Kennung';search.type='search';
 const out=div(d);
 select.add(new Option('Alle Ergebnisse ('+rows.length+')',''));
 for(const status of new Set(r.results.map(x=>x.status)))select.add(new Option(status+' ('+r.results.filter(x=>x.status===status).length+')',status));
 function render(){
  out.replaceChildren();
  const list=r.results.filter(x=>(!select.value||select.value===x.status)&&[x.a.name,x.a.ref,x.p?.name].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()));
  let i=0;if(!list.length)el(out,'small','','Keine Ergebnisse');
  function page(){
   for(const x of list.slice(i,i+40)){
    el(out,'strong','',x.a.name+' · '+x.status);
    el(out,'small','',[x.a.ref,x.a.source,x.via,x.p?'NAS '+x.p.name+' · ΔE '+x.de.toFixed(3)+' · ΔN '+x.dn.toFixed(3)+' · Strecke '+Math.hypot(x.de,x.dn).toFixed(3):''].filter(Boolean).join(' · '))
   }
   i+=40;if(i<list.length){const more=btn(out,'','Weitere anzeigen',()=>{more.remove();page()})}
  }page()
 }
 select.onchange=search.oninput=render;d.ontoggle=()=>{if(d.open)render()}
}

function reviewJob(rows,editing,f){
 const dialog=el(document.body,'dialog','jobReview');
 const close=()=>dialog.close();dialog.onclose=()=>{dialog.remove();$('mdFile').value=''};
 const head=el(dialog,'header');btn(head,'','Ordner',()=>dialog.classList.toggle('treeOpen'));el(head,'strong','',rows.length?'Messdaten prüfen':'Auftragsdateien');btn(head,'','Abbrechen',close);
 const body=div(dialog,'jobBody'),tree=el(body,'aside'),main=el(body,'section'),foot=el(dialog,'footer');
 if(!rows.length)dialog.classList.add('empty');
 for(const [label,k] of [['+ Ordner hinzufügen','Folder'],['+ Dateien oder ZIP','Files']])btn(tree,'',label,()=>{$f(k).click()});
 const folders=new Map([['',tree]]);
 for(const {file,kind} of [...files].sort((a,b)=>a.file.name.localeCompare(b.file.name))){
  const path=file.webkitRelativePath||file.name,parts=path.split('/');parts.pop();
  let parent=tree,key='';
  for(const dir of parts){
   key+='/'+dir;
   if(!folders.has(key)){const group=el(parent,'details');group.open=folders.size<3||parts.length<=2;el(group,'summary','',dir);folders.set(key,group)}
   parent=folders.get(key)
  }
  const b=btn(parent,'',file.name,async()=>{
   close();
   if(kind==='Messdaten'){importMenu();await $('mdFile').onchange({target:{files:[file]}})}
   else if(kind==='Feldrisse und Bilder'){docIndex=docs.indexOf(file);docPage=1;showDocs(true)}
   else if(kind==='Projektdateien'){if(!changes||confirm('Projekt ersetzen?'))loadProject(await file.text())}
   else if(kind==='Weitere Dateien')alert('Bitte eine exportierte Punktliste oder Leica-XML öffnen.');
   else{fieldSetRissView(false);stage='Bestand';await importNasFile(file);studioSync()}
  },file===f?'chosen':'');b.title=path;
  if(file===f||kind==='Messdaten'&&/xml$/i.test(file.name))for(let node=parent;node!==tree;node=node.parentElement)node.open=true
 }
 if(!rows.length){
  el(foot,'span','',files.length+' Dateien · lokal auf diesem Gerät');
  dialog.showModal();return
 }
 const draft=rows.map(a=>({...a})),before=orderNo(book().name)||orderNo(f?.webkitRelativePath?.split('/')[0]),incoming=orderNo(f?.name);
 let range=[1001,89999];
 const mismatch=before&&incoming&&before!==incoming;
 const count=el(foot,'strong'),apply=btn(foot,'',editing?'Übernehmen':'Auftrag öffnen',()=>{
  if(mismatch&&!confirm('Datei '+incoming+' wirklich in '+before+' übernehmen?'))return;
  if(!editing&&draft.some(a=>!fieldPoint(a))&&!confirm('Einige Koordinaten passen nicht zum Kartenbezug. Trotzdem als Liste speichern?'))return;
  if(!editing&&MD.points.some(a=>a.jobRole&&a.source===f.name)&&!confirm('Datei schon vorhanden. Als weiteren Satz importieren?'))return;
  if(editing)rows.forEach((a,i)=>Object.assign(a,draft[i]));
  else {MD.points.push(...draft);if(incoming&&book().name==='Neuer Auftrag')book().name=incoming}
  close();pointView.ids=null;pointView.nas=false;F.layers.points=true;F.layers.names=true;
  fieldSyncLayers();fieldRefreshLinks();mdList();commit();
  if(MAP.loaded)showMatchNotice();
  const shown=MD.points.filter(a=>pointVisible(a)&&fieldPoint(a)&&!a.gps);
  if(shown.length)fieldFitPoints();else msg('Keine Punkte im aktuellen Kartenbezug sichtbar.');
 },'accept');
 function update(){count.textContent=draft.filter(x=>!x.jobHidden).length+' sichtbar'}
 function detail(role){
  main.replaceChildren();btn(main,'','‹ Alle Gruppen',overview);
  el(main,'h3','',roles[role]);const query=el(main,'input');query.placeholder='Nummer oder Standpunkt suchen';const list=div(main);
  function filter(){
   list.replaceChildren();const match=draft.filter(a=>a.jobRole===role&&[a.name,a.station,a.source,a.ref,...(a.links||[]).flatMap(t=>[t.setup,t.station])].join(' ').toLowerCase().includes(query.value.toLowerCase()));
   let i=0;function page(){
    for(const a of match.slice(i,i+50)){
     const row=div(list,'jobRow'),c=el(row,'input');c.type='checkbox';c.checked=!a.jobHidden;c.onchange=()=>{a.jobHidden=!c.checked;update()};
     const box=div(row);el(box,'strong','',a.name);el(box,'small','',[a.source,a.ref,a.station?'Stand '+a.station:'',a.time].filter(Boolean).join(' · '));
     if(a.separate)el(box,'small','',a.cls==='averaged'?'Leica-Mittelwert · Zuordnung offen':'Einzelmessung · getrennt');
     for(const t of a.links||[])el(box,'small','',[t.setup||'Aufstellung offen',t.station,t.purpose].filter(Boolean).join(' · '));
     for(const t of a.targets||[])el(box,'small','',t.setup+' → '+t.ref);
     if(a.observations?.length){const d=el(box,'details');el(d,'summary','',a.observations.length+' Messungen gleicher Nummer · Zuordnung zum Mittel offen');for(const o of a.observations)el(d,'small','',o.set+' · '+o.e+' / '+o.n)}
     const s=el(box,'select');for(const [k,v] of Object.entries(roles))s.add(new Option(v,k));s.value=a.jobRole;
     s.onchange=()=>{a.jobRole=s.value;a.kind=roles[s.value];a.jobHidden=s.value!=='building';filter();update()}
    }
    i+=50;if(i<match.length){const more=btn(list,'','Weitere Punkte',()=>{more.remove();page()})}
   }page()
  }query.oninput=filter;filter();main.scrollTop=0
 }
 function overview(){
  main.replaceChildren();el(main,'small','',f?.name||'Gespeicherte Messdaten');
  if(rows.omitted)el(main,'small','',rows.omitted+' Einträge ohne Lage übersprungen');if(mismatch)el(main,'p','jobWarn','Abweichende Auftragsnummer · '+incoming+' statt '+before);
  matchPanel(main,draft);
  el(main,'h3','','Auf der Karte anzeigen');
  for(const [k,v] of Object.entries(roles)){
   const items=draft.filter(a=>a.jobRole===k);if(!items.length)continue;
   const line=div(main,'jobRow'),c=el(line,'input');c.type='checkbox';c.setAttribute('aria-label',v);
   c.checked=items.every(a=>!a.jobHidden);c.indeterminate=!c.checked&&items.some(a=>!a.jobHidden);
   c.onchange=()=>{items.forEach(a=>a.jobHidden=!c.checked);update()};
   const b=btn(line,'',v,()=>detail(k));const sub=k==='building'?'Vorschlag · '+items.filter(a=>a.cls==='averaged').length+' Mittelwerte · Zuordnung ändern':k==='station'?items.reduce((n,a)=>n+(a.targets?.length||0),0)+' Anzielungen · Details':items.slice(0,3).map(a=>a.name).join(' · ');
   el(b,'small','',sub);el(line,'strong','',items.length+' ›')
  }
  if(!editing&&draft.some(a=>a.cls==='measured'||a.cls==='averaged')){
   const rules=el(main,'details');el(rules,'summary','','Gebäudenummern anpassen');
   el(rules,'small','','Gilt für numerische Vorschläge und ungeklärte Messpunkte in dieser Datei.');
   const fields=range.map((n,i)=>{const label=el(rules,'label','',i?' bis ':'Von '),v=el(label,'input');v.type='number';v.value=n;v.style.width='100px';return v});
   btn(rules,'','Neu zuordnen',()=>{
    const [min,max]=fields.map(x=>x.valueAsNumber);
    if(!Number.isInteger(min)||!Number.isInteger(max)||min<0||max<min)return alert('Nummernbereich prüfen.');
    range=[min,max];
    for(const a of draft)if(['building','other'].includes(a.jobRole)&&!a.ambiguous&&['averaged','measured'].includes(a.cls)&&/^\d+$/.test(a.name)){
      a.jobRole=+a.name>=min&&+a.name<=max?'building':'other';a.jobHidden=a.jobRole!=='building';a.kind=roles[a.jobRole]
    }
    overview()
   })
  }
  el(main,'p','jobHint','Zum Ändern der Zuordnung eine Gruppe antippen. Die App übernimmt Leica-Mittelwerte. Gleiche Nummern allein führen zu keiner Mittelung.');
  if(!editing){
   const label=el(main,'label');el(label,'span','','Koordinatenbezug bestätigen ');
   const s=el(label,'select');for(const [id,t] of [[4647,'UTM 32N mit Präfix'],[25832,'UTM 32N'],[25833,'UTM 33N']])s.add(new Option(t,id));s.value=draft[0].crs;s.onchange=()=>draft.forEach(a=>a.original.crs=a.crs=+s.value)
  }
  update();main.scrollTop=0
 }
 overview();dialog.showModal()
}

const jobPath=f=>(f.webkitRelativePath||f.name).replaceAll('\\','/');
const jobId=s=>String(s).match(/(?:^|[^\d])(\d{2}-\d{4})(?!\d)/)?.[1]||'';
const jobFile=(bytes,name,path)=>{const f=new File([bytes],name,{type:/\.pdf$/i.test(name)?'application/pdf':/\.jpe?g$/i.test(name)?'image/jpeg':/\.png$/i.test(name)?'image/png':''});Object.defineProperty(f,'webkitRelativePath',{value:path});return f};
async function scanJob(items,prior=[],progress=()=>{}){
 const list=prior.slice(),warnings=[],sizes=new Map();
 let remaining=350*1024*1024,count=0,duplicates=0;
 function index(x){const k=x.type+'|'+x.id+'|'+x.file.size;if(!sizes.has(k))sizes.set(k,[]);return sizes.get(k)}
 for(const x of prior)index(x).push(x);
 const warn=(path,e)=>warnings.push(path+' · '+e.message);
 async function visit(file,depth){
  const path=jobPath(file),name=file.name;
  if(skipJob(path)||!file.size)return;
  if(++count>12000)throw Error('Zu viele Einträge. Bitte einen Unterordner wählen.');
  if(depth>5)throw Error('Archiv bitte separat entpacken.');
  if(count%24===1)progress(name,count);
  const head=new Uint8Array(await file.slice(0,512).arrayBuffer());
  if(/\.zip$/i.test(name)||head[0]===80&&head[1]===75&&head[2]===3&&head[3]===4){
   if(file.size>350*1024*1024)throw Error('Großes ZIP bitte vorher entpacken.');
   const entries=await nasZipFile(new Uint8Array(await file.arrayBuffer()),true);
   for(const part of entries){
    if(skipJob(part.path)||!part.length)continue;
    if(count>=12000||remaining<=0)throw Error('Archivgrenze erreicht. Bitte Unterordner auswählen.');
    try{
     if(part.length>remaining)throw Error('Zu groß. Bitte separat öffnen.');
     remaining-=part.length;
     const child=jobFile((await part.read()).bytes,part.name,path+'/'+part.path);
     await visit(child,depth+1)
    }catch(e){if(e.name==='AbortError')throw e;warn(part.name,e)}
   }return
  }
  if(head[0]===31&&head[1]===139){
   if(file.size>NAS_MAX_BYTES)throw Error('GZIP zu groß.');
   const data=await nasDecompress(new Uint8Array(await file.arrayBuffer()),'gzip',Math.min(remaining,NAS_MAX_BYTES));
   remaining-=data.length;return visit(jobFile(data,name.replace(/\.gz$/i,''),path.replace(/\.gz$/i,'')),depth+1)
  }
  if(/\.(7z|rar)$/i.test(name))throw Error('Bitte separat entpacken und den Ordner hinzufügen.');
  let kind=await classify(file),type='manual',crs='';
  const textStart=new TextDecoder().decode(head).trimStart();
  if(kind==='Feldrisse und Bilder')type=/(?:^|\/)(?:[^/]*riss[^/]*|netzliegenschaftskataster|auftragsposition[^/]*)/i.test(path)?'riss':'photo';
  else if(/\.info\.json$/i.test(name)||textStart.startsWith('{')){
   if(file.size<=5242880){
    try{const j=JSON.parse(await file.text());if(['BBOX','BBOX_AP','ANTRAGSGEBIET'].some(k=>j?.[k]?.geometry?.type==='Polygon')){type='info';kind='Auftrags-Info'}}catch{}
   }
  }else if(/\.(xml|gml|nas|landxml)$/i.test(name)||textStart.startsWith('<')||head[0]===255||head[0]===254){
   if(file.size>NAS_MAX_BYTES)throw Error('XML größer als 128 MB.');
   const bytes=new Uint8Array(await file.arrayBuffer());
   let s;try{s=nasDecode(bytes)}catch(e){if(/\.(xml|gml|nas|landxml)$/i.test(name))throw e;return}
   if(/<(?:[\w.-]+:)?LandXML\b/i.test(s)&&/<(?:[\w.-]+:)?CgPoint\b/.test(s)&&/\buniqueID\s*=/.test(s)){
    type='leica';kind='Messdaten';
    const coord=s.match(/<(?:[\w.-]+:)?CgPoint\b[^>]*>\s*[\d.]+\s+([\d.]+)/)?.[1];
    if(+coord>32090000&&+coord<32910000)crs='UTM 32 mit Präfix';else if(+coord>=90000&&+coord<=910000)crs='Ostwert ohne Präfix · Zone prüfen'
   }else if(/<(?:[\w.-]+:)?AX_(?:Bestandsdatenauszug|Flurstueck|Gebaeude|Punktort\w*|Grenzpunkt|Strassenverkehr|Wohnbauflaeche)\b/.test(s)&&/<(?:[\w.-]+:)?(?:pos|posList|coordinates)\b/.test(s)){
    type='nas';kind='NAS / Archiv';
    const standard=nasHeaderCodes(s);
    const ref=standard.length===1?'EPSG:'+standard[0]:s.match(/srsName=["']([^"']+)/i)?.[1]||'';
    crs=/25832|4647|3044|5652|UTM32/i.test(ref)?'UTM 32':/ETRS89_h|DHHN/i.test(ref)?'Lagebezug prüfen':ref||'Bezug prüfen'
   }else if(/AX_Reservierungsergebnis/.test(s))kind='Weitere Dateien'
  }
  const folder=jobId(path.slice(0,path.lastIndexOf('/')+1)),own=jobId(name),id=own||folder;
  const x={file,kind,type,crs,id,conflict:!!(own&&folder&&own!==folder)};
  const bucket=index(x);
  for(const other of bucket){
   if(type==='manual'&&jobPath(other.file)!==path)continue;
   let equal=true;
   for(let i=0;i<file.size&&equal;i+=262144){
    const l=new Uint8Array(await file.slice(i,i+262144).arrayBuffer()),r=new Uint8Array(await other.file.slice(i,i+262144).arrayBuffer());
    equal=l.every((v,k)=>v===r[k])
   }
   if(equal){duplicates++;return}
  }
  bucket.push(x);list.push(x)
 }
 for(const f of items)try{await visit(f,0)}catch(e){if(e.name==='AbortError')throw e;warn(f.name,e)}
 return {list,warnings,duplicates}
}

let scanNumber=0,addTo=null;
function chooseInput(id,prior=null){addTo=prior;$f(id).click()}
async function receive(items,prior=null,nasOnly=false){
 const token=++scanNumber;
 document.querySelectorAll('.jobReview').forEach(d=>d.close());
 const p=menu('Auftrag wird gelesen'),line=note(p,'Dateien werden auf diesem Gerät geprüft.');
 const guard=()=>{if(token!==scanNumber||!p.open||!line.isConnected)throw new DOMException('Abgebrochen','AbortError')};
 try{
  const result=await scanJob(items,prior?.list||[],(name,n)=>{guard();line.textContent=n+' · '+name});
  guard();result.warnings=[...new Set([...(prior?.warnings||[]),...result.warnings])];result.duplicates+=prior?.duplicates||0;
  if(!nasOnly&&result.list.length===1&&result.list[0].type==='manual'){
   const {file,kind}=result.list[0];
   if(kind==='Messdaten'){importMenu();await $('mdFile').onchange({target:{files:[file]}});return}
   if(kind==='Projektdateien'){shut();loadProject(await file.text());return}
  }
  quickReview(result,nasOnly)
 }catch(e){if(e.name!=='AbortError')line.textContent=e.message}
}
function quickReview(result,nasOnly=false){
 const {list,warnings,duplicates}=result,p=menu(nasOnly?'NAS hinzufügen':'Auftrag öffnen');
 const types=nasOnly?['nas','info']:['nas','leica','info','riss','photo'];
 const eligible=list.filter(x=>types.includes(x.type)),ids=[...new Set(eligible.map(x=>x.id).filter(Boolean))];
 const current=jobId(book().name)||jobId(MAP.stats?.file);
 let group=ids.length===1?ids[0]:ids.length?'?':'';
 const body=div(p,'quickJob');
 function draw(){
  body.replaceChildren();
  if(ids.length>1){
   const pick=sel(body,'Auftragsnummer',[['?','Bitte auswählen'],...ids.map(id=>[id,id])],group);
   pick.onchange=()=>{group=pick.value;draw()}
  }else if(group)el(body,'strong','jobNumber',group);
  const pool=eligible.filter(x=>group!=='?'&&(x.id===group||(!x.id&&ids.length<=1)));
  const choices={},checks=[];
  const selected=k=>choices[k]?.();
  const control=div(body);
  const state=div(body,'quickStatus');
  const apply=act(body,nasOnly?'NAS hinzufügen':'Auftrag öffnen',open,'primary');
  function refresh(){
   const n=selected('nas'),l=selected('leica');
   const needs=checks.some(x=>x.value==='?');
   state.textContent=needs?'Bitte die passende Datei auswählen.':[n?.crs?'NAS · '+n.crs:'',l?.crs?'Leica · '+l.crs:''].filter(Boolean).join(' / ');
   apply.disabled=needs||group==='?'||!Object.values(choices).some(fn=>fn());
  }
  for(const [k,label] of [['nas','NAS-Karte'],['leica','Leica-Messdaten'],['info','Auftrags-Info']]){
   if(!types.includes(k)||group==='?')continue;
   const opts=pool.filter(x=>x.type===k);
   const row=div(control,'quickRow'),r=div(row,'fl');el(r,'span','grow',label);
   if(!opts.length){el(r,'small','','Nicht gefunden');continue}
   if(opts.length===1){
    const c=el(r,'input');c.type='checkbox';c.checked=!opts[0].conflict;c.setAttribute('aria-label',label);
    c.onchange=refresh;choices[k]=()=>c.checked?opts[0]:null;
    el(row,'small','',opts[0].file.name);
    if(opts[0].conflict)note(row,'Abweichender Ordner. Nur bei passender Auftragsnummer auswählen.')
   }else{
    const c=sel(row,'',[['?','Datei auswählen'],...opts.map((x,i)=>[i,jobPath(x.file)]),['-','Auslassen']],'?');
    c.setAttribute('aria-label',label);checks.push(c);c.onchange=refresh;choices[k]=()=>opts[c.value]
   }
  }
  const pictures=pool.filter(x=>['riss','photo'].includes(x.type)&&!x.conflict);
  if(!nasOnly&&group!=='?'){
   const n=pictures.filter(x=>x.type==='riss').length;
   const r=div(control,'fl quickRow');el(r,'span','grow',n+' Feldrisse · '+(pictures.length-n)+' weitere Bilder/PDFs');
   if(pictures.length){const c=el(r,'input');c.type='checkbox';c.checked=true;c.onchange=refresh;c.setAttribute('aria-label','Feldrisse und Bilder übernehmen');choices.docs=()=>c.checked?pictures:null}
  }
  if(ids.length>1&&eligible.some(x=>!x.id))note(body,'Dateien ohne Auftragsnummer bleiben in der erweiterten Auswahl.');
  if(duplicates)note(body,duplicates+' identische Kopien übersprungen.');
  if(warnings.length){
   const d=el(body,'details');el(d,'summary','',warnings.length+' Hinweise zu nicht lesbaren Dateien');
   for(const w of warnings.slice(0,40))el(d,'small','',w)
  }
  if(!pool.length&&group!=='?')note(body,'Keine automatisch lesbaren Daten. Für ASC, CSV oder Projektdateien die erweiterte Auswahl öffnen.');
  const more=div(body,'fl');btn(more,'plus','Dateien',()=>chooseInput('Files',result));btn(more,'folder','Ordner',()=>chooseInput('Folder',result));
  if(list.length)act(body,'Erweiterte Auswahl',()=>{files=list;docs=list.filter(x=>x.kind==='Feldrisse und Bilder').map(x=>x.file);docIndex=0;docPage=1;jobTree()});
  refresh();
  async function open(){
   const n=selected('nas'),l=selected('leica'),info=selected('info'),media=selected('docs');
   if(group&&current&&group!==current){alert('Geöffnet ist '+current+'. Für '+group+' zuerst das Projekt sichern und ein leeres Projekt öffnen.');return}
   if(n&&MAP.loaded&&!confirm('Die aktuelle NAS-Karte durch '+n.file.name+' ersetzen?'))return;
   if(l&&MD.points.some(a=>a.source===l.file.name)&&!confirm('Diese Messdatei ist bereits vorhanden. Erneut hinzufügen?'))return;
   body.inert=true;state.textContent='Auftrag wird geprüft …';
   try{
    if(l&&l.file.size>30*1024*1024)throw Error('Leica-Datei über 30 MB. Bitte einzeln prüfen.');
    const rows=l?readLeica(nasDecode(new Uint8Array(await l.file.arrayBuffer())),l.file):[];
    if(!rows||rows.some(a=>!fieldPoint(a)))throw Error('Leica-Koordinaten bitte in der erweiterten Auswahl prüfen.');
    let area=info?orderImport(await info.file.text(),true):null;
    const text=n?nasDecode(new Uint8Array(await n.file.arrayBuffer())):null;
    if(!p.open||!body.isConnected)return;
    if(n&&!loadNASText(text,n.file.name))throw Error(F.nasError||'NAS konnte nicht geladen werden.');
    if(area){
     const sameBase=n&&n.file.name.replace(/\.(xml|gml|nas)$/i,'')===info.file.name.replace(/\.info\.json$/i,'');
     const code=sameBase&&fieldNasCode();
     if(code){
      const b=MAP.bbox,within=Object.values(area.regions).some(rings=>rings[0].some(([e,n])=>e>=b.minE&&e<=b.maxE&&n>=b.minN&&n<=b.maxN));
      if(within&&[25832,4647].includes(code)&&confirm('Das Auftragsgebiet passt zur gleichnamigen NAS-Karte. Deren Kartenbezug EPSG:'+code+' für die Auftragsfläche übernehmen?')){
       area=orderRestore({...area,code})
      }
     }
     F.order=area;orderSync()
    }
    if(group&&book().name==='Neuer Auftrag')book().name=group;
    files=[...new Set([...files,...list])];
    if(media){
     docs=[...new Set([...docs.filter(d=>!d.demo),...media.sort((a,b)=>Number(b.type==='riss')-Number(a.type==='riss')).map(x=>x.file)])];
     docIndex=0;docPage=1;docScale=1
    }
    if(l){for(const x of rows)MD.points.push(x);F.layers.points=true;F.layers.names=true;pointView.ids=null;pointView.nas=false;mdChange()}
    if(n||l||info){stage=l?'Messung':'Bestand';fieldSetRissView(false);if(n)F.layers.nas=true;fieldSyncLayers()}
    shut();commit();
    if(media&&!n&&!l&&!info){showDocs(true);return}
    if(media&&!$f('Docs').hidden)renderDoc();
    if(n&&!fieldNasCode()){fieldNasNotice();$('fieldLayers').click();return}
    if(area?.world)orderGo();else if(rows.some(a=>!a.jobHidden))fieldFitPoints();else if(n)fieldFitNas();else if(area)orderGo();
    if(MAP.loaded&&MD.points.some(a=>a.jobRole))showMatchNotice();
    if(rows.omitted)msg(rows.omitted+' Referenzen ohne Lage übersprungen.')
   }catch(e){state.textContent=e.message;state.setAttribute('role','alert')}
   finally{body.inert=false}
  }
 }
 draw()
}

function fileList(){return jobTree()}
function showDocs(force=false){
 if(!docs.length){let p=menu('Feldrisse');entry(p,'folder','Auftragsordner einlesen',go(()=>$f('Folder').click()));entry(p,'file','PDF oder Bild öffnen',go(()=>$f('Files').click()));return}
 if(!$f('Docs').hidden&&force!==true){$f('Docs').hidden=true;layout();return}
 studioDismiss();$f('Docs').hidden=false;layout();renderDoc();refitSoon()
}
let objUrl;
function docGestures(page){
 const fingers=new Map();
 function focus(){
  const [a,b=a]=fingers.values(),rect=page.getBoundingClientRect();
  return {x:(a.x+b.x)/2-rect.left,y:(a.y+b.y)/2-rect.top,span:near(a,b)}
 }
 function zoom(scale,a,b){
  const child=page.firstChild;if(!child||child.tagName==='IFRAME')return;
  const next=Math.max(1,Math.min(5,scale)),ratio=next/docScale;
  const x=(page.scrollLeft+a.x)*ratio-b.x,y=(page.scrollTop+a.y)*ratio-b.y;
  docScale=next;child.style.width=next*100+'%';
  page.scrollLeft=x;page.scrollTop=y
 }
 page.onpointerdown=e=>{
  if(e.button!==0||fingers.size>=2||page.firstChild?.tagName==='IFRAME')return;
  page.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 };
 page.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  const prev=focus();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const now=focus();zoom(prev.span>3?docScale*now.span/prev.span:docScale,prev,now)
 };
 page.onlostpointercapture=page.onpointercancel=page.onpointerup=e=>fingers.delete(e.pointerId);
 return by=>{
  const mid={x:page.clientWidth/2,y:page.clientHeight/2};
  zoom(docScale+by,mid,mid)
 }
}
async function renderDoc(){
 let rev=++docRev,p=$f('Docs');p.replaceChildren();let top=div(p,'fl'),picker=sel(top,'',docs.map((d,i)=>[i,d.name]),docIndex);
 picker.onchange=()=>{docIndex=+picker.value;docPage=1;docScale=1;renderDoc()};
 ic(top,'close','Vergleich schließen',()=>{$f('Docs').hidden=true;layout()});
 let page=div(p);page.id='fxPage';let bar=div(p,'fl'),prev=ic(bar,'back','Vorherige Seite',()=>{docPage--;renderDoc()}),label=div(bar,'grow'),next=ic(bar,'arrow','Nächste Seite',()=>{docPage++;renderDoc()});prev.disabled=next.disabled=true;
 const scale=docGestures(page);
 ic(bar,'minus','Verkleinern',()=>scale(-.5));ic(bar,'plus','Vergrößern',()=>scale(.5));
 let f=docs[docIndex];if(objUrl)URL.revokeObjectURL(objUrl);
 if(f.demo){
 let v=div(page);v.innerHTML='<svg viewBox="0 0 350 480" style="width:100%;height:auto;background:#fffdf5;color:#37352e"><g stroke="#37352e" fill="none" transform="rotate(-3 170 220)"><path d="M32 65V415M310 65V415M10 80H335M10 390H335M30 390L104 148M310 390 234 320"/><path d="M104 148h130v172H104z" stroke-width="2"/><text stroke="none" fill="#37352e" x="125" y="130">82/4</text></g><g font-family="Georgia" fill="#37352e"><text x="20" y="38">Fortführungsriss · Beispielblatt</text><text x="148" y="305">6,00</text><text x="166" y="230">12</text><text x="245" y="227">8,00</text><text x="124" y="442">Lindenweg</text></g></svg>';label.textContent='Beispiel';scale(0);return}
 objUrl=URL.createObjectURL(f);let url=objUrl;
 if(!/\.pdf$/i.test(f.name)){el(page,'img').src=url;scale(0);return}
 try{
 const lib=await import('./vendor/pdf.min.mjs');lib.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdf.worker.min.mjs',location.href).href;
 if(pdfCache?.file!==f){const pdf=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;if(rev!==docRev){pdf.destroy();return}pdfCache?.pdf.destroy();pdfCache={file:f,pdf}}
 let pdf=pdfCache.pdf,q=await pdf.getPage(docPage);if(rev!==docRev)return;
 let v=q.getViewport({scale:1}),viewport=q.getViewport({scale:Math.min(3,2600/Math.max(v.width,v.height))}),c=el(page,'canvas');c.width=viewport.width;c.height=viewport.height;scale(0);
 label.textContent=docPage+' / '+pdf.numPages;prev.disabled=docPage<=1;next.disabled=docPage>=pdf.numPages;
 await q.render({canvasContext:c.getContext('2d'),viewport}).promise
 }catch(err){page.replaceChildren();let frame=el(page,'iframe');frame.src=url;frame.style.height='100%';label.textContent='PDF-Ansicht'}
}
studioInit=()=>{
 const app=$('app'),main=$('stage').parentElement;
 function fx(parent,id,c='',tag='div'){let v=el(parent,tag,'fx '+c);v.id='fx'+id;return v}
 let t=fx(app,'Top');app.prepend(t);fx(main,'Left');fx(main,'Detail');fx(main,'Docs').hidden=true;
 let handle=fx(main,'Handle');handle.textContent='Ⅱ';handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId);handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId)){split=Math.min(60,Math.max(28,100*e.clientX/innerWidth));layout()}};
 fx(document.body,'Menu','','dialog');
 for(const k of ['Folder','Files','Zip','Nas']){
 let input=fx(app,k,'','input');input.type='file';input.multiple=true;input.hidden=true;if(k==='Folder')input.setAttribute('webkitdirectory','');
 if(k==='Zip')input.accept='.zip,application/zip';
 if(k==='Nas')input.accept='.zip,.gz,.gml,.nas,.xml,.json';
 input.onchange=()=>{if(input.files.length)receive([...input.files],addTo,k==='Nas');input.value='';addTo=null};
 input.oncancel=()=>{addTo=null}
 }
 for(const k of ['Legend','Zoom','Dock','Hint','Start','Scale'])fx($('stage'),k,k==='Scale'?'':'float');
 const z=$f('Zoom');const nasBtn=btn(z,'map','NAS',()=>chooseInput('Nas'), 'directNas');nasBtn.title='NAS hinzufügen';nasBtn.setAttribute('aria-label','NAS hinzufügen');ic(z,'layers','Ebenen',click('fieldLayers'));ic(z,'focus','Zum Auftrag',()=>{if(book().pts.length)autoFit();else if(MD.points.length)fieldFitPoints();else if(MAP.loaded)fieldGoNas();else if(F.order)orderGo();else $('fieldLocate').click()});
 for(const [k,f] of [['plus',1.45],['minus',1/1.45]])ic(z,k,k==='plus'?'Vergrößern':'Verkleinern',()=>fieldCenter(s2w(CW/2,CH/2),S.view.zoom*f));
 let p=$f('Start');el(p,'strong','','Auftrag öffnen');el(p,'small','','NAS, Messdaten und Feldrisse automatisch erkennen');
 act(p,'Auftragsordner öffnen',()=>chooseInput('Folder'),'primary');
 act(p,'ZIP-Dateien öffnen',()=>chooseInput('Zip'));
 act(p,'Einzelne Dateien importieren',()=>chooseInput('Files'));
 const extra=el(p,'details','quickExtra');el(extra,'summary','','Projekt und weitere Optionen');
 act(extra,'Lokale Aufträge',localProjects);act(extra,'Projekt öffnen',click('btnLoad'));act(extra,'Messpunkte laden',importMenu);
 act(extra,'Leere Skizze',()=>{studioStarted=true;fieldSetRissView(true);fieldCenter(s2w(CW/2,CH/2),2.3);tool('Gebäude')});act(extra,'Beispielhaus ausprobieren',demo);
 let toggle=el($('fieldLayer_nas').parentElement.parentElement,'label'),cb=el(toggle,'input');cb.type='checkbox';toggle.append(' Amtliche NAS-Punkte anzeigen');$('fieldLayer_nas').parentElement.after(toggle);
 $('fieldLayers').addEventListener('click',()=>{cb.checked=pointView.nas});
 cb.onchange=()=>{pointView.nas=cb.checked;if(cb.checked){pointView.ids=null;F.layers.nas=true;MAP.layers.punkte=true;fieldSetRissView(false);fieldSyncLayers()}studioSync()};
 let info=fx($('mdDialog'),'Crs');$('mdMapping').before(info);
 new MutationObserver(hintCrs).observe($('mdInfo'),{childList:true,subtree:true});
 const manual=$('mdFile').onchange;
 $('mdFile').onchange=async e=>{
   const f=e.target.files[0];if(!f)return;
   try{
    if(/\.zip$/i.test(f.name)){$('mdDialog').close();await receive([f]);return}
    if(/\.asc$/i.test(f.name)&&/vor der messung/i.test(f.webkitRelativePath||f.name)&&f.size<30000000){
     const records=(await f.text()).trim().split(/\r?\n/).map(line=>line.trim().split(/\s+/));
     if(records.every(r=>[4,5].includes(r.length)&&+r[2]>32090000&&+r[2]<32910000&&Number.isFinite(+r[3]))){
      const rows=records.map(([name,code,e,n,z])=>{
       const original={name,code,e:+e,n:+n,z:z?+z:null,crs:4647};
       return {...original,original,cls:'control',jobRole:'control',kind:roles.control,source:f.name,jobHidden:true,id:mdUid()}
      });
      $('mdDialog').close();reviewJob(rows,false,f);return
     }
    }
    if(/\.(landxml|xml)$/i.test(f.name)&&f.size<=30*1024*1024){
     const rows=readLeica(await f.text(),f);
     if(rows){$('mdDialog').close();reviewJob(rows,false,f);return}
    }
    await manual(e)
   }catch(err){$('mdInfo').textContent=err.message;if(!$('mdDialog').open)alert(err.message)}
 };
 $('mdFile').addEventListener('change',()=>{$('mdCrs').value=''});
 $('mdImport').addEventListener('click',()=>{pointView.ids=null;pointView.nas=!ownMeasurements().some(fieldPoint);changes=true;info.replaceChildren();studioSync()});
 $('mdDialog').addEventListener('close',studioSync);
 $('fieldLayersDialog').addEventListener('close',studioSync);
 $('fileMap').addEventListener('change',()=>{fieldSetRissView(false);stage='Bestand';studioSync()});
 cv.addEventListener('pointermove',e=>{if(chain.length&&e.pointerType==='mouse'&&!e.buttons){pointer=snap(evWorld(e)).p;requestRender()}});
 cv.addEventListener('pointerleave',()=>{pointer=null;requestRender()});
 window.addEventListener('resize',()=>{top();layout()});
 $('fieldLayer_online').addEventListener('change',()=>{if(F.layers.online){fieldSetRissView(false);stage='Bestand';studioStarted=true;studioSync()}});
 $('fieldLayer_nas').addEventListener('change',()=>{if(F.layers.nas){fieldSetRissView(false);stage='Bestand';studioSync()}});
 $('fieldLayersDialog').addEventListener('close',()=>{if(F.layers.online||MAP.loaded)studioStarted=true});
 $('fxMenu').addEventListener('close',()=>{$f('Menu').oninput=null});
 window.addEventListener('keydown',e=>{if(e.target.closest?.('.fx')&&e.target.matches('input,select,textarea'))e.stopPropagation()},true);
 window.addEventListener('beforeunload',e=>{if(changes||localError){e.preventDefault();e.returnValue=''}});
 window.addEventListener('keydown',e=>{if(!F.mode||document.querySelector('dialog[open]')||e.target.matches('input,textarea,select'))return;
 if(e.key==='Escape'){studioDismiss();tool('Auswahl')}else if(e.key==='Enter'&&chain.length)finish(active==='Gebäude')});
 if(!MAP.loaded&&!MD.points.length){F.layers.online=false;fieldSetRissView(true);fieldSyncLayers()}
 studioSync();localInit();
};
/* Project integration – inside the field studio closure. */
let localId=null,localRevision=0,localBusy=false,localReady=false,localTimer,localQueue=Promise.resolve(),localBlank,localError='';
const localKey='hwr20-last-project';
function localStatus(t,error=false){const e=$f('LocalStatus');if(e){e.textContent=t;e.classList.toggle('warn',error);e.title=error?localError:'Lokaler Speicher auf diesem Gerät'}}
// Keep view-only changes separate from substantive revisions and large NAS data.
let lastContent='',lastNas=null,writing=0;
function localCapture(compact=false){
 const order=F.order?{regions:F.order.regions,code:F.order.code,visible:F.order.visible}:null;
 const data={v:2,objects:S.objects,page:S.page,grid:S.grid,style:S.style,gnss:gnProject(),measureData:mdProject(),map:MAP.loaded?mapProjectConfig():MAP.projectMap,
 field:{version:1,mode:F.mode,box:F.box,nas:compact?null:F.nas,order,layers:F.layers,basemap:F.basemap,rissView:F.rissView,wallMeasures:F.wallMeasures,print:F.print,rissColor:RISS.color,rissColors:rissColors(),rissWallDash:RISS.wallDash,view:{zoom:S.view.zoom,center:s2w(CW/2,CH/2)}},
 studio20:{nasPoints:pointView.nas,pointIds:pointView.ids?[...pointView.ids]:null,docIndex,docPage,docScale,stage,old,angle,angleUnit}};
 if(compact){delete data.field.view;delete data.studio20.docScale;delete data.studio20.docPage;delete data.studio20.docIndex}
 return {name:book().name,data:JSON.stringify(data),docs:[...docs]}
}
function viewState(){return {zoom:S.view.zoom,center:s2w(CW/2,CH/2),docIndex,docPage,docScale}}
function saveView(){
 if(!localRevision)return;
 try{localStorage.setItem('hwr20-view-'+localId,JSON.stringify({...viewState(),revision:localRevision}))}catch{}
}
function localSignature(s){return s.data+'|'+s.docs.map(d=>[d.name,d.size,d.lastModified,d.demo]).join('|')}
function localFail(e){localError=e.name==='QuotaExceededError'?'Nicht genügend Speicherplatz. Bitte Projekt manuell sichern.':(e.message||'Lokaler Speicher nicht verfügbar.');localStatus('Speicherung fehlgeschlagen',true);changes=true}
function localRemember(){try{localStorage.setItem(localKey,localId)}catch{}}
function localSave(force=false){
 if(!localReady||localBusy)return Promise.resolve(false);
 const content=localSignature(localCapture(true)),nas=F.nas,id=localId;
 if(!force&&content===lastContent&&nas===lastNas&&!localError&&!writing){saveView();localStatus('Gespeichert');changes=false;return Promise.resolve(true)}
 const snapshot=localCapture();writing++;
 localQueue=localQueue.catch(()=>{}).then(async()=>{
  if(id!==localId)return false;
  if(!force&&content===lastContent&&nas===lastNas){localStatus('Gespeichert');return true}
  localStatus('Wird gespeichert …');
  try{const p=await HWR20.put(id,snapshot,localRevision);localRevision=p.revision;lastContent=content;lastNas=nas;saveView();localRemember();localError='';localStatus('Gespeichert');changes=localSignature(localCapture(true))!==content||nas!==F.nas;return true}
  catch(e){localFail(e);return false}
 }).finally(()=>writing--);
 return localQueue
}
function localSchedule(){if(!localReady||localBusy)return;clearTimeout(localTimer);localStatus('Wird gespeichert …');localTimer=setTimeout(()=>localSave(),300)}
function localApply(snapshot,id,revision){
 localBusy=true;clearTimeout(localTimer);
 try{
  const d=JSON.parse(snapshot.data);
  originalProjectLoad(snapshot.data);
  docs=snapshot.docs||[];files=docs.filter(x=>!x.demo).map(file=>({file,kind:'Feldrisse und Bilder'}));
  const opt=d.studio20||{};pointView.nas=opt.nasPoints!==false;pointView.ids=Array.isArray(opt.pointIds)?new Set(opt.pointIds):null;
  docIndex=Math.min(docs.length-1,Math.max(0,opt.docIndex||0));if(docIndex<0)docIndex=0;
  docPage=opt.docPage||1;docScale=opt.docScale||1;stage=opt.stage||'Riss';controlHighlight=null;old=!!opt.old;angle=opt.angle??90;angleUnit=opt.angleUnit||'°';
  localId=id;localRevision=revision;changes=false;studioSync();
  try{const v=JSON.parse(localStorage.getItem('hwr20-view-'+id));if(revision&&v?.revision===revision){fieldCenter(v.center,v.zoom);docIndex=v.docIndex;docPage=v.docPage;docScale=v.docScale}}catch{}
  lastContent=localSignature(localCapture(true));lastNas=F.nas;localRemember();localStatus('Gespeichert')
 }finally{localBusy=false}
}
let originalProjectLoad;
async function localChange(snapshot,id=(crypto.randomUUID?.()||nid()),revision=0){
 if(localBusy)return;
 if(!await localSave())return toast(localError||'Aktuellen Auftrag zuerst sichern.','warn');
 if(localBusy)return;
 localApply(snapshot,id,revision);
 if(!revision){await localSave(true)}
}
async function localManual(){
 try{
  if(S.editing)commitText();
  const s=localCapture(),d=JSON.parse(s.data);
  d.studio20.docs=await Promise.all(s.docs.map(async f=>{
   if(f.demo)return {name:f.name,demo:true};
   return {name:f.name,type:f.type,lastModified:f.lastModified,base64:await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(f)})}
  }));
  download(new Blob([JSON.stringify(d)],{type:'application/json'}),'HWR_'+s.name.replace(/[^\w-]/g,'_')+'_'+stamp()+'.json');toast('Vollständige Projektkopie erstellt.','ok')
 }catch(e){toast('Export fehlgeschlagen: '+e.message,'err')}
}
async function localProjects(){
 const p=menu('Lokale Aufträge');
 note(p,'Nur auf diesem Gerät gespeichert. Beim Löschen der Websitedaten gehen lokale Aufträge verloren. Regelmäßig eine Projektdatei sichern.');
 if(localError)div(p,'warn',localError);
 act(p,'Vollständige Projektdatei sichern',localManual);
 act(p,'Projektdatei importieren',click('btnLoad'));
 act(p,'Neuer Auftrag',async()=>{shut();await localChange(localBlank)});
 act(p,'Aktuellen Auftrag als Kopie sichern',async()=>{
  await localSave();const snap=localCapture(),d=JSON.parse(snap.data);d.measureData.sketch.name=snap.name+' · Kopie';snap.name=d.measureData.sketch.name;snap.data=JSON.stringify(d);
  try{const id=crypto.randomUUID?.()||nid(),rec=await HWR20.put(id,snap,0);localApply(rec.current,id,rec.revision);shut()}catch(e){localFail(e);localProjects()}
 });
 try{
  const records=await HWR20.list();if(!p.open)return;
  for(const rec of records){
   const section=el(p,'details');el(section,'summary','',rec.name+(rec.id===localId?' · geöffnet':'')+' · '+new Date(rec.updated).toLocaleString('de-DE'));
   act(section,'Öffnen',async()=>{if(rec.id===localId){shut();return}shut();await localChange(rec.current,rec.id,rec.revision)});
   act(section,'Umbenennen',async()=>{const name=prompt('Auftragsname',rec.name)?.trim();if(!name)return;
    if(rec.id===localId){book().name=name;commit();await localSave();return localProjects()}
    try{const d=JSON.parse(rec.current.data);d.measureData.sketch??={pts:[],edges:[],groups:[]};d.measureData.sketch.name=name;await HWR20.put(rec.id,{...rec.current,name,data:JSON.stringify(d)},rec.revision);localProjects()}catch(e){localFail(e);localProjects()}
   });
   for(const [i,snap] of rec.history.entries())act(section,'Sicherungsstand '+(i+1)+(snap.savedAt?' · '+new Date(snap.savedAt).toLocaleString('de-DE'):'')+' wiederherstellen (als Kopie)',async()=>{shut();await localChange(snap)});
   if(rec.id!==localId)act(section,'Duplizieren',async()=>{const snap=structuredClone(rec.current),d=JSON.parse(snap.data);d.measureData.sketch.name=snap.name+' · Kopie';snap.name=d.measureData.sketch.name;snap.data=JSON.stringify(d);try{const id=crypto.randomUUID?.()||nid();await HWR20.put(id,snap,0);localProjects()}catch(e){localFail(e);localProjects()}});
   if(rec.id!==localId)act(section,'Löschen',async()=>{if(!confirm('Auftrag '+rec.name+' mit allen lokalen Sicherungsständen löschen?'))return;try{await HWR20.remove(rec.id,rec.revision);localStorage.removeItem('hwr20-view-'+rec.id);localProjects()}catch(e){localFail(e);localProjects()}});
  }
 }catch(e){localFail(e);note(p,localError)}
}
async function localInit(){
 originalProjectLoad=loadProject;
 fieldSave=localManual;$('btnSave').onclick=localManual;
 loadProject=async raw=>{
  try{const d=JSON.parse(raw);if(!Array.isArray(d.objects))throw Error('Keine HWR-Projektdatei.');
   const imported=(d.studio20?.docs||[]).map(f=>f.demo?{name:f.name,demo:true}:new File([Uint8Array.from(atob(f.base64),c=>c.charCodeAt(0))],f.name,{type:f.type,lastModified:f.lastModified}));
   if(d.studio20)delete d.studio20.docs;
   d.field??={version:1,mode:true,rissView:true};
   await localChange({name:d.measureData?.sketch?.name||'Import',data:JSON.stringify(d),docs:imported})
  }catch(e){toast('Projektimport fehlgeschlagen: '+e.message,'err')}
 };
 window.hwr20Schedule=localSchedule;localBlank=localCapture();localId=crypto.randomUUID?.()||nid();
 $('app').inert=true;
 try{const id=localStorage.getItem(localKey),rec=id?await HWR20.get(id):null;if(rec)localApply(rec.current,id,rec.revision)}
 catch(e){localFail(e)}
 finally{$('app').inert=false;localReady=true}
 if(!localRevision){await localSave()} 
 let touched=true;
 for(const ev of ['pointerup','wheel','input','change','keyup','resize'])window.addEventListener(ev,()=>{touched=true},{capture:true,passive:true});
 setInterval(()=>{if(localReady&&!localBusy&&!localError&&(touched||changes)){touched=false;localSave()}},2500);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)localSave()});
 window.addEventListener('pagehide',()=>localSave());
}

let angleUnit='°',controlHighlight=null;
function lengthEntry(){
 if(!chain.length)return;
 const p=menu('Wand mit Länge setzen'),a=chain.at(-1).p,b=chain.at(-2)?.p;
 const base=b?Math.atan2(a.y-b.y,a.x-b.x):0;
 const def=pointer?Math.atan2(pointer.y-a.y,pointer.x-a.x)-base:0;
 const l=inp(p,'Länge (m)',pointer?nf(near(a,pointer)/2,2):'',true);
 const unitPick=sel(p,'Winkeleinheit',['°','gon'],angleUnit);
 const bearing=inp(p,b?'Winkel zur vorherigen Wand · im Uhrzeigersinn':'Winkel ab Osten · im Uhrzeigersinn',nf(def*(angleUnit==='gon'?200:180)/Math.PI,2),true);
 const info=note(p,'Winkel 0 setzt die Wand gerade fort.');
 unitPick.onchange=()=>{const v=mdNum(bearing.value);if(Number.isFinite(v))bearing.value=nf(v*(unitPick.value==='gon'?200/180:180/200),3);angleUnit=unitPick.value};
 act(p,'Wand setzen',()=>{
  const length=mdNum(l.value),dir=mdNum(bearing.value);
  if(!Number.isFinite(length)||length<=0||length>100000||!Number.isFinite(dir))return msg('Länge und Winkel prüfen.');
  const rad=base+dir*Math.PI/(angleUnit==='gon'?200:180),q=add(a,{x:Math.cos(rad),y:Math.sin(rad)},length*2);
  if(chain.some(x=>near(x.p,q)<.002))return msg('Ecke bereits gewählt. Gebäude über Schließen abschließen.');
  dashes.push(dash);chain.push({p:q});pointer=null;shut();toolbar();requestRender()
 },'primary')
}
function alignFirst(w){
 if(!angle||chain.length!==1)return w;
 const a=chain[0].p,dist=near(a,w);if(dist<.002)return w;
 let best=null,err=8*Math.PI/180;
 for(const e of book().edges){
  const u=pos(e.a),v=pos(e.b);if(!u||!v||near(u,v)<.002)continue;
  const dir=Math.atan2(v.y-u.y,v.x-u.x),bearing=Math.atan2(w.y-a.y,w.x-a.x),step=angle*Math.PI/180;
  const t=dir+Math.round((bearing-dir)/step)*step,delta=Math.abs(Math.atan2(Math.sin(t-bearing),Math.cos(t-bearing)));
  if(delta<err){best=t;err=delta}
 }
 return best===null?w:add(a,{x:Math.cos(best),y:Math.sin(best)},dist)
}
function controlGroups(){return book().controlGroups||[]}
function controlLimits(){return book().controlLimits||[10,20]}
function controlRows(){
 const raw=[];
 for(const a of MD.points){
  if(a.nas||a.controlGroup||a.calculation||a.cls==='averaged'&&!a.observations?.length)continue;
  if(a.observations?.length){
   for(const [i,p] of a.observations.entries()){
    if(!Number.isFinite(p.e)||!Number.isFinite(p.n)||p.id&&MD.points.some(q=>q.id===p.id))continue;
    const c=p.crs??a.crs;if(!fieldCompatible(c))continue;
    raw.push({...p,id:a.id+'::'+i,name:p.name||a.name,source:a.source,code:p.code||a.code,crs:c,e:p.e-fieldPrefix(c),parent:a.id})
   }
  }else if(fieldPoint(a)){
   raw.push({...a,e:a.e-fieldPrefix(a.crs)})
  }
 }
 return raw
}
function controlStats(g){return HWR20.stats(g.samples.filter(p=>!g.excluded.includes(p.id)))}
const controlNames={gray:'Ohne Kontrolle',green:'Innerhalb',yellow:'Erhöht',red:'Überschritten'};
function controlEditor(existing){
 const group=existing?structuredClone(existing):{id:nid(),name:'',samples:[],excluded:[]};
 const p=menu(existing?'Kontrollmessungen bearbeiten':'Messungen zusammenfassen');
 note(p,'Links die Einzelmessung auswählen, rechts die Verwendung im Mittel aktivieren. Nur Messungen desselben Punktes wählen. Originale bleiben erhalten.');
 const name=inp(p,'Punktnummer des Mittels',group.name),search=inp(p,'Punktnummer, Datei oder Standpunkt');
 const rows=controlRows(),selected=new Map(group.samples.map(s=>[s.id,s])),list=div(p,'sourceResults'),out=div(p,'controlSummary');
 function render(){
  list.replaceChildren();out.replaceChildren();
  const q=search.value.toLowerCase(),matches=rows.filter(a=>[a.name,a.source,a.station,a.setup,a.time,a.code,a.ref].join(' ').toLowerCase().includes(q));
  const choices=[...selected.values(),...matches.filter(a=>!selected.has(a.id)).slice(0,100)];
  for(const a of choices){
   const line=div(list,'controlRow'),pick=el(line,'input');pick.type='checkbox';pick.checked=selected.has(a.id);
   const desc=div(line,'grow');el(desc,'strong','',a.name+' · '+nf(a.e,3)+' / '+nf(a.n,3));el(desc,'small','',[a.source,a.station,a.setup,a.time,a.ref].filter(Boolean).join(' · '));
   pick.setAttribute('aria-label','Messung '+a.name+' '+a.id+' auswählen');
   pick.onchange=()=>{if(pick.checked)selected.set(a.id,a);else selected.delete(a.id);render()};
   if(pick.checked){const use=el(line,'input');use.type='checkbox';use.checked=!group.excluded.includes(a.id);use.title='Für Mittel verwenden';use.setAttribute('aria-label','Messung '+a.name+' im Mittel verwenden');use.onchange=()=>{group.excluded=group.excluded.filter(x=>x!==a.id);if(!use.checked)group.excluded.push(a.id);render()}}
  }
  group.samples=[...selected.values()];
  if(matches.length>100)note(list,'Suche eingrenzen · maximal 100 weitere Treffer.');
  try{
   const r=controlStats(group),color=HWR20.grade(r,controlLimits());data(out,'Kontrollstatus',controlNames[color]).classList.add('control-'+color);
   data(out,'Anzahl',r.count+' / '+group.samples.length);data(out,'E / N',nf(r.e,3)+' / '+nf(r.n,3));data(out,'Höhe',r.z===null?'–':nf(r.z,3));data(out,'Größter Punktabstand',nf(r.max,2)+' mm');
   group.samples.filter(a=>!group.excluded.includes(a.id)).forEach((a,i)=>{const d=r.residuals[i];data(out,a.name+' · '+(a.station||a.time||a.ref||i+1),'ΔE '+nf(d.de,2)+' · ΔN '+nf(d.dn,2)+' · ΔH '+(d.dz===null?'–':nf(d.dz,2))+' mm')})
  }catch{note(out,'Mindestens eine Einzelmessung einschließen.')}
 }
 search.oninput=render;render();
 act(p,'Mittelwert bestätigen',()=>{
  if(!name.value.trim())return msg('Punktnummer eingeben.');
  let r;try{r=controlStats(group)}catch(e){return msg(e.message)}
  if(r.count<2)return msg('Mindestens zwei Einzelmessungen auswählen.');
  const activeSamples=group.samples.filter(a=>!group.excluded.includes(a.id));
  if(new Set(activeSamples.map(a=>a.parent||a.id)).size!==activeSamples.length && activeSamples.some(a=>!a.parent&&activeSamples.some(b=>b.parent===a.id)))return msg('Original und daraus gebildetes Mittel nicht doppelt verwenden.');
  if(new Set(activeSamples.map(a=>a.crs)).size>1)return msg('Unterschiedliche Koordinatenbezüge. Bitte zuerst fachlich vereinheitlichen.');
  const limits=controlLimits();
  if(HWR20.grade(r,limits)!=='green'&&!confirm('Auffällige Messungen · maximaler Abstand '+nf(r.max,2)+' mm. Grün bis '+nf(limits[0],2)+' mm, Gelb bis '+nf(limits[1],2)+' mm. Sind alle Messungen tatsächlich vom selben Punkt? Mittel trotzdem übernehmen?'))return;
  const id=existing?.pointId||nid(),current=MD.points.find(a=>a.id===id),linked=book().pts.filter(q=>q.ref===id);
  if(linked.length&&!confirm('Der abgeleitete Mittelwert ändert sich. Zugeordnete Skizzenecken ebenfalls aktualisieren? Kontrollmaße bleiben erhalten.'))return;
  group.name=name.value.trim();group.pointId=id;
  const crs=activeSamples[0].crs;
  const point={id,name:group.name,e:r.e+fieldPrefix(crs),n:r.n,z:r.z,crs,code:activeSamples[0].code||'',source:'Bestätigte Mehrfachmessung',kind:'Mittelwert',controlGroup:group.id};
  if(!fieldPoint(point))return msg('Koordinatenbezug prüfen.');
  if(current)Object.assign(current,point);else MD.points.push(point);
  for(const q of linked){Object.assign(q,fieldPoint(point),{name:point.name,code:point.code})}
  book().controlGroups??=[];const i=controlGroups().findIndex(g=>g.id===group.id);if(i<0)controlGroups().push(group);else controlGroups()[i]=group;
  MD.visible=true;F.layers.points=true;fieldSyncLayers();fieldRefreshLinks();mdList();commit();controlOverview()
 },'primary')
}
function controlOverview(){
 const p=menu('Messpunktkontrolle'),settings=el(p,'details');el(settings,'summary','','Toleranzen (Projekt)');note(settings,'Beispielgrenzen für horizontalen Maximalabstand, keine amtlichen Grenzwerte.');
 const limits=controlLimits(),green=inp(settings,'Grün bis (mm)',limits[0],true),yellow=inp(settings,'Gelb bis (mm)',limits[1],true);
 act(settings,'Toleranzen übernehmen',()=>{const a=mdNum(green.value),b=mdNum(yellow.value);if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<a)return msg('Grenzwerte prüfen.');book().controlLimits=[a,b];commit();controlOverview()});
 act(p,'Mehrfachmessung anlegen',()=>controlEditor(),'primary');
 const controls=div(p,'controlFilters');const filter=sel(controls,'Anzeigen',['Alle Punkte','Gebäudepunkte','Noch nicht zugeordnet','Mehrfach gemessen','Auffällig','Amtliche Punkte','Standpunkte und Anschlusspunkte','90000er-Punkte']);
 const query=inp(controls,'Punktnummer oder Quelle'),body=div(p,'controlTable');
 function draw(page=0){
  body.replaceChildren();body.scrollTop=0;const groups=controlGroups(),rows=MD.points.concat(nasPoints()),q=query.value.toLowerCase();
  const selected=rows.filter(a=>{
   const g=groups.find(g=>g.pointId===a.id),link=book().pts.find(p=>p.ref===a.id),status=g?HWR20.grade(controlStats(g),controlLimits()):'gray';
   return [a.name,a.source,a.code].join(' ').toLowerCase().includes(q)&&[true,a.jobRole==='building'||!!link,!link&&!a.nas,!!g,status==='yellow'||status==='red',!!a.nas,['station','reference','base','control','check'].includes(a.jobRole),/^9\d{4}$/.test(a.name)][filter.selectedIndex]
  });
  const start=page*250,nav=div(body,'fl');
  btn(nav,'','Zurück',()=>draw(page-1)).disabled=page===0;
  el(nav,'small','grow',selected.length?(start+1)+'–'+Math.min(start+250,selected.length)+' von '+selected.length:'Keine Treffer');
  btn(nav,'','Weiter',()=>draw(page+1)).disabled=start+250>=selected.length;
  const table=el(body,'table');const head=el(table,'tr');
  for(const col of ['Punkt','Code','Verfahren / Quelle','Anz.','E','N','H','Max. mm','Status','Ecke','Aktion'])el(head,'th','',col);
  for(const a of selected.slice(start,start+250)){
   const g=groups.find(g=>g.pointId===a.id),r=g?controlStats(g):null,status=r?HWR20.grade(r,controlLimits()):'gray',link=book().pts.find(p=>p.ref===a.id);
   const tr=el(table,'tr'),td=el(tr,'td');btn(td,'',a.name,()=>{controlHighlight=a.id;if(a.nas){shut();pointView.ids=null;pointView.nas=true;F.layers.nas=true;MAP.layers.punkte=true;fieldSetRissView(false);fieldSyncLayers();if(fieldPoint(a))fieldCenter(fieldPoint(a));requestRender()}else focusMeasurements([a])});
   for(const val of [a.code||'–',a.kind||a.source||'–',r?.count??1,nf(a.e-fieldPrefix(a.crs),3),nf(a.n,3),Number.isFinite(a.z)?nf(a.z,3):'–',r?nf(r.max,2):'–',controlNames[status],link?.name||'–'])el(tr,'td',val===controlNames[status]?'control-'+status:'',String(val));
   const action=el(tr,'td');if(g)btn(action,'','Bearbeiten',()=>controlEditor(g));
  }
  
 }
 filter.onchange=query.oninput=()=>draw();draw()
}

})();
