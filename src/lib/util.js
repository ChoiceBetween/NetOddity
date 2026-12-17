export const clean=h=>{const d=new DOMParser().parseFromString(h||'','text/html');d.querySelectorAll('script,iframe,object,embed,style').forEach(n=>n.remove());d.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))n.removeAttribute(a.name)}));return d.body.innerHTML}
export const fd=i=>new Date(i).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
export const plain=h=>{const d=document.createElement('div');d.innerHTML=clean(h);return d.textContent.trim().slice(0,120)+'...'}
export const toast=t=>window.dispatchEvent(new CustomEvent('toast',{detail:t}))
export const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)
export const dl=(n,t,y)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:y}));a.download=n;a.click()}
