import { useRef } from 'react'
import { say } from '../content/site'
import { usePageMotion } from '../motion'
import { Closing } from '../components/Closing'
import { DayInBichi } from '../components/DayInBichi'
import { PageHero } from '../components/PageHero'
import { ProjectStack } from '../components/ProjectStack'

const copy = {
  label: say('Projects', 'Ayyuka'),
  title: say('What’s been built', 'Abin da aka gina'),
  lead: say('Schools, clinics, roads and farm machinery across Bichi.', 'Makarantu, asibitoci, hanyoyi da injinan noma a faɗin Bichi.'),
}

export const Projects = () => {
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)

  return (
    <div ref={ref}>
      <PageHero title={copy.title} lead={copy.lead} label={copy.label} />
      <section className="section"><ProjectStack /></section>
      <DayInBichi />
      <Closing />
    </div>
  )
}
