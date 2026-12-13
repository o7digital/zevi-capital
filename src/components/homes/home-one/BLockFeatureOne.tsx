"use client"

import { useTranslation } from "@/contexts/TranslationContext"

export const content = {
  es: {
    eyebrow: "ZeVi Capital · Estado de México",
    title: "Inversión inmobiliaria estratégica en Zona Esmeralda y Estado de México",
    lead: "En ZeVi | Capital conectamos empresas, capital y oportunidades inmobiliarias mediante análisis de mercado, asesoría transaccional y estrategias de expansión.",
    description: "Acompañamos a empresas, propietarios e inversionistas en Zona Esmeralda, Atizapán, Naucalpan, Huixquilucan y otras zonas estratégicas del Estado de México.",
    positioning: "Consultoría inmobiliaria corporativa y asesoría para empresas e inversionistas. Acompañamos decisiones de arrendamiento, adquisición, comercialización e inversión con una visión integral del activo y del negocio.",
    advice: "Solicitar asesoría", properties: "Ver propiedades", sell: "Quiero vender o rentar mi propiedad", business: "Busco ubicación para mi empresa",
    searchTitle: "Encuentra oportunidades inmobiliarias en Zona Esmeralda",
    searchText: "Explora naves industriales, locales comerciales, oficinas, terrenos y propiedades residenciales para arrendamiento, adquisición e inversión inmobiliaria.",
    operationTitle: "Tipo de operación", locationTitle: "Ubicación", rangeTitle: "Rango de inversión",
    operations: ["Comprar propiedad", "Rentar propiedad", "Vender propiedad", "Rentar espacio industrial", "Invertir en inmueble", "Buscar terreno estratégico"],
    note: "Partimos de tu objetivo: analizamos mercado y ubicación, evaluamos alternativas, organizamos documentos y términos de negociación y coordinamos el seguimiento de la operación."
  },
  fr: {
    eyebrow: "ZeVi Capital · État de Mexico",
    title: "Investissement immobilier stratégique à Zona Esmeralda et dans l’État de Mexico",
    lead: "ZeVi | Capital relie entreprises, capitaux et opportunités immobilières grâce à l’analyse de marché, au conseil transactionnel et aux stratégies d’expansion.",
    description: "Nous accompagnons entreprises, propriétaires et investisseurs à Zona Esmeralda, Atizapán, Naucalpan, Huixquilucan et dans les zones stratégiques de l’État de Mexico.",
    positioning: "Conseil immobilier d’entreprise et accompagnement des investisseurs. Nous intervenons dans les décisions de location, d’acquisition, de commercialisation et d’investissement avec une vision globale de l’actif et de l’entreprise.",
    advice: "Demander conseil", properties: "Voir les propriétés", sell: "Je souhaite vendre ou louer mon bien", business: "Je cherche un emplacement pour mon entreprise",
    searchTitle: "Trouvez des opportunités immobilières à Zona Esmeralda",
    searchText: "Découvrez des bâtiments industriels, locaux commerciaux, bureaux, terrains et biens résidentiels pour la location, l’acquisition et l’investissement immobilier.",
    operationTitle: "Type d’opération", locationTitle: "Localisation", rangeTitle: "Budget d’investissement",
    operations: ["Acheter un bien", "Louer un bien", "Vendre un bien", "Louer un espace industriel", "Investir dans l’immobilier", "Rechercher un terrain stratégique"],
    note: "Nous partons de votre objectif : analyser le marché et l’emplacement, évaluer les options, organiser les documents et les termes de négociation, puis coordonner le suivi de l’opération."
  },
  en: {
    eyebrow: "ZeVi Capital · State of Mexico",
    title: "Strategic real estate investment in Zona Esmeralda and the State of Mexico",
    lead: "ZeVi | Capital connects businesses, capital and real estate opportunities through market analysis, transaction advisory and expansion strategies.",
    description: "We advise businesses, property owners and investors in Zona Esmeralda, Atizapán, Naucalpan, Huixquilucan and other strategic areas of the State of Mexico.",
    positioning: "Corporate real estate consulting and advisory for businesses and investors. We support leasing, acquisition, marketing and investment decisions with an integrated view of the asset and the business.",
    advice: "Request advice", properties: "View properties", sell: "I want to sell or lease my property", business: "I need a location for my business",
    searchTitle: "Find real estate opportunities in Zona Esmeralda",
    searchText: "Explore industrial buildings, retail spaces, offices, land and residential properties for leasing, acquisition and real estate investment.",
    operationTitle: "Transaction type", locationTitle: "Location", rangeTitle: "Investment range",
    operations: ["Buy a property", "Rent a property", "Sell a property", "Lease industrial space", "Invest in real estate", "Find strategic land"],
    note: "We begin with your objective: analyze the market and location, assess alternatives, organize documents and negotiation terms, then coordinate transaction follow-up."
  }
}

const locations = ["Zona Esmeralda", "Atizapán de Zaragoza", "Naucalpan", "Huixquilucan", "Tlalnepantla", "Estado de México", "Ciudad de México", "Querétaro", "Bajío"]
const ranges = ["$2,000,000 - $5,000,000 MXN", "$5,000,000 - $10,000,000 MXN", "$10,000,000 - $30,000,000 MXN", "+$30,000,000 MXN"]

const BLockFeatureOne = () => {
  const { locale } = useTranslation()
  const copy = content[locale]

  return (
    <section className="strategy-home" aria-labelledby="strategy-search">
      <div className="strategy-home__intro">
        <h2 lang="en">Where vision meets strategy.</h2>
        <div className="strategy-home__copy">
          <p>{copy.description}</p>
          <p>{copy.positioning}</p>
        </div>
      </div>
      <div className="strategy-home__search">
        <div className="strategy-home__search-head">
          <h2 id="strategy-search">{copy.searchTitle}</h2>
          <p>{copy.searchText}</p>
        </div>
        <div className="strategy-home__columns">
          <div><h3>{copy.operationTitle}</h3><ul>{copy.operations.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>{copy.locationTitle}</h3><ul className="two-columns">{locations.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>{copy.rangeTitle}</h3><ul>{ranges.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <p className="strategy-home__note">{copy.note}</p>
      </div>
    </section>
  )
}
export default BLockFeatureOne
