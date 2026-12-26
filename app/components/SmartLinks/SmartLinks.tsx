"use client";
import {useEffect,useRef,useState,type MouseEvent} from "react";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {artistMusic,artistSocials,releaseMusic,release,type Platform} from "./data";
import {Arrow,Icon,ShareIcon} from "./Icons";
import s from "./smartlinks.module.css";
import {useLanguage} from "../LanguageContext";

type Lang = "en" | "uk";
const dictionary = {
 en:{official:"Official links",latest:"Latest release",home:"Official website",all:"All links",listen:"Listen now",choose:"Choose your platform",stream:"Music platforms",social:"Socials & updates",contact:"Press & collaborations",share:"Copy link",copied:"Link copied",fail:"Could not copy. Select the address in your browser.",brand:"Independent Ukrainian producer",tag:"The sound always returns.",out:"OUT NOW",available:"Available on these platforms",back:"All artist links",follow:"Follow the story",mail:"Email Evelasting",language:"Language"},
 uk:{official:"Офіційні посилання",latest:"Останній реліз",home:"Офіційний сайт",all:"Усі посилання",listen:"Слухати зараз",choose:"Обери свою платформу",stream:"Музичні платформи",social:"Соцмережі та новини",contact:"Преса та співпраця",share:"Копіювати посилання",copied:"Посилання скопійовано",fail:"Не вдалося скопіювати. Скопіюй адресу браузера.",brand:"Незалежний український продюсер",tag:"Звук завжди повертається.",out:"ВЖЕ ДОСТУПНО",available:"Доступно на цих платформах",back:"Усі посилання артиста",follow:"Стеж за історією",mail:"Написати Evelasting",language:"Мова"}
} as const;

function PlatformRow({p,lang,releasePage=false}:{p:Platform;lang:Lang;releasePage?:boolean}) {
 return <a className={s.row} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={p.name+" — "+p.detail[lang]}>
  <span className={s.platformIcon}><Icon id={p.id}/></span>
  <span className={s.platformText}><strong>{p.name}</strong><small>{p.detail[lang]}</small></span>
  {releasePage?<span className={s.play}>{dictionary[lang].listen}<Arrow/></span>:<span className={s.rowArrow}><Arrow diagonal/></span>}
 </a>
}

export default function SmartLinks({mode,embedded=false}:{mode:"artist"|"release";embedded?:boolean}){
 const {language:lang}=useLanguage();
 const [embeddedView,setEmbeddedView]=useState<"artist"|"release">(mode);
 const [status,setStatus] = useState<"idle"|"copied"|"failed">("idle");
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const artistHero=useRef<HTMLElement|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 const t=dictionary[lang];
 const pathname=usePathname();
 const isRelease=embedded?embeddedView==="release":pathname?pathname.startsWith(release.path):mode==="release";
 useEffect(()=>{if(!embedded)document.title=isRelease?"I NEVER DIED | Evelasting":"Evelasting | Official Links"},[isRelease,embedded]);
 function switchView(event:MouseEvent<HTMLAnchorElement>,next:"artist"|"release"){
   if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   if(embedded){
     setEmbeddedView(next);setStatus("idle");
     document.getElementById("contact")?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
     return;
   }
   const target=next==="release"?release.path:"/links";
   if(window.location.pathname.replace(/\/$/,"")===target)return;
   window.history.pushState(null,"",target);
   window.scrollTo({top:0,behavior:"instant"});
   setStatus("idle");
 }
 useEffect(()=>{
   const el=artistHero.current;
   if(isRelease||!el||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   let frame=0;
   let start=0;
   let height=0;
   let near=true;
   const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
   const render=()=>{
      frame=0;
      const scroll=window.scrollY;
      const displacement=clamp(scroll-start,0,height);
      const progress=clamp(displacement/(height*0.72),0,1);
      const stretch=clamp(-scroll/500,0,0.12);
      el.style.setProperty("--portrait-shift", displacement*.32+"px");
      el.style.setProperty("--portrait-scale", String(1+stretch+progress*.04));
      el.style.setProperty("--portrait-opacity", String(1-progress*.87));
      el.style.setProperty("--portrait-blur", progress*9+"px");
      el.style.setProperty("--logo-shift",displacement*.13+"px");
      el.style.setProperty("--logo-opacity","1");
   };
   const update=()=>{if(near&&!frame)frame=requestAnimationFrame(render)};
   const measure=()=>{const r=el.getBoundingClientRect();height=Math.max(r.height,1);start=Math.max(0,r.top+window.scrollY-160);update()};
   measure();
   const observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(([entry])=>{near=entry.isIntersecting;if(near)measure()},{rootMargin:"160px"}):null;
   observer?.observe(el);window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",measure,{passive:true});
   return()=>{observer?.disconnect();window.removeEventListener("scroll",update);window.removeEventListener("resize",measure);if(frame)cancelAnimationFrame(frame)};
 },[isRelease]);
 async function copyLink(){
   if(timer.current)clearTimeout(timer.current);
   try { await navigator.clipboard.writeText(window.location.origin+(isRelease?release.path:"/links"));setStatus("copied"); }
   catch { setStatus("failed"); }
   timer.current=setTimeout(()=>setStatus("idle"),3500);
 }
 const TitleTag=embedded?"h2":"h1";
 return <div className={embedded?s.shell+" "+s.embedded:s.shell+" "+s.standalone}>
  <div id={embedded?"smartlinks-content":undefined} className={s.main}>
    <nav className={s.tabs} data-active={isRelease?"release":"artist"} aria-label={t.official}>
      <Link aria-current={!isRelease?"page":undefined} href="/links" onClick={e=>switchView(e,"artist")}>{t.all}</Link>
      <Link aria-current={isRelease?"page":undefined} href={release.path} onClick={e=>switchView(e,"release")}>{t.latest}</Link>
    </nav>
    {isRelease?
    <div key="release" className={s.releaseLayout}>
     <section className={s.artPanel} aria-label={release.title}>
       <div className={s.coverFrame}>
         <Image src={release.cover} alt="I NEVER DIED cover art" width={1200} height={1200} sizes="(max-width: 700px) 90vw, 410px" priority={!embedded} className={s.cover}/>
         <span className={s.coverBadge}><i/>{t.out}</span>
       </div>
       <div className={s.releaseInfo}>
         <p className={s.kicker}>EVELASTING / SINGLE / 2026</p>
         <TitleTag>I NEVER DIED</TitleTag>
         <p className={s.subline}>Industrial&nbsp; · &nbsp;174 BPM</p>
       </div>
     </section>
     <section className={s.choosePanel}>
       <div className={s.sectionHead}><p className={s.kicker}>01 / STREAM</p><h2>{t.choose}</h2><p>{t.available}</p></div>
       <div className={s.stack}>{releaseMusic.map(p=><PlatformRow key={p.id} p={p} lang={lang} releasePage/>)}</div>
       <button className={s.copy} type="button" onClick={copyLink}><ShareIcon/>{status==="copied"?t.copied:t.share}</button>
       <span className={s.announce} role="status">{status==="failed"?t.fail:status==="copied"?t.copied:""}</span>
       <Link className={s.back} href="/links" onClick={e=>switchView(e,"artist")}>{t.back}<Arrow/></Link>
     </section>
    </div>
    :
    <div key="artist" className={s.artistLayout}>
      <section className={s.artistPanel}>
       <section ref={artistHero} className={s.artistHero} aria-label="Evelasting">
         <div className={s.portraitLayer}><Image src="/smartlinks/avatar-transparent.png" alt="" width={1489} height={1522} unoptimized sizes="(max-width:740px) 90vw, 430px" priority={!embedded}/></div>
         <TitleTag className={s.heroLogo}><Image src="/evelasting-logo.png" alt="Evelasting" width={400} height={142} unoptimized sizes="(max-width:740px) 80vw, 340px" priority={!embedded} /></TitleTag>
       </section>
       <Link className={s.feature} href={release.path} onClick={e=>switchView(e,"release")}>
        <Image src={release.cover} alt="I NEVER DIED cover art" width={100} height={100} />
        <span><small>{t.latest}</small><strong>{release.title}</strong><span>{t.listen}</span></span><Arrow/>
       </Link>
       <button className={s.copy} type="button" onClick={copyLink}><ShareIcon/>{status==="copied"?t.copied:t.share}</button>
       <span className={s.announce} role="status">{status==="failed"?t.fail:status==="copied"?t.copied:""}</span>
      </section>
      <div className={s.artistLinks}>
        <section>
         <div className={s.sectionHead}><p className={s.kicker}>01 / LISTEN</p><h2>{t.stream}</h2></div>
         <div className={s.stack}>{artistMusic.map(p=><PlatformRow key={p.id} p={p} lang={lang}/>)}</div>
        </section>
        <section className={s.socialSection}>
         <div className={s.sectionHead}><p className={s.kicker}>02 / CONNECT</p><h2>{t.social}</h2></div>
         <div className={s.stack}>{artistSocials.map(p=><PlatformRow key={p.id} p={p} lang={lang}/>)}</div>
         <a className={s.mail} href="mailto:deniszaitsev536@gmail.com"><Icon id="mail"/><span><strong>{t.contact}</strong><small>{t.mail}</small></span><Arrow diagonal/></a>
        </section>
      </div>
    </div>}
  </div>
 </div>;
}
