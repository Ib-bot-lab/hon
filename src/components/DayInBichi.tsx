import { Link } from 'react-router'
import type { DayStop } from '../content/stories'
import { dayIntro, dayStops, dayTitle } from '../content/stories'
import { say } from '../content/site'
import { useT } from '../lang'
import { Arrow } from './Arrow'
import { Title } from './Title'

const label = say('Daily life', 'Rayuwar yau da kullum')

type RowProps = { stop: DayStop }

const Row = ({ stop }: RowProps) => {
  const t = useT()
  const tags = stop.facts.map((fact, position) => (stop.stat && position === 0 ? `${stop.stat} ${t(fact)}` : t(fact)))
  return (
    <li className="rows__item" data-reveal>
      <time>{stop.time}</time>
      <h3><Link to={stop.link}>{t(stop.title)}</Link></h3>
      <div>
        <p>{t(stop.body)}</p>
        <ul className="tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
      <Arrow />
    </li>
  )
}

export const DayInBichi = () => {
  const t = useT()
  return (
    <section className="section">
      <div className="section__head">
        <Title text={dayTitle} label={label} />
        <p data-reveal>{t(dayIntro)}</p>
      </div>
      <ol className="rows">{dayStops.map((stop) => <Row key={stop.time} stop={stop} />)}</ol>
    </section>
  )
}
