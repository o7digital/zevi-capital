"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "@/contexts/TranslationContext"
import LoginModal from "@/modals/LoginModal"
import styles from "./HeaderOne.module.scss"

const labels = {
  es: { services: "Servicios", language: "Idioma", menu: "Menú" },
  en: { services: "Services", language: "Language", menu: "Menu" },
  fr: { services: "Services", language: "Langue", menu: "Menu" },
}

export default function HeaderOne(_props: { style?: boolean }) {
  const { locale, setLocale, t } = useTranslation()
  const copy = labels[locale]
  const [show, setShow] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!show) return
    const close = (event: PointerEvent | FocusEvent) => {
      if (!header.current?.contains(event.target as Node)) setShow(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setShow(false); toggle.current?.focus() }
    }
    document.addEventListener("keydown", escape)
    document.addEventListener("pointerdown", close)
    document.addEventListener("focusin", close)
    return () => {
      document.removeEventListener("keydown", escape)
      document.removeEventListener("pointerdown", close)
      document.removeEventListener("focusin", close)
    }
  }, [show])

  return (
    <>
      <header className={styles.top} ref={header}>
        <Link className={styles.brand} href="/" aria-label={t("nav.home") + " · ZeVi Capital"} onClick={() => setShow(false)}>
          <span className={styles.towers}><Image src="/logo.png" width={100} height={81} priority alt="" /></span>
          ZeVi<span className={styles.capital}>Capital</span>
        </Link>
        <div className={styles.tools}>
          <label className={styles.language}>
            <i className="bi bi-globe2" aria-hidden="true" />{locale.toUpperCase()}<i className="bi bi-chevron-down" aria-hidden="true" />
            <select aria-label={copy.language} value={locale} onChange={event => setLocale(event.target.value as typeof locale)}>
              <option value="es">Español</option><option value="en">English</option><option value="fr">Français</option>
            </select>
          </label>
          <button className={styles.toggle} aria-expanded={show} ref={toggle} aria-controls="zevi-menu" aria-label={copy.menu} onClick={() => setShow(!show)}>
            <i className={show ? "bi bi-x-lg" : "bi bi-list"} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={copy.menu} className={styles.links} id="zevi-menu" data-open={show} onClick={() => setShow(false)}>
          <Link href="/about_us_01">{t("nav.aboutUs")}</Link>
          <Link href="/#properties">{t("property.properties")}</Link>
          <Link href="/services">{copy.services}</Link>
          <Link href="/insurance">{t("nav.insurance")}</Link>
          <Link href="/contact">{t("nav.contactUs")}</Link>
          <button className={styles.login} type="button" data-bs-toggle="modal" data-bs-target="#loginModal">
            <i className="bi bi-person" aria-hidden="true" /> {t("nav.login")}
          </button>
        </nav>
      </header>
      <LoginModal />
    </>
  )
}
