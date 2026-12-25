/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme, ThemePreference } from "@/components/theme-provider";
import Wordmark, { LogoMark } from "@/components/wordmark";

interface UserProfile { id:string; email:string; fullName:string; role:"common"|"business"|"lawyer"|"admin"; organisation:string|null; region?:"BD"|"US"|"EU"; language?:"en"|"bn"; avatarUrl?:string|null; subscriptionTier?:string; }
interface Recent { id:string; title:string; href:string; kind:string; }

export default function Navigation(){
 const pathname=usePathname(); const router=useRouter();
 const {preference,resolved,setPreference,toggleThemeAt}=useTheme();
 const [language,setLanguage]=useState<"en"|"bn">("en");
 const [user,setUser]=useState<UserProfile|null>(null);
 const [open,setOpen]=useState(false); const [signingOut,setSigningOut]=useState(false);
 const [loading,setLoading]=useState(true); const [recent,setRecent]=useState<Recent[]>([]);
 const [collapsed,setCollapsed]=useState(false);
 const menuRef=useRef<HTMLButtonElement>(null); const closeRef=useRef<HTMLButtonElement>(null); const panelRef=useRef<HTMLDivElement>(null);
 const isConsole=pathname.startsWith("/console");
 const isApp=["/dashboard","/chat","/analyze","/analyses","/lawyers","/settings"].some(p=>pathname===p||pathname.startsWith(p+"/"));

 useEffect(()=>{ if(isConsole){setLoading(false);return;} let a=true;
  fetch("/api/auth/me").then(r=>r.ok?r.json():null).then(async d=>{ if(!a)return; const u=d?.user||null; setUser(u);
   if(u){ try{ const [an,cv]=await Promise.all([fetch("/api/analyses"),fetch("/api/conversations")]);
    const items:Recent[]=[];
    if(an.ok){const j=await an.json(); (j.analyses||[]).slice(0,3).forEach((x:any)=>{ if(x.hasReport) items.push({id:x.id,title:x.docName,href:`/analyses/${x.id}`,kind:"Analysis"});});}
    if(cv.ok){const j=await cv.json(); (j.conversations||[]).slice(0,3).forEach((x:any)=>items.push({id:x.id,title:x.title,href:`/chat/${x.id}`,kind:"Copilot"}));}
    if(a) setRecent(items.slice(0,5));
   }catch{} }
  }).catch(()=>{if(a)setUser(null)}).finally(()=>{if(a)setLoading(false)});
  return ()=>{a=false}; },[pathname,isConsole]);

 useEffect(()=>{try{const s=localStorage.getItem("juris-lang"); if(s==="bn"||s==="en")setLanguage(s); const c=localStorage.getItem("juris-rail"); if(c==="1")setCollapsed(true);}catch{}},[]);
 useEffect(()=>{if(user?.language)setLanguage(user.language)},[user?.language]);
 useEffect(()=>{document.documentElement.style.setProperty("--rail",collapsed?"76px":"340px")},[collapsed]);
 async function changeLanguage(next:"en"|"bn"){setLanguage(next);document.documentElement.lang=next;try{localStorage.setItem("juris-lang",next)}catch{}
  if(user){try{await fetch("/api/account",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({language:next})})}catch{}}}
 const close=useCallback(()=>{setOpen(false);menuRef.current?.focus();},[]);
 useEffect(()=>{ if(!open)return; closeRef.current?.focus(); const prev=document.body.style.overflow; document.body.style.overflow="hidden";
  const onKey=(e:KeyboardEvent)=>{ if(e.key==="Escape")close();
   if(e.key==="Tab"&&panelRef.current){const f=panelRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'); if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}};
  document.addEventListener("keydown",onKey); return ()=>{document.body.style.overflow=prev;document.removeEventListener("keydown",onKey);};
 },[open,close]);
 useEffect(()=>{setOpen(false)},[pathname]);
 async function signOut(){ if(signingOut)return; setSigningOut(true); try{await fetch("/api/auth/logout",{method:"POST"})}catch{} setUser(null);setOpen(false);router.push("/login"); }
 if(isConsole) return null;
 const isAdmin=user?.role==="admin";
 const initials=user?.fullName?user.fullName.split(" ").map(p=>p[0]).slice(0,2).join("").toUpperCase():"U";
 const active=(href:string)=>pathname===href||pathname.startsWith(href+"/")||(href==="/analyze"&&pathname.startsWith("/analyses"));

 const sidebarContent=(inDrawer:boolean)=>(
  <div className={`flex min-h-full flex-col gap-5 ${collapsed&&!inDrawer?"items-center px-2 py-5":"p-5 sm:p-6"}`}>
   <div className={`flex items-center gap-3 ${collapsed&&!inDrawer?"flex-col justify-center":"justify-between"}`}>
    <Link href="/" aria-label="Juris AI home" className="min-w-0">{collapsed&&!inDrawer?<LogoMark className="h-11 w-11"/>:<Wordmark size="sm"/>}</Link>
    {inDrawer
      ? <button ref={closeRef} type="button" onClick={close} aria-label="Close menu" className="shrink-0 rounded-full border border-[var(--line)] px-4 text-[15px]">Close</button>
      : <button type="button" onClick={()=>{const n=!collapsed;setCollapsed(n);try{localStorage.setItem("juris-rail",n?"1":"0")}catch{}}} aria-label={collapsed?"Expand sidebar":"Collapse sidebar"} title={collapsed?"Expand sidebar":"Collapse sidebar"} className="shrink-0 rounded-full border border-[var(--line)] w-11 h-11 text-[17px]">{collapsed?"›":"‹"}</button>}
   </div>
   {!collapsed||inDrawer ? <p className="text-[17px] font-medium">What do you need today?</p> : null}
   <nav aria-label="Main tools" className={`grid gap-3 ${collapsed&&!inDrawer?"w-full":""}`}>
    <Link href="/analyze" aria-current={active("/analyze")?"page":undefined} title="Document Analyzer" className={`door-card ${active("/analyze")?"door-filled":""} ${collapsed&&!inDrawer?"justify-center !px-2":""}`}>
     <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current text-[19px] font-semibold">§</span>
     {(!collapsed||inDrawer)&&<span className="min-w-0"><span className="block text-[17px] font-semibold leading-snug">Document Analyzer</span><span className="mt-1 block text-[15px] leading-snug opacity-90">Check a contract clause by clause</span></span>}
    </Link>
    <Link href="/chat" aria-current={active("/chat")?"page":undefined} title="Legal Copilot" className={`door-card ${active("/chat")?"door-filled":""} ${collapsed&&!inDrawer?"justify-center !px-2":""}`}>
     <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--brass)] text-[19px] font-semibold text-[var(--brass)]">?</span>
     {(!collapsed||inDrawer)&&<span className="min-w-0"><span className="block text-[17px] font-semibold leading-snug">Legal Copilot</span><span className="mt-1 block text-[15px] leading-snug text-[var(--text-muted)]">Ask a legal question in plain words</span></span>}
    </Link>
   </nav>
   <nav aria-label="Workspace" className={`grid gap-1 ${collapsed&&!inDrawer?"w-full":""}`}>
    {[["/dashboard","Dashboard","⌂"],["/lawyers","Law Firms","⚖"],["/lawyers","Chambers","▦"]].map(([href,label,icon],i)=>(
     <Link key={label} href={href} data-active={i<2?active(href):undefined} title={label} className={`quiet-row ${collapsed&&!inDrawer?"justify-center !px-2":""}`}>
      <span aria-hidden="true" className="w-6 shrink-0 text-center text-[var(--brass)]">{icon}</span>
      {(!collapsed||inDrawer)&&<span className="min-w-0 flex-1 truncate">{label}</span>}
      {label==="Chambers"&&(!collapsed||inDrawer)&&<span className="text-[15px] font-semibold text-[var(--brass)]">109</span>}
     </Link>))}
   </nav>
   {user&&recent.length>0&&(!collapsed||inDrawer)&&(
    <section aria-label="Recent work">
     <h2 className="mb-2 text-[15px] font-semibold text-[var(--text-muted)]">Recent work</h2>
     <div className="grid gap-1">{recent.map(r=>(
      <Link key={r.kind+r.id} href={r.href} className="quiet-row !min-h-[48px]">
       <span className="min-w-0 flex-1"><span className="block truncate text-[15.5px]">{r.title}</span><span className="block text-[15px] text-[var(--text-muted)]">{r.kind}</span></span>
      </Link>))}</div>
    </section>)}
   {isAdmin&&(
    <div className="border-t border-[var(--line)] pt-4">
     <Link href="/console" title="Admin" className={`quiet-row ${collapsed&&!inDrawer?"justify-center !px-2":""}`}><span aria-hidden="true" className="w-6 shrink-0 text-center text-[var(--brass)]">⛨</span>{(!collapsed||inDrawer)&&<span>Admin</span>}</Link>
    </div>)}
   <div className={`mt-auto grid gap-4 border-t border-[var(--line)] pt-5 ${collapsed&&!inDrawer?"w-full":""}`}>
    {(!collapsed||inDrawer)&&<>
     <div>
      <p className="mb-2 text-[15px] font-semibold text-[var(--text-muted)]">Language</p>
      <div className="grid grid-cols-2 rounded-full border border-[var(--line)] p-1" role="group" aria-label="Language">
       <button type="button" onClick={()=>changeLanguage("en")} aria-pressed={language==="en"} className={`rounded-full px-3 text-[15px] font-semibold ${language==="en"?"bg-[var(--brass)] text-[var(--brass-text)]":""}`}>English</button>
       <button type="button" onClick={()=>changeLanguage("bn")} aria-pressed={language==="bn"} className={`rounded-full px-3 text-[15px] font-semibold ${language==="bn"?"bg-[var(--brass)] text-[var(--brass-text)]":""}`}>বাংলা</button>
      </div>
     </div>
     <div>
      <p className="mb-2 text-[15px] font-semibold text-[var(--text-muted)]">Appearance</p>
      <div className="grid grid-cols-3 rounded-full border border-[var(--line)] p-1" role="radiogroup" aria-label="Appearance">
       {(["dark","light","system"] as ThemePreference[]).map(id=>(
        <button key={id} type="button" role="radio" aria-checked={preference===id} onClick={()=>setPreference(id)} className={`rounded-full px-2 text-[15px] capitalize ${preference===id?"bg-[var(--surface-selected)] font-semibold":""}`}>{id}</button>))}
      </div>
     </div>
    </>}
    {user?(
     <div className="grid gap-1">
      <Link href="/settings/profile" title="Profile" className={`quiet-row ${collapsed&&!inDrawer?"justify-center !px-2":""}`}>
       {user.avatarUrl?<img src={user.avatarUrl} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover"/>:<span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--surface-selected)] text-[15px] font-semibold">{initials}</span>}
       {(!collapsed||inDrawer)&&<span className="min-w-0"><span className="block truncate text-[15.5px] font-medium">{user.fullName}</span><span className="block truncate text-[15px] text-[var(--text-muted)]">{user.email}</span></span>}
      </Link>
      <Link href="/settings" title="Settings" className={`quiet-row ${collapsed&&!inDrawer?"justify-center !px-2":""}`}><span aria-hidden="true" className="w-6 shrink-0 text-center">⚙</span>{(!collapsed||inDrawer)&&<span>Settings</span>}</Link>
      <button type="button" onClick={signOut} disabled={signingOut} className="quiet-row text-left text-[var(--risk-high-text)]"><span aria-hidden="true" className="w-6 shrink-0 text-center">↩</span>{(!collapsed||inDrawer)&&<span>{signingOut?"Signing out":"Sign out"}</span>}</button>
     </div>
    ):(!loading&&(!collapsed||inDrawer)&&(
     <div className="grid gap-2">
      <Link href="/register" className="cta-primary w-full">Get started free</Link>
      <Link href="/login" className="cta-secondary w-full">Sign in</Link>
     </div>))}
    {(!collapsed||inDrawer)&&<p className="text-[15px] leading-relaxed text-[var(--text-muted)]">Legal information, not legal advice. A qualified lawyer should review important decisions.</p>}
   </div>
  </div>
 );

 return (<>
  <header className="sticky top-0 z-40 no-print border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
   <div className="mx-auto flex min-h-[68px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-10">
    <div className="flex min-w-0 items-center gap-3">
     <button ref={menuRef} type="button" onClick={()=>setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" className={`${isApp?"lg:hidden":""} flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] px-3 text-[16px] font-medium sm:px-4`}>
      <span aria-hidden="true" className="grid gap-[5px]"><span className="block h-[2px] w-5 bg-[var(--brass)]"/><span className="block h-[2px] w-5 bg-[var(--brass)]"/><span className="block h-[2px] w-3.5 bg-[var(--brass)]"/></span><span className="hidden min-[420px]:inline">Menu</span>
     </button>
     <Link href="/" aria-label="Juris AI home" className="min-w-0 shrink"><Wordmark size="sm"/></Link>
    </div>
    <div className="flex shrink-0 items-center gap-2 sm:gap-4">
     <button type="button" onClick={e=>toggleThemeAt(e.clientX,e.clientY)} aria-label={`Switch to ${resolved==="dark"?"light":"dark"} theme`} aria-pressed={resolved==="dark"} className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-[var(--brass)] text-[19px] text-[var(--brass)]">{resolved==="dark"?"☀":"☾"}</button>
     {!loading&&!user&&<Link href="/login" className="inline-flex min-h-[48px] items-center px-2 text-[16px] font-medium hover:text-[var(--brass)]">Sign in</Link>}
     {!loading&&user&&!isApp&&<Link href="/dashboard" className="hidden min-h-[48px] items-center px-2 text-[16px] font-medium hover:text-[var(--brass)] sm:inline-flex">Open dashboard</Link>}
    </div>
   </div>
  </header>

  {isApp&&(
   <aside aria-label="App sidebar" className={`fixed bottom-0 left-0 top-[68px] z-30 hidden overflow-y-auto border-r border-[var(--line)] bg-[var(--bg-deep)] lg:block ${collapsed?"w-[76px]":"w-[340px]"}`}>
    {sidebarContent(false)}
   </aside>)}

  {open&&(
   <div className="fixed inset-0 z-50 no-print" role="dialog" aria-modal="true" aria-label="Menu">
    <div className="absolute inset-0 bg-[var(--overlay)]" onClick={close} aria-hidden="true"/>
    <div ref={panelRef} className="drawer-in absolute bottom-0 left-0 top-0 w-[min(400px,88vw)] overflow-y-auto overscroll-contain [scrollbar-width:thin] border-r border-[var(--line-strong)] bg-[var(--bg-deep)] shadow-[24px_0_64px_var(--shadow)]">
     {sidebarContent(true)}
    </div>
   </div>)}
 </>);
}
