import { useRef } from 'react'
import { say, sources } from '../content/site'
import { plans } from '../content/stories'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { Closing } from '../components/Closing'
import { PageHero } from '../components/PageHero'
import { Sources } from '../components/Sources'

const copy = {
  label: say('Plans', 'Shirye-shirye'),
  title: say('What comes next.', 'Abin da ke tafe.'),
  lead: say('Six things in progress, and where each one stands.', 'Abubuwa shida da ake yi, da inda kowanne ya tsaya.'),
}

export const Plans = () => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)

  return (
    <div ref={ref}>
      <PageHero title={copy.title} lead={copy.lead} label={copy.label} />
      <section className="section">
        <ol className="tiles tiles--three">
          {plans.map(({ title, body, status }, position) => (
            <li className="tile" key={title.en} data-reveal>
              <span className="tile__number">0{position + 1}</span>
              <h2>{t(title)}</h2>
              <p>{t(body)}</p>
              <span className="status">{t(status)}</span>
            </li>
          ))}
        </ol>
        <Sources items={[sources.hospital, sources.clinics, sources.school, sources.fagolo, sources.scholars]} />
      </section>
      <Closing />
    </div>
  )
}
