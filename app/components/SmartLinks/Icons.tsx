import type { PlatformId } from "./data";
export function Arrow({diagonal=false}:{diagonal?:boolean}){return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{diagonal?<><path d="M7 17 17 7M7 7h10v10"/></>:<><path d="M4 12h15m-6-6 6 6-6 6"/></>}</svg>}
export function ShareIcon(){return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M5 12v8h14v-8"/></svg>}
export function Icon({id}:{id:PlatformId}){
 const base={viewBox:"0 0 24 24",width:24,height:24,"aria-hidden":true as const};
 switch(id){
 case "spotify": return <svg {...base}><circle cx="12" cy="12" r="11" fill="#1ed760"/><g fill="none" stroke="#07130a" strokeLinecap="round"><path strokeWidth="1.8" d="M5.5 9c4.3-1.6 9.2-1.3 13 1"/><path strokeWidth="1.5" d="M6.5 12.5c3.5-1.3 7.5-1 10.8.8"/><path strokeWidth="1.3" d="M7.5 15.8c2.8-.9 6-.6 8.6.7"/></g></svg>;
 case "apple": return <svg {...base}><rect width="22" height="22" x="1" y="1" rx="5" fill="#fa355e"/><path fill="#fff" d="M16.8 5v10a3 3 0 1 1-1.6-2.65V8.6l-4.9 1.1v7a3 3 0 1 1-1.6-2.65V7z"/></svg>;
 case "soundcloud": return <svg {...base} fill="#ff6d25"><path d="M2 13h1v5H2zm2-2h1v7H4zm2-2h1v9H6zm2-1h1v10H8zm2 0h1v10h-1zm2 1a6 6 0 0 1 11 5.2 3.8 3.8 0 0 1-3.8 3.8H12z"/></svg>;
 case "youtube": return <svg {...base}><rect x="1" y="4.3" width="22" height="15.4" rx="4.5" fill="#ff3237"/><path fill="#fff" d="m10 8.4 6 3.6-6 3.6z"/></svg>;
 case "deezer": return <svg {...base} fill="#b289ff"><path d="M2 14h4v5H2zm5-5h4v10H7zm5 3h4v7h-4zm5-7h4v14h-4z"/></svg>;
 case "tiktok": return <svg {...base}><path d="M14.4 3v13.2a5.1 5.1 0 1 1-5.3-5.1v3.1a2 2 0 1 0 2.2 2V3z" fill="#20d9df" transform="translate(-.6,.5)"/><path d="M14.7 3c.4 3 2 4.3 5.1 4.5v3.1a8.3 8.3 0 0 1-5.1-1.8v7.4a5.1 5.1 0 1 1-5.4-5.1v3.1a2 2 0 1 0 2.2 2V3z" fill="#fff"/><path d="M19.8 7.9v2.7a9 9 0 0 1-3-.8" stroke="#ff5068" fill="none" strokeWidth=".8"/></svg>;
 case "instagram": return <svg {...base} fill="none" stroke="#ff72b1" strokeWidth="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.8"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.6" cy="6.5" r="1" fill="#ff72b1" stroke="none"/></svg>;
 case "telegram": return <svg {...base}><circle cx="12" cy="12" r="11" fill="#38bdf8"/><path fill="white" d="m5 11 13.4-5c.6-.2 1 .2.8.8l-2.3 11c-.1.6-.5.8-1 .4l-3.7-2.8-1.8 1.8c-.2.2-.4.3-.6.3l.3-4 7.2-6.1-8.5 5.1-3.5-1.1c-.6-.2-.6-.6.2-.9z"/></svg>;
 case "mail": return <svg {...base} fill="none" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m2 6 10 7L22 6"/></svg>;
 }
}
