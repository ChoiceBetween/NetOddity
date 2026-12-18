import {createContext,useContext,useState,useEffect} from 'react'
import seed from '../data/seed.json'
import {loadPublic} from './github'
const Ctx=createContext()
export const useArticles=()=>useContext(Ctx)
export const sorted=a=>[...a].sort((x,y)=>y.date.localeCompare(x.date))
const DEF={title:'NetOddity',tagline:'Exploring internet culture, digital habits and the connected world around us.'}
export function ArticlesProvider({children}){
 const [st,setSt]=useState(()=>{try{const d=JSON.parse(localStorage.getItem('nod8')||'');if(Array.isArray(d.articles))return {articles:d.articles,site:{...DEF,...d.site}}}catch{}return {articles:seed.articles,site:DEF}})
 useEffect(()=>{loadPublic().then(d=>d&&setSt({articles:d.articles,site:{...DEF,...d.site}}))},[])
 const set=(a,s)=>{const n={articles:a,site:{...DEF,...(s||st.site)}};setSt(n);try{localStorage.setItem('nod8',JSON.stringify(n))}catch{}}
 return <Ctx.Provider value={{articles:st.articles,site:st.site,set}}>{children}</Ctx.Provider>}
