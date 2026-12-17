import {CFG} from '../config'
const J=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return{}}}
export const gc=()=>({...CFG.gh,...J('nodgh')})
export const tok=()=>sessionStorage.getItem('nodtk')||localStorage.getItem('nodtk')||''
export const ghOn=()=>{const g=gc();return !!(g.owner&&g.repo&&tok())}
const u8=s=>btoa(unescape(encodeURIComponent(s)))
export async function gh(path,method='GET',body){const g=gc();
 const r=await fetch(`https://api.github.com/repos/${g.owner}/${g.repo}/contents/${path}`+(method==='GET'?`?ref=${encodeURIComponent(g.branch)}`:''),{method,headers:{Authorization:'Bearer '+tok(),Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body)})
 if(r.status===404&&method==='GET')return null
 if(!r.ok)throw new Error(r.status===401?'The token is not valid.':'GitHub error '+r.status+(r.status===403||r.status===404?'. Check the repository name and that the token can write to Contents.':''))
 return r.json()}
export async function put(path,b64,msg){const g=gc();const cur=await gh(path);return gh(path,'PUT',{message:msg,content:b64,branch:g.branch,...(cur?{sha:cur.sha}:{})})}
export async function pull(){const f=await gh('data/articles.json');if(!f)return null;const j=JSON.parse(decodeURIComponent(escape(atob(f.content.replace(/\n/g,'')))));return Array.isArray(j.articles)?{articles:j.articles,site:j.site}:null}
export const push=(a,s,m)=>put('data/articles.json',u8(JSON.stringify({site:s,articles:a},null,1)),m)
export async function upImg(d){if(!ghOn())return d;try{const n='uploads/'+Date.now().toString(36)+'.jpg',g=gc();await put(n,d.split(',')[1],'Add image');return `https://raw.githubusercontent.com/${g.owner}/${g.repo}/${g.branch}/${n}`}catch(e){window.dispatchEvent(new CustomEvent('toast',{detail:e.message}));return d}}
export async function loadPublic(){const g=gc();const u=g.owner?`https://raw.githubusercontent.com/${g.owner}/${g.repo}/${g.branch}/data/articles.json?v=${Math.floor(Date.now()/6e4)}`:'data/articles.json'
 try{const r=await fetch(u);if(!r.ok)return null;const j=await r.json();return Array.isArray(j.articles)?{articles:j.articles,site:j.site}:null}catch{return null}}
export const img2url=f=>new Promise(r=>{const i=new Image;i.onload=()=>{const s=Math.min(1,1200/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.82))};i.src=URL.createObjectURL(f)})
export async function hashPw(u,p){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(u+':'+p),'PBKDF2',false,['deriveBits']);const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:Uint8Array.from(atob(CFG.salt),c=>c.charCodeAt(0)),iterations:CFG.it},k,256);return btoa(String.fromCharCode(...new Uint8Array(b)))}
