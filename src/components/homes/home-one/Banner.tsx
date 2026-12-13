"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "@/contexts/TranslationContext"
import { content } from "./BLockFeatureOne"
import styles from "./Banner.module.scss"

const slides = [
  ["IMG_5873", "Ciudad de México"],
  ["sergio-rodriguez-2EOHVbvum9w-unsplash", "Guadalajara"],
  ["IMG_5868", "México"],
  ["gerson-repreza-PW3tJkRkSy8-unsplash", "Cancún"],
  ["IMG_5869", "Reforma, CDMX"],
  ["IMG_5870", "México"],
  ["spencer-watson-ioy3bN5Irew-unsplash", "Caribe mexicano"],
  ["IMG_5871", "México"],
  ["IMG_5872", "México"],
]

const labels = {
  es: {
    lines: ["Inversión", "inmobiliaria", "estratégica"],
    lead: "Conectamos empresas, capital y oportunidades inmobiliarias mediante análisis de mercado, asesoría transaccional y estrategias de expansión.",
    short: "Conectamos empresas, capital y oportunidades inmobiliarias en México.",
    open: "Mostrar información", close: "Ampliar fotos", info: "Información",
    owners: "Propietarios", firms: "Empresas", play: "Reproducir", pause: "Pausar", prev: "Foto anterior", next: "Foto siguiente",
  },
  en: {
    lines: ["Strategic", "real estate", "investment"],
    lead: "We connect businesses, capital and real estate opportunities through market analysis, transaction advisory and expansion strategies.",
    short: "We connect businesses, capital and real estate opportunities in Mexico.",
    open: "Show information", close: "Expand photos", info: "Information",
    owners: "Owners", firms: "Companies", play: "Play", pause: "Pause", prev: "Previous photo", next: "Next photo",
  },
  fr: {
    lines: ["Investissement", "immobilier", "stratégique"],
    lead: "Nous rapprochons entreprises, capitaux et opportunités immobilières grâce à l’analyse de marché, au conseil en transactions et aux stratégies d’expansion.",
    short: "Nous rapprochons entreprises, capitaux et opportunités immobilières au Mexique.",
    open: "Afficher les informations", close: "Agrandir les photos", info: "Informations",
    owners: "Propriétaires", firms: "Entreprises", play: "Lecture", pause: "Pause", prev: "Photo précédente", next: "Photo suivante",
  },
}

const pad = (n: number) => String(n).padStart(2, "0")

function Gallery() {
  const { locale } = useTranslation()
  const words = labels[locale]
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(true)
  const start = useRef(0)
  const gallery = useRef<HTMLElement>(null)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPlaying(!media.matches)
    update()
    media.addEventListener("change", update)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (gallery.current) observer.observe(gallery.current)
    return () => { observer.disconnect(); media.removeEventListener("change", update) }
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % slides.length)
    }, 8500)
    return () => window.clearInterval(timer)
  }, [playing, visible])

  const step = (n: number) => {
    setPlaying(false)
    setIndex(i => (i + n + slides.length) % slides.length)
  }

  return (
    <figure className={styles.gallery} ref={gallery}
      onTouchStart={e => { start.current = e.touches[0].clientX }}
      onTouchEnd={e => { const d = e.changedTouches[0].clientX - start.current; if (Math.abs(d) > 60) step(d < 0 ? 1 : -1) }}
      onKeyDown={e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1) }}>
      {slides.map(([file], i) => {
        const distance = (i + slides.length - index) % slides.length
        if (distance > 1 && distance !== slides.length - 1) return null
        return <Image key={file} src={"/slider/" + file + ".webp"} alt="" fill priority={i === 0}
          sizes="100vw" className={styles.photo} data-active={index === i} />
      })}
      <figcaption className={styles.controls}>
        <span className={styles.place}><i className="bi bi-geo-alt" aria-hidden="true" /> {slides[index][1]}</span>
        <span className={styles.progress}>{pad(index + 1)}<span><b style={{width: ((index + 1) * 100 / slides.length) + "%"}} /></span>{pad(slides.length)}</span>
        <button type="button" className={styles.play} aria-label={playing ? words.pause : words.play} onClick={() => setPlaying(!playing)}>
          <i className={playing ? "bi bi-pause-fill" : "bi bi-play-fill"} aria-hidden="true" />
        </button>
        <button type="button" aria-label={words.prev} onClick={() => step(-1)}><i className="bi bi-arrow-left" aria-hidden="true" /></button>
        <button type="button" aria-label={words.next} onClick={() => step(1)}><i className="bi bi-arrow-right" aria-hidden="true" /></button>
      </figcaption>
    </figure>
  )
}

const IDLE_DELAY = 5000

function useIntroPanel() {
  const [open, setOpen] = useState(true)
  const panel = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = stage.current
    if (!element) return
    let timer: number | undefined
    let inView = true
    const arm = () => {
      window.clearTimeout(timer)
      if (!open || !inView || document.hidden) return
      timer = window.setTimeout(() => {
        // Never take an active link away from someone using the keyboard.
        if (!panel.current?.contains(document.activeElement)) setOpen(false)
      }, IDLE_DELAY)
    }
    const restore = () => {
      if (!document.hidden) setOpen(true)
      arm()
    }
    const onHomeLink = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (event.target instanceof Element && event.target.closest('a[href="/"]')) restore()
    }
    const observer = new IntersectionObserver(([entry]) => {
      const returning = !inView && entry.isIntersecting
      inView = entry.isIntersecting
      if (returning) restore()
      else arm()
    })
    observer.observe(element)
    const events = ['pointermove', 'pointerdown', 'pointerup', 'keydown', 'wheel', 'scroll', 'focusin', 'focusout']
    if (open) events.forEach(event => window.addEventListener(event, arm, { passive: true }))
    document.addEventListener('click', onHomeLink)
    document.addEventListener('visibilitychange', restore)
    window.addEventListener('pageshow', restore)
    window.addEventListener('popstate', restore)
    arm()
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      events.forEach(event => window.removeEventListener(event, arm))
      document.removeEventListener('click', onHomeLink)
      document.removeEventListener('visibilitychange', restore)
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('popstate', restore)
    }
  }, [open])

  return { open, setOpen, panel, stage }
}

export default function Banner() {
  const { locale } = useTranslation()
  const copy = content[locale]
  const words = labels[locale]
  const [one, two, three] = words.lines
  const { open, setOpen, panel, stage } = useIntroPanel()
  return (
    <section className={styles.hero} aria-labelledby="strategy-title" lang={locale}>
      <div className={styles.stage} data-expanded={open} ref={stage}>
        <button className={styles.panelToggle} type="button" aria-expanded={open} aria-controls="zevi-intro"
          aria-label={open ? words.close : words.open} title={open ? words.close : words.open}
          onClick={() => setOpen(value => !value)}>
          <i aria-hidden="true" className={open ? "bi bi-arrows-fullscreen" : "bi bi-layout-sidebar-inset"} />
          {!open && <span>{words.info}</span>}
        </button>
        <div id="zevi-intro" className={styles.intro} ref={panel} aria-hidden={!open}>
          <span className={styles.location}>Zona Esmeralda · Estado de México</span>
          <h1 id="strategy-title">{one} <br />{two} <br />{three}<span className="visually-hidden">{copy.title.slice(words.lines.join(" ").length)}</span><span aria-hidden="true">.</span></h1>
          <p className={styles.lead}>{words.lead}</p>
          <p className={styles.short}>{words.short}</p>
          <div className={styles.buttons}>
            <Link tabIndex={open ? undefined : -1} href="/propiedades">{copy.properties}<i className="bi bi-arrow-right" aria-hidden="true" /></Link>
            <Link tabIndex={open ? undefined : -1} href="/contact">{copy.advice}</Link>
          </div>
        </div>
        <Gallery />
      </div>
      <div className={styles.audiences}>
        <Link href="/contact">
          <svg aria-hidden="true" viewBox="0 0 48 48"><path d="M2 42h44M6 42V20L21 7l15 13v7M2 23 21 6l19 17M12 42V25h10v17M27 29h15v13M32 34v3m5-3v3M18 17h6v4h-6z"/></svg>
          <span><small>{words.owners}</small>{copy.sell}</span>
          <i className="bi bi-arrow-up-right" aria-hidden="true" />
        </Link>
        <Link href="/contact">
          <svg aria-hidden="true" viewBox="0 0 48 48"><path d="M2 43h44M7 43V17l14-5v31M21 43V6l15-4v41M36 20l7 2v21M12 22v2m4-3v2m-4 5v2m4-3v2m-4 5v2m4-3v2M26 12v2m5-3v2m-5 5v2m5-3v2m-5 5v2m5-3v2m-5 5v2m5-3v2m-5 5v7h5v-7z"/></svg>
          <span><small>{words.firms}</small>{copy.business}</span>
          <i className="bi bi-arrow-up-right" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
