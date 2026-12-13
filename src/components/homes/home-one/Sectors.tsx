"use client"
import { createContext, useContext, useState, type ReactNode } from "react"
import { useTranslation } from "@/contexts/TranslationContext"

const paths = [
 "M2 42h44M5 42V23l13-7v7l13-7v7h4l1-16h6l1 35M13 42V31h9v11m6-11h7v5",
 "M2 43h44M5 43V17h9v26m3 0V5h14v38m3 0V17h9v26M21 11h6m-6 5h6m-6 5h6m-6 5h6m-6 5h6m-6 5h6",
 "M6 22v20h36V22M3 18 9 6h30l6 12a5.25 5.25 0 0 1-10.5 0 5.25 5.25 0 0 1-10.5 0 5.25 5.25 0 0 1-10.5 0A5.25 5.25 0 0 1 3 18ZM13.5 18 17 6m7 12V6m10.5 12L31 6M13 42V29h8v13m8-13h7v7h-7Z",
 "M16 23H7L3 42h42l-4-19h-9M24 35S13 21 13 14a11 11 0 1 1 22 0c0 7-11 21-11 21ZM28 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
 "M2 23 24 5l22 18M8 22v20h12V29h8v13h12V22L24 9Z",
 "M3 14 24 4l21 10-21 10ZM13 19 3 24l21 10 21-10-10-5M13 29 3 34l21 10 21-10-10-5"
]
const labels = {
 es:[["Industrial","Naves y parques logísticos"],["Oficinas","Espacios corporativos"],["Retail","Locales y expansión"],["Terrenos","Uso comercial, industrial y de desarrollo"],["Residencial","Propiedades premium"],["Desarrollos","Proyectos en cuenta propia o con socios"]],
 en:[["Industrial","Warehouses and logistics parks"],["Offices","Corporate spaces"],["Retail","Stores and expansion"],["Land","Commercial, industrial and development land"],["Residential","Premium properties"],["Developments","Independent and joint projects"]],
 fr:[["Industrie","Entrepôts et parcs logistiques"],["Bureaux","Espaces professionnels"],["Commerce","Locaux et expansion"],["Terrains","Commerce, industrie et aménagement"],["Résidentiel","Biens de prestige"],["Programmes","Projets propres ou en partenariat"]]
}
const patterns = [/industrial|bodega|warehouse|logistic|\bnave/,/oficina|office|corporativ/,/local|retail|comercial|commercial|tienda|shop/,/terreno|\bland\b|lote|predio|parcela/,/casa|departamento|residencial|residential|house|apartment|condo|villa|penthouse|townhouse|duplex/,/desarrollo|development|proyecto|project|preventa/]
export function inSector(index:number, type:string, title:string) {
 if(index < 0) return true
 const normalize = (s:string) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
 const kind = normalize(type)
 const text = patterns.some(re=>re.test(kind)) ? kind : normalize(title)
 if(index === 5) return patterns[5].test(text+" "+normalize(title))
 if(index !== 3 && patterns[3].test(text)) return false
 return patterns[index].test(text)
}
const SectorContext = createContext({selected:-1, select:(_index:number)=>{}})
export function SectorProvider({children}:{children:ReactNode}) {
 const [selected,select] = useState(-1)
 return <SectorContext.Provider value={{selected,select}}>{children}</SectorContext.Provider>
}
export function useSector(){
 const {locale}=useTranslation()
 const {selected,select}=useContext(SectorContext)
 return {selected,select,items:labels[locale],reset:{es:"Ver todas las propiedades",en:"View all properties",fr:"Voir tous les biens"}[locale], empty:{es:"Sin propiedades disponibles en este sector.",en:"No properties available in this sector.",fr:"Aucun bien disponible dans ce secteur."}[locale]}
}
export function Sectors(){
 const {selected,select,items}=useSector()
 return <div className="zevi-sectors">
  {items.map(([title,subtitle],i)=><a href="#properties" key={title} aria-current={selected===i ? "true":undefined} onClick={()=>select(i)}>
    <svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" aria-hidden="true"><path d={paths[i]}/></svg>
    <span>{title}</span><small>{subtitle}</small>
  </a>)}
 </div>
}
