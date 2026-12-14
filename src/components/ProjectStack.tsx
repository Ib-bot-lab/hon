import { Link } from 'react-router'
import type { Project } from '../content/stories'
import { projects } from '../content/stories'
import { useT } from '../lang'
import { Arrow } from './Arrow'
import { Motif } from './Motif'

type CardProps = { project: Project; position: number }

const Card = ({ project, position }: CardProps) => {
  const t = useT()
  const [headline] = project.facts
  return (
    <li className="stack__card">
      <article className="stack__inner">
        <div className="stack__text">
          <span className="stack__number">0{position + 1}</span>
          <h3><Link to={`/projects/${project.slug}`}>{t(project.title)}</Link></h3>
          <p>{t(project.lead)}</p>
          <ul className="tags">{project.facts.map(({ value, label }) => <li key={value}>{value} {t(label)}</li>)}</ul>
          <Arrow />
        </div>
        <div className="stack__media">
          {project.hero
            ? <img src={project.hero.src} alt={t(project.hero.caption)} width={project.hero.width} height={project.hero.height} loading="lazy" />
            : <p className="stack__figure"><Motif /><strong>{headline.value}</strong><span>{t(headline.label)}</span></p>}
        </div>
      </article>
    </li>
  )
}

export const ProjectStack = () => (
  <ol className="stack">{projects.map((project, position) => <Card key={project.slug} project={project} position={position} />)}</ol>
)
