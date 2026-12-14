import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import type { Project } from '../content/stories'
import { projects } from '../content/stories'
import { say } from '../content/site'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { Arrow } from '../components/Arrow'
import { Closing } from '../components/Closing'
import { PageHero } from '../components/PageHero'
import { PhotoFrame } from '../components/PhotoFrame'
import { Sources } from '../components/Sources'
import { Stats } from '../components/Stats'
import { Title } from '../components/Title'
import { NotFound } from './NotFound'

const copy = { label: say('Project', 'Aiki'), next: say('Next project', 'Aiki na gaba') }

type ProjectStoryProps = { project: Project }

const ProjectStory = ({ project }: ProjectStoryProps) => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <div ref={ref}>
      <PageHero title={project.title} lead={project.lead} label={copy.label} photo={project.hero} />
      <section className="section section--stats"><Stats items={project.facts} /></section>
      <section className="section section--flush">
        {project.sections.map(({ title, body, photo }, position) => (
          <article className="chapter" key={title.en}>
            <p className="chapter__mark">0{position + 1}</p>
            <div>
              <h2 data-reveal>{t(title)}</h2>
              <p data-reveal>{t(body)}</p>
              {photo && photo !== project.hero && <div className="chapter__photos"><PhotoFrame photo={photo} /></div>}
            </div>
          </article>
        ))}
        <Sources items={project.sources} />
      </section>
      <Link className="next-project" to={`/projects/${next.slug}`}><Title text={next.title} label={copy.next} /><Arrow /></Link>
      <Closing />
    </div>
  )
}

export const ProjectDetail = () => {
  const { slug } = useParams()
  const project = projects.find((candidate) => candidate.slug === slug)
  return project ? <ProjectStory project={project} /> : <NotFound />
}
