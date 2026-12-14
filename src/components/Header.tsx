import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import type { Lang } from '../content/site'
import { pages, ui } from '../content/site'
import { useLang, useT } from '../lang'

const LANGS: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'ha', label: 'Hausa' },
]
const PILL_AFTER_PX = 420

export const Header = () => {
  const { lang, setLang } = useLang()
  const t = useT()
  const [isOpen, setIsOpen] = useState(false)
  const [isStuck, setIsStuck] = useState(false)

  useEffect(() => {
    const updateStuck = () => setIsStuck(window.scrollY > PILL_AFTER_PX)
    updateStuck()
    window.addEventListener('scroll', updateStuck, { passive: true })
    return () => window.removeEventListener('scroll', updateStuck)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <header className="header" data-stuck={isStuck} data-open={isOpen}>
      <Link className="header__brand" to="/">
        <img src="/img/apc.png" alt="All Progressives Congress" width="300" height="270" />
        <span>Abba Bichi</span>
      </Link>
      <nav className="header__nav" id="site-nav" aria-label="Main">
        {pages.map(({ path, label }) => <NavLink key={path} to={path} onClick={() => setIsOpen(false)}>{t(label)}</NavLink>)}
      </nav>
      <div className="lang" role="group" aria-label="Language">
        {LANGS.map(({ id, label }) => (
          <button key={id} type="button" lang={id} aria-pressed={lang === id} onClick={() => setLang(id)}>{label}</button>
        ))}
      </div>
      <button className="header__menu" type="button" aria-expanded={isOpen} aria-controls="site-nav" onClick={() => setIsOpen(!isOpen)}>
        {t(isOpen ? ui.close : ui.menu)}
      </button>
    </header>
  )
}
