import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import type { Lang } from './content/site'
import { IS_DRAFT, ui } from './content/site'
import { LangContext, useT } from './lang'
import { ScrollTrigger } from './motion'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Join } from './pages/Join'
import { News } from './pages/News'
import { NotFound } from './pages/NotFound'
import { Parliament } from './pages/Parliament'
import { Plans } from './pages/Plans'
import { ProjectDetail } from './pages/ProjectDetail'
import { Projects } from './pages/Projects'

const Site = () => {
  const t = useT()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Positions shift once fonts settle, so measure again.
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">{t(ui.skip)}</a>
      {IS_DRAFT && <p className="draft">{t(ui.draft)}</p>}
      <Header key={`header-${pathname}`} />
      <main id="main" key={`page-${pathname}`}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="parliament" element={<Parliament />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="plans" element={<Plans />} />
          <Route path="news" element={<News />} />
          <Route path="join" element={<Join />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export const App = () => {
  const [lang, setLang] = useState<Lang>('en')
  const state = useMemo(() => ({ lang, setLang }), [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    ScrollTrigger.refresh()
  }, [lang])

  return (
    <LangContext value={state}>
      <BrowserRouter>
        <Site />
      </BrowserRouter>
    </LangContext>
  )
}
