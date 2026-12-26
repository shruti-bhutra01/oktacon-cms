"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { seed, today, uid } from "../lib/data";
const CMSContext = createContext(null);
const STORAGE = "oktacon-cms-demo-v1";
export function CMSProvider({children}){
  const [data,setData]=useState(seed);
  const [ready,setReady]=useState(false);
  const [toast,setToast]=useState(null);
  const [loggedIn,setLoggedIn]=useState(true);
  useEffect(()=>{
    const timer=setTimeout(()=>{
      try { const raw=localStorage.getItem(STORAGE); if(raw){const saved=JSON.parse(raw);setData({...seed,...saved,settings:{...seed.settings,...saved.settings}});} }catch{}
      setReady(true);
    },0);
    return ()=>clearTimeout(timer);
  },[]);
  useEffect(()=>{
    if(ready){try{localStorage.setItem(STORAGE,JSON.stringify(data));}catch{const id=setTimeout(()=>setToast({id:uid(),message:"Browser storage is full. Changes may not survive reload.",kind:"warning"}),0);return()=>clearTimeout(id);}}
  },[data,ready]);
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(null),4000);return()=>clearTimeout(id);},[toast]);
  function notify(message,kind="success"){setToast({id:uid(),message,kind});}
  function log(action,subject,kind="edit"){
    setData(d=>({...d,activity:[{id:uid(),name:"Demo Admin",action,subject,kind,time:"Just now"},...d.activity].slice(0,50)}));
  }
  function upsert(collection,record,message){
    const item={...record,id:record.id||uid()};
    if(["pages","articles","media"].includes(collection))item.updated=today();
    setData(d=>{
      const old=d[collection].find(x=>x.id===item.id);
      const next={...d,[collection]:old?d[collection].map(x=>x.id===item.id?item:x):[item,...d[collection]]};
      if(old&&collection==="categories"&&old.name!==item.name){for(const k of ["pages","articles"])next[k]=next[k].map(x=>x.category===old.name?{...x,category:item.name}:x);}
      if(old&&collection==="users"&&old.name!==item.name){for(const k of ["pages","articles"])next[k]=next[k].map(x=>x.author===old.name?{...x,author:item.name}:x);}
      if(old&&collection==="media"&&old.src!==item.src){for(const k of ["pages","articles"])next[k]=next[k].map(x=>({...x,image:x.image===old.src?item.src:x.image,ogImage:x.ogImage===old.src?item.src:x.ogImage}));next.settings=Object.fromEntries(Object.entries(next.settings).map(([k,v])=>[k,v===old.src?item.src:v]));}
      return next;
    });
    log(message||"Updated",item.title||item.name||item.label||collection,collection==="media"?"media":item.status==="Published"?"publish":"edit");
    notify(message||"Saved successfully");
    return item;
  }
  function remove(collection,id){
    const entry=data[collection].find(x=>x.id===id);
    setData(d=>{
      const next={...d,[collection]:d[collection].filter(x=>x.id!==id)};
      if(collection==="categories"){next.categories=next.categories.map(x=>x.parent===id?{...x,parent:""}:x);for(const k of ["pages","articles"])next[k]=next[k].map(x=>x.category===entry?.name?{...x,category:""}:x);}
      if(collection==="media"){for(const k of ["pages","articles"])next[k]=next[k].map(x=>({...x,image:x.image===entry?.src?"":x.image,ogImage:x.ogImage===entry?.src?"":x.ogImage}));next.settings=Object.fromEntries(Object.entries(next.settings).map(([k,v])=>[k,v===entry?.src?"":v]));}
      if(collection==="menus")next.menus=next.menus.map(x=>x.parent===id?{...x,parent:""}:x);
      return next;
    });
    log("Deleted",entry?.title||entry?.name||entry?.label||collection,"delete");notify("Deleted successfully");
  }
  function updateCollection(key,items){setData(d=>({...d,[key]:items}));}
  function saveSettings(changes){setData(d=>({...d,settings:{...d.settings,...changes}}));log("Updated settings","Workspace settings");notify("Settings saved");}
  function markRead(id){setData(d=>({...d,notifications:d.notifications.map(n=>!id||n.id===id?{...n,read:true}:n)}));}
  function resetDemo(){setData(seed);notify("Demo data restored");}
  return <CMSContext.Provider value={{data,ready,toast,notify,clearToast:()=>setToast(null),upsert,remove,updateCollection,saveSettings,markRead,resetDemo,loggedIn,setLoggedIn}}>{children}</CMSContext.Provider>;
}
export const useCMS=()=>useContext(CMSContext);
