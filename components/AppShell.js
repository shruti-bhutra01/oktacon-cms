"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, FileText, Newspaper, FolderTree, Images, PanelsTopLeft, Globe, UsersRound, ChartNoAxesCombined, Bell, Settings, LogOut, PanelLeftClose, PanelLeftOpen, Menu, Search, Plus, ChevronDown, ChevronRight, X, CircleHelp, Layers3, Check, ArrowUpRight, UserCircle } from "lucide-react";
import { useCMS } from "./CMSProvider";
import { Button, Modal, Toast } from "./UI";

export const navGroups=[
  {title:"Workspace",items:[["Dashboard","/",LayoutDashboard]]},
  {title:"Content management",items:[["Pages","/pages",FileText],["Blog / Articles","/articles",Newspaper],["Categories","/categories",FolderTree],["Media Library","/media",Images],["Navigation Menus","/menus",PanelsTopLeft],["SEO Management","/seo",Globe]]},
  {title:"Administration",items:[["Users & Roles","/users",UsersRound],["Analytics","/analytics",ChartNoAxesCombined],["Notifications","/notifications",Bell],["Settings","/settings",Settings]]},
];
const modules=navGroups.flatMap(g=>g.items);
const pageInfo=(path)=>{const first=path.split("/").filter(Boolean)[0]||"";const root=modules.find(m=>m[1]==="/"+first)||modules[0];return {name:root[0],href:root[1],child:path.split("/").filter(Boolean).length>1?(path.endsWith("/new")?"Create":"Edit"):null};};
function Brand(){return <div className="brand"><div className="brand-symbol"><Layers3 size={23} strokeWidth={2.3}/></div><div className="brand-word"><strong>Oktacon</strong><span>CMS</span></div></div>;}
export default function AppShell({children}){
  const pathname=usePathname(),router=useRouter();
  const {data,toast,clearToast,loggedIn,setLoggedIn,markRead}=useCMS();
  const [collapsed,setCollapsed]=useState(false),[mobileOpen,setMobileOpen]=useState(false),[menu,setMenu]=useState(""),[searchOpen,setSearchOpen]=useState(false),[query,setQuery]=useState("");
  const page=pageInfo(pathname);
  const unread=data.notifications.filter(n=>!n.read).length;
  const results=modules.map(([name,href,Icon])=>({name,href,Icon,type:"Module"})).concat(data.pages.map(x=>({name:x.title,href:"/pages/"+x.id,Icon:FileText,type:"Page"})),data.articles.map(x=>({name:x.title,href:"/articles/"+x.id,Icon:Newspaper,type:"Article"}))).filter(x=>x.name.toLowerCase().includes(query.toLowerCase())).slice(0,12);
  useEffect(()=>{const handler=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setSearchOpen(true);}if(e.key==="Escape"){setMobileOpen(false);setMenu("");}};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler);},[]);
  const choose=()=>{setMobileOpen(false);setMenu("");};
  const toggle=id=>setMenu(m=>m===id?"":id);
  function go(url){choose();setSearchOpen(false);setQuery("");router.push(url);}
  if(!loggedIn)return <div className="signin"><div className="signin-card"><Brand/><h1>You&apos;re signed out</h1><p>This is a frontend demonstration. Continue as the demo administrator.</p><Button onClick={()=>setLoggedIn(true)}>Continue to demo</Button></div></div>;
  return <div className={`app-shell ${collapsed?"collapsed":""}`}>
    <a className="skip" href="#main">Skip to content</a>
    {mobileOpen&&<button className="drawer-backdrop" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}/>}
    <aside className={`sidebar ${mobileOpen?"drawer-open":""}`} aria-label="Sidebar">
      <div className="sidebar-top"><Link href="/" onClick={choose}><Brand/></Link><button className="icon-button sidebar-collapse" title={collapsed?"Expand sidebar":"Collapse sidebar"} aria-label={collapsed?"Expand sidebar":"Collapse sidebar"} onClick={()=>setCollapsed(v=>!v)}>{collapsed?<PanelLeftOpen size={19}/>:<PanelLeftClose size={19}/>}</button><button className="icon-button mobile-close" onClick={()=>setMobileOpen(false)} aria-label="Close sidebar"><X size={20}/></button></div>
      <div className="workspace"><div className="workspace-avatar">O</div><div className="workspace-name"><strong>Oktacon workspace</strong><small>Demo workspace</small></div></div>
      <nav className="sidebar-nav" aria-label="Main navigation">{navGroups.map(g=><div key={g.title} className="nav-group"><p className="nav-group-title">{g.title}</p>{g.items.map(([name,href,Icon])=>{const active=href==="/"?pathname==="/":pathname===href||pathname.startsWith(href+"/");return <Link className={`nav-link ${active?"active":""}`} key={href} href={href} aria-label={name} title={name} aria-current={active?"page":undefined} onClick={choose}><Icon size={19} strokeWidth={1.75}/><span>{name}</span>{href==="/notifications"&&unread>0&&<small className="nav-count">{unread}</small>}</Link>;})}</div>)}</nav>
      <div className="sidebar-bottom"><div className="demo-label"><CircleHelp size={16}/><span>Frontend demo</span></div><button className="nav-link logout" onClick={()=>{setLoggedIn(false);choose();}} title="Logout"><LogOut size={19}/><span>Logout</span></button></div>
    </aside>
    <div className="main-shell">
      <header className="topbar">
        <div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setMobileOpen(true)}><Menu size={22}/></button><nav aria-label="Breadcrumb" className="breadcrumb"><Link href="/">Workspace</Link><ChevronRight size={14}/><Link href={page.href} aria-current={page.child?undefined:"page"}>{page.name}</Link>{page.child&&<><ChevronRight size={14}/><span>{page.child}</span></>}</nav></div>
        <div className="header-actions">
          <button className="global-search" aria-label="Global search" onClick={()=>{setSearchOpen(true);setMenu("");}}><Search size={18}/><span>Search anything…</span><kbd>Ctrl K</kbd></button>
          <div className="header-menu"><button className="icon-button bell" aria-label={`Notifications, ${unread} unread`} aria-expanded={menu==="notifications"} onClick={()=>toggle("notifications")}><Bell size={20}/>{unread>0&&<i/>}</button>{menu==="notifications"&&<div className="popover notification-popover"><div className="popover-title"><strong>Notifications</strong><button onClick={()=>markRead()} className="text-button">Mark all read</button></div>{data.notifications.slice(0,3).map(n=><button className="notification-item" key={n.id} onClick={()=>{markRead(n.id);go("/notifications");}}><span className={`notification-dot ${n.read?"read":""}`}/><span><strong>{n.title}</strong><small>{n.detail}</small></span></button>)}<Link className="popover-footer" href="/notifications" onClick={choose}>View all notifications <ArrowUpRight size={15}/></Link></div>}</div>
          <div className="header-menu"><Button className="quick-create" onClick={()=>toggle("quick")} aria-label="Quick create" aria-expanded={menu==="quick"}><Plus size={17}/><span>Create</span><ChevronDown size={14}/></Button>{menu==="quick"&&<div className="popover small-popover">{[["New page","/pages/new",FileText],["New article","/articles/new",Newspaper],["Upload media","/media/upload",Images]].map(([name,url,Icon])=><button key={url} onClick={()=>go(url)}><Icon size={17}/>{name}</button>)}</div>}</div>
          <div className="header-menu profile-menu"><button className="profile-button" aria-label="User profile" aria-expanded={menu==="profile"} onClick={()=>toggle("profile")}><span className="avatar">A</span><span className="profile-text"><strong>Admin</strong><small>Administrator</small></span><ChevronDown size={15}/></button>{menu==="profile"&&<div className="popover small-popover"><button onClick={()=>go("/settings")}><UserCircle size={17}/>Account settings</button><button onClick={()=>{setLoggedIn(false);choose();}}><LogOut size={17}/>Logout</button></div>}</div>
        </div>
      </header>
      {menu&&<button className="menu-backdrop" aria-label="Close dropdown" onClick={()=>setMenu("")}/>}
      <main id="main" tabIndex={-1} className="main-content">{children}</main>
      <footer className="app-footer"><span>© Oktacon CMS</span><span>Local demo · No connected backend</span></footer>
    </div>
    {searchOpen&&<Modal title="Search workspace" onClose={()=>{setSearchOpen(false);setQuery("");}}><div className="modal-body"><div className="search-field"><Search size={19}/><input autoFocus aria-label="Search workspace" placeholder="Find pages, articles or modules…" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="search-results">{results.length?results.map(r=><button key={r.href} onClick={()=>go(r.href)}><r.Icon size={18}/><span>{r.name}</span><small>{r.type}</small></button>):<p>No matching results.</p>}</div></div></Modal>}
    <Toast toast={toast} onClose={clearToast}/>
  </div>;
}
