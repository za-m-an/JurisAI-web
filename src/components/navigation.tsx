/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme, ThemePreference } from "@/components/theme-provider";
import Wordmark from "@/components/wordmark";
import { AnalyzerMark, CopilotMark, RowMark } from "@/components/marks";

interface UserProfile { id:string; email:string; fullName:string; role:"common"|"business"|"lawyer"|"admin"; organisation:string|null; region?:"BD"|"US"|"EU"; language?:"en"|"bn"; avatarUrl?:string|null; subscriptionTier?:string; }
interface Recent { id:string; title:string; href:string; kind:string; at:number; }

export default function Navigation(){
 const pathname=usePathname(); const router=useRouter();
 const {preference,resolved,setPreference,toggleThemeAt}=useTheme();
 const [user,setUser]=useState<UserProfile|null>(null);
 const [open,setOpen]=useState(false); const [signingOut,setSigningOut]=useState(false);
 const [loading,setLoading]=useState(true); const [recent,setRecent]=useState<Recent[]>([]);
 const menuRef=useRef<HTMLButtonElement>(null); const closeRef=useRef<HTMLButtonElement>(null); const panelRef=useRef<HTMLDivElement>(null); const recentRef=useRef<HTMLDivElement>(null);
 const [recentFade,setRecentFade]=useState({top:false,bottom:false});
 const measureRecent=useCallback(()=>{ const el=recentRef.current; if(!el){setRecentFade({top:false,bottom:false});return;}
  setRecentFade({top:el.scrollTop>4,bottom:el.scrollTop+el.clientHeight<el.scrollHeight-4}); },[]);
 const isConsole=pathname.startsWith("/console");
 const isApp=["/dashboard","/chat","/analyze","/analyses","/lawyers","/settings"].some(p=>pathname===p||pathname.startsWith(p+"/"));

 useEffect(()=>{ if(isConsole){setLoading(false);return;} let a=true;
  fetch("/api/auth/me").then(r=>r.ok?r.json():null).then(async d=>{ if(!a)return; const u=d?.user||null; setUser(u);
   if(u){ try{ const [an,cv]=await Promise.all([fetch("/api/analyses"),fetch("/api/conversations")]);
    const items:Recent[]=[];
    if(an.ok){const j=await an.json(); (j.analyses||[]).filter((x:any)=>x.hasReport).slice(0,25).forEach((x:any)=>items.push({id:x.id,title:x.docName,href:`/analyses/${x.id}`,kind:"Analysis",at:Date.parse(x.createdAt||x.finishedAt||"")||0}));}
    if(cv.ok){const j=await cv.json(); (j.conversations||[]).slice(0,25).forEach((x:any)=>items.push({id:x.id,title:x.title,href:`/chat/${x.id}`,kind:"Copilot",at:Date.parse(x.updatedAt||x.createdAt||"")||0}));}
    items.sort((x,y)=>y.at-x.at);
    if(a) setRecent(items.slice(0,40));
   }catch{} }
  }).catch(()=>{if(a)setUser(null)}).finally(()=>{if(a)setLoading(false)});
  return ()=>{a=false}; },[pathname,isConsole]);

 useEffect(()=>{document.documentElement.lang="en";},[]);
 const close=useCallback(()=>{setOpen(false);menuRef.current?.focus();},[]);
 useEffect(()=>{ if(!open)return; closeRef.current?.focus(); const prev=document.body.style.overflow; document.body.style.overflow="hidden";
  const onKey=(e:KeyboardEvent)=>{ if(e.key==="Escape")close();
   if(e.key==="Tab"&&panelRef.current){const f=panelRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]'); if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}};
  document.addEventListener("keydown",onKey); return ()=>{document.body.style.overflow=prev;document.removeEventListener("keydown",onKey);};
 },[open,close]);
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{ if(!open)return; const t=requestAnimationFrame(measureRecent); window.addEventListener("resize",measureRecent);
  return ()=>{cancelAnimationFrame(t);window.removeEventListener("resize",measureRecent);}; },[open,recent,measureRecent]);
 async function signOut(){ if(signingOut)return; setSigningOut(true); try{await fetch("/api/auth/logout",{method:"POST"})}catch{} setUser(null);setOpen(false);router.push("/login"); }
 if(isConsole) return null;
 const isAdmin=user?.role==="admin";
 const initials=user?.fullName?user.fullName.split(" ").map(p=>p[0]).slice(0,2).join("").toUpperCase():"U";
 const active=(href:string)=>pathname===href||pathname.startsWith(href+"/")||(href==="/analyze"&&pathname.startsWith("/analyses"));

 const drawerContent=()=>(
  <div className="flex h-full min-h-0 flex-col gap-3 p-5 sm:p-6">
   <div className="flex shrink-0 items-center gap-3 justify-between">
    <Link href="/" aria-label="Juris AI home" className="min-w-0"><Wordmark size="sm"/></Link>
    <button ref={closeRef} type="button" onClick={close} aria-label="Close menu" className="shrink-0 rounded-full border border-[var(--line)] px-4 text-[15px]">Close</button>
   </div>
   <p className="shrink-0 text-[16px] font-medium [@media(max-height:920px)]:hidden">What do you need today?</p>
   <Link href="/dashboard" data-active={active("/dashboard")||undefined} className="quiet-row shrink-0 [@media(max-height:760px)]:!min-h-[40px] border border-[var(--line)] bg-[var(--surface)]"><span aria-hidden="true" className="grid w-6 shrink-0 place-items-center text-[var(--brass)]"><RowMark kind="dashboard" /></span><span className="min-w-0 flex-1">Dashboard</span></Link>
   <nav aria-label="Main tools" className="grid shrink-0 gap-3">
    <Link href="/analyze" aria-current={active("/analyze")?"page":undefined} title="Document Analyzer" className={`door-card !p-3 ${active("/analyze")?"door-filled":""}`}>
     <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-current"><AnalyzerMark className="h-7 w-7" /></span>
     <span className="min-w-0"><span className="block text-[17px] font-semibold leading-snug">Document Analyzer</span><span className="mt-1 block text-[15px] leading-snug opacity-90 [@media(max-height:920px)]:hidden">Check a contract clause by clause</span></span>
    </Link>
    <Link href="/chat" aria-current={active("/chat")?"page":undefined} title="Legal Copilot" className={`door-card !p-3 ${active("/chat")?"door-filled":""}`}>
     <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--brass)] text-[var(--text)]"><CopilotMark className="h-7 w-7" /></span>
     <span className="min-w-0"><span className="block text-[17px] font-semibold leading-snug">Legal Copilot</span><span className="mt-1 block text-[15px] leading-snug text-[var(--text-muted)] [@media(max-height:920px)]:hidden">Ask a legal question in plain words</span></span>
    </Link>
   </nav>
   <nav aria-label="Workspace" className="grid shrink-0 gap-1">
    {([["/lawyers","Law Firms","firms"],["/lawyers","Chambers","chambers"]] as const).map(([href,label,icon],i)=>(
     <Link key={label} href={href} data-active={i<1?active(href):undefined} title={label} className="quiet-row [@media(max-height:760px)]:!min-h-[40px]">
      <span aria-hidden="true" className="grid w-6 shrink-0 place-items-center text-[var(--brass)]"><RowMark kind={icon} /></span>
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {label==="Chambers"&&<span className="text-[15px] font-semibold text-[var(--brass)]">109</span>}
     </Link>))}
   </nav>
   {user&&(
    <section aria-label="Recent work" className="flex min-h-[120px] flex-1 flex-col">
     <div className="mb-2 flex shrink-0 items-baseline justify-between gap-3">
      <h2 className="text-[15px] font-semibold text-[var(--text-muted)]">Recent work</h2>
      {recent.length>0&&<span className="text-[14px] text-[var(--text-muted)]">{recent.length} chats and analyses</span>}
     </div>
     {recent.length===0?(
      <p className="rounded-xl border border-[var(--line)] px-3 py-3 text-[15px] leading-snug text-[var(--text-muted)]">No recent chats or analyses yet. Your work will appear here.</p>
     ):(
      <div className="relative min-h-0 flex-1">
       <div ref={recentRef} onScroll={measureRecent} tabIndex={0} role="region" aria-label="Recent chats and analyses, scrollable"
        className="recent-scroll grid h-full content-start gap-1 overflow-y-auto overscroll-contain pr-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)]">
        {recent.map(r=>(
         <Link key={r.kind+r.id} href={r.href} className="quiet-row !min-h-[48px]">
          <span aria-hidden="true" className="grid w-6 shrink-0 place-items-center text-[var(--brass)]">{r.kind==="Analysis"?<AnalyzerMark className="h-5 w-5"/>:<CopilotMark className="h-5 w-5"/>}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-[15.5px]">{r.title}</span>
          <span className="block text-[14px] text-[var(--text-muted)]">{r.kind}{r.at?` · ${new Date(r.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}`:""}</span></span>
         </Link>))}
       </div>
       {recentFade.top&&<div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[var(--bg-deep)] to-transparent"/>}
       {recentFade.bottom&&<div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[var(--bg-deep)] to-transparent"/>}
      </div>)}
    </section>)}
   {isAdmin&&(
    <div className="shrink-0 border-t border-[var(--line)] pt-3">
     <Link href="/console" title="Admin" className="quiet-row"><span aria-hidden="true" className="grid w-6 shrink-0 place-items-center text-[var(--brass)]"><RowMark kind="admin" /></span><span>Admin</span></Link>
    </div>)}
   <div className="mt-auto grid shrink-0 gap-3 border-t border-[var(--line)] pt-4">
    <div className="flex items-center gap-3 [@media(max-height:760px)]:hidden">
      <p className="shrink-0 text-[15px] font-semibold text-[var(--text-muted)]">Appearance</p>
      <div className="grid flex-1 grid-cols-3 rounded-full border border-[var(--line)] p-1" role="radiogroup" aria-label="Appearance">
       {(["dark","light","system"] as ThemePreference[]).map(id=>(
        <button key={id} type="button" role="radio" aria-checked={preference===id} onClick={()=>setPreference(id)} className={`!min-h-[40px] rounded-full px-2 text-[15px] capitalize ${preference===id?"bg-[var(--surface-selected)] font-semibold":""}`}>{id}</button>))}
      </div>
    </div>
    {user?(
     <div className="grid gap-1">
      <Link href="/settings/profile" title="Profile" className="quiet-row">
       {user.avatarUrl?<img src={user.avatarUrl} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover"/>:<span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--surface-selected)] text-[15px] font-semibold">{initials}</span>}
       <span className="min-w-0"><span className="block truncate text-[15.5px] font-medium">{user.fullName}</span><span className="block truncate text-[15px] text-[var(--text-muted)]">{user.email}</span></span>
      </Link>
      <div className="grid grid-cols-2 gap-1">
       <Link href="/settings" title="Settings" className="quiet-row"><span aria-hidden="true" className="grid w-6 shrink-0 place-items-center text-[var(--brass)]"><RowMark kind="settings" /></span><span>Settings</span></Link>
       <button type="button" onClick={signOut} disabled={signingOut} className="quiet-row text-left text-[var(--risk-high-text)]"><span aria-hidden="true" className="grid w-6 shrink-0 place-items-center"><RowMark kind="signout" /></span><span>{signingOut?"Signing out":"Sign out"}</span></button>
      </div>
     </div>
    ):(!loading&&(
     <div className="grid gap-2">
      <Link href="/register" className="cta-primary w-full">Get started free</Link>
      {pathname!=="/login"&&<Link href="/login" className="cta-secondary w-full">Sign in</Link>}
     </div>))}
    <p className="text-[15px] leading-relaxed text-[var(--text-muted)] [@media(max-height:980px)]:hidden">Legal information, not legal advice. A qualified lawyer should review important decisions.</p>
   </div>
  </div>
 );

 return (<>
  <header className={`sticky top-0 z-40 no-print ${isApp?"bg-transparent":"border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur"}`}>
   <div className="mx-auto flex min-h-[60px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
    <div className="flex min-w-0 items-center gap-3">
     <button ref={menuRef} type="button" onClick={()=>setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" className="flex min-h-[48px] shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)]/95 px-3 text-[15px] font-medium shadow-[0_8px_28px_var(--shadow)] sm:px-4">
      <span aria-hidden="true" className="grid gap-[5px]"><span className="block h-[2px] w-5 bg-[var(--brass)]"/><span className="block h-[2px] w-5 bg-[var(--brass)]"/><span className="block h-[2px] w-3.5 bg-[var(--brass)]"/></span><span className="hidden min-[420px]:inline">Menu</span>
     </button>
     <Link href="/" aria-label="Juris AI home" className="min-w-0 shrink"><Wordmark size="sm"/></Link>
    </div>
    <div className="flex shrink-0 items-center gap-2 sm:gap-4">
     <button type="button" onClick={e=>toggleThemeAt(e.clientX,e.clientY)} aria-label={`Switch to ${resolved==="dark"?"light":"dark"} theme`} aria-pressed={resolved==="dark"} className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-[var(--brass)] bg-[var(--surface)]/95 text-[18px] text-[var(--brass)] shadow-[0_8px_28px_var(--shadow)]">{resolved==="dark"?"☀":"☾"}</button>
     {!loading&&!user&&pathname!=="/login"&&<Link href="/login" className="inline-flex min-h-[48px] items-center px-2 text-[16px] font-medium hover:text-[var(--brass)]">Sign in</Link>}
     {!loading&&user&&<Link href="/settings/profile" aria-label="Profile" title="Profile" className="ml-1 shrink-0">{user.avatarUrl?<img src={user.avatarUrl} alt="" className="h-11 w-11 rounded-full object-cover"/>:<span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-[var(--surface-selected)] text-[15px] font-semibold">{initials}</span>}</Link>}
    </div>
   </div>
  </header>

  {open&&(
   <div className="fixed inset-0 z-50 no-print" role="dialog" aria-modal="true" aria-label="Menu">
    <div className="absolute inset-0 bg-[var(--overlay)]" onClick={close} aria-hidden="true"/>
    <div ref={panelRef} className="drawer-in absolute bottom-0 left-0 top-0 h-[100dvh] w-[min(400px,88vw)] overflow-hidden border-r border-[var(--line-strong)] bg-[var(--bg-deep)] shadow-[24px_0_64px_var(--shadow)]">
     {drawerContent()}
    </div>
   </div>)}
 </>);
}
