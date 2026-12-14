import { useRef } from 'react'
import { Link } from 'react-router'
import { articles } from '../content/media'
import { say } from '../content/site'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { Arrow } from '../components/Arrow'
import { ArticleCard } from '../components/ArticleCard'
import { Closing } from '../components/Closing'
import { DayInBichi } from '../components/DayInBichi'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Marquee } from '../components/Marquee'
import { PhotoBand } from '../components/PhotoBand'
import { ProjectStack } from '../components/ProjectStack'
import { Stats } from '../components/Stats'
import { Title } from '../components/Title'

const copy = {
  workLabel: say('His record', 'Ayyukansa'),
  work: say('What’s been built', 'Abin da aka gina'),
  allWork: say('All projects', 'Duka ayyuka'),
  newsLabel: say('In the news', 'A jaridu'),
  news: say('Latest from Bichi', 'Labarai daga Bichi'),
  allNews: say('All news and photos', 'Duka labarai da hotuna'),
}

const THEMES = [say('Education', 'Ilimi'), say('Health', 'Lafiya'), say('Roads', 'Hanyoyi'), say('Power', 'Wuta'), say('Water', 'Ruwa'), say('Farming', 'Noma'), say('Transport', 'Sufuri')]

const FIGURES = [
  { value: '500', label: say('teachers employed', 'malaman da aka ɗauka') },
  { value: '120', label: say('health workers', 'ma’aikatan lafiya') },
  { value: '59', label: say('Master’s scholars sent abroad', 'ɗaliban Masters a waje') },
  { value: '13', label: say('campus buses', 'bas na makarantu') },
]

export const Home = () => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)

  return (
    <div ref={ref}>
      <Hero />
      <Intro />
      <Marquee items={THEMES} tone="green" />
      <DayInBichi />
      <section className="section section--tint">
        <div className="section__head">
          <Title text={copy.work} label={copy.workLabel} />
          <Link className="pill" to="/projects" data-reveal>{t(copy.allWork)}<Arrow /></Link>
        </div>
        <ProjectStack />
      </section>
      <section className="section"><Stats items={FIGURES} /></section>
      <PhotoBand />
      <section className="section">
        <div className="section__head">
          <Title text={copy.news} label={copy.newsLabel} />
          <Link className="pill" to="/news" data-reveal>{t(copy.allNews)}<Arrow /></Link>
        </div>
        <div className="cards">{articles.slice(0, 3).map((article) => <ArticleCard key={article.date} article={article} />)}</div>
      </section>
      <Closing />
    </div>
  )
}
