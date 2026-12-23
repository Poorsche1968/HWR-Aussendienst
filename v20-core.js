/* HWR v20 – local project store and pure survey helpers. */
const HWR20=(()=>{
 const dbName='hwr-aussendienst-projects-v20', store='projects';
 let opening;
 function db(){
  return opening??=new Promise((resolve,reject)=>{
   const q=indexedDB.open(dbName,1);
   q.onupgradeneeded=()=>q.result.createObjectStore(store,{keyPath:'id'});
   q.onsuccess=()=>{q.result.onversionchange=()=>{q.result.close();opening=null};resolve(q.result)};
   q.onerror=()=>{opening=null;reject(q.error)};
   q.onblocked=()=>{opening=null;reject(Error('Datenbank durch ein anderes Fenster blockiert.'))};
  })
 }
 async function transaction(mode,work){
  const d=await db();return new Promise((resolve,reject)=>{
   const t=d.transaction(store,mode);let value,error;
   t.oncomplete=()=>resolve(value);t.onabort=t.onerror=()=>reject(error||t.error||Error('Speicherung abgebrochen.'));
   try{work(t.objectStore(store),v=>value=v,e=>{error=e;t.abort()})}catch(e){error=e;t.abort()}
  })
 }
 const get=id=>transaction('readonly',(s,ok)=>{const q=s.get(id);q.onsuccess=()=>ok(q.result)});
 const list=()=>transaction('readonly',(s,ok)=>{const q=s.getAll();q.onsuccess=()=>ok(q.result.sort((a,b)=>b.updated-a.updated))});
 function put(id,snapshot,expected){
  return transaction('readwrite',(s,ok,fail)=>{
   const q=s.get(id);q.onsuccess=()=>{
    const old=q.result;
    if((old?.revision??0)!==expected){fail(Error('Projekt wurde in einem anderen Fenster verändert. Bitte als neue Kopie sichern.'));return}
    const record={id,name:snapshot.name,updated:Date.now(),revision:expected+1,current:{...snapshot,savedAt:Date.now()},history:[...(old?[old.current,...old.history]:[])].slice(0,5)};
    s.put(record);ok(record)
   }
  })
 }
 const remove=(id,revision)=>transaction('readwrite',(s,ok,fail)=>{const q=s.get(id);q.onsuccess=()=>{if(q.result?.revision!==revision){fail(Error('Projekt wurde inzwischen geändert.'));return}s.delete(id);ok(true)}});
 function stats(rows){
  if(!rows.length||rows.some(p=>!Number.isFinite(p.e)||!Number.isFinite(p.n)))throw Error('Gültige Koordinaten auswählen.');
  const mean=k=>{const values=rows.map(p=>p[k]).filter(Number.isFinite);return values.length?values[0]+values.reduce((s,v)=>s+(v-values[0]),0)/values.length:null};
  const e=mean('e'),n=mean('n'),z=mean('z');let max=0;
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)max=Math.max(max,Math.hypot(rows[i].e-rows[j].e,rows[i].n-rows[j].n)*1000);
  return {e,n,z,max,count:rows.length,residuals:rows.map(p=>({de:(p.e-e)*1000,dn:(p.n-n)*1000,dz:Number.isFinite(p.z)&&z!==null?(p.z-z)*1000:null}))}
 }
 function grade(s,limits=[10,20]){return s.count<2?'gray':s.max<=limits[0]+1e-6?'green':s.max<=limits[1]+1e-6?'yellow':'red'}
 function constraints(pts,edges,moves,target,tol=.001,strict=true){
  const get=id=>pts.find(p=>p.id===id),at=id=>moves.get(id)||get(id),vec=(a,b)=>[b.x-a.x,b.y-a.y],length=v=>Math.hypot(...v),dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
  for(const [id,p] of moves)if(get(id)?.ref&&(p.x!==get(id).x||p.y!==get(id).y))return 'Ein Messpunkt ist fest.';
  for(const e of edges){const a=at(e.a),b=at(e.b);if(!a||!b)continue;const l=length(vec(a,b))/2;
   if(l<tol)return 'Eine Wand würde zusammenfallen.';
   if(e!==target&&Number.isFinite(e.control)&&(moves.has(e.a)||moves.has(e.b))&&Math.abs(l-e.control)>tol&&Math.abs(l-length(vec(get(e.a),get(e.b)))/2)>tol)return 'Vorhandenes Kontrollmaß an einer Anschlusswand widerspricht der Änderung.';
  }
  if(strict)for(const e of edges)for(const f of edges){
   if(e===f||![e.a,e.b].some(id=>id===f.a||id===f.b)||![e.a,e.b,f.a,f.b].some(id=>moves.has(id)))continue;
   const u=vec(get(e.a),get(e.b)),v=vec(get(f.a),get(f.b)),uu=vec(at(e.a),at(e.b)),vv=vec(at(f.a),at(f.b));
   const cos=(a,b)=>dot(a,b)/(length(a)*length(b)),before=Math.abs(cos(u,v)),after=Math.abs(cos(uu,vv));
   if((before<.001&&after>.001)||(before>.999999&&after<.999999))return 'Rechter Winkel oder Parallelität würde verloren gehen.';
  }
  return ''
 }
 return {get,list,put,remove,stats,grade,constraints}
})();
