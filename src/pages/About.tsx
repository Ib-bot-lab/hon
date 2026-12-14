import { useRef } from 'react'
import { say, sources } from '../content/site'
import { chapters } from '../content/stories'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { Closing } from '../components/Closing'
import { PageHero } from '../components/PageHero'
import { PhotoFrame } from '../components/PhotoFrame'
import { Sources } from '../components/Sources'

const copy = {
  label: say('His story', 'Tarihinsa'),
  title: say('Call him Abba Bichi.', 'Ku kira shi Abba Bichi.'),
  lead: say('Pupil, engineer, lawmaker. The story of Hon. Abubakar Kabir Abubakar.', 'Ɗalibi, injiniya, ɗan majalisa. Tarihin Hon. Abubakar Kabir Abubakar.'),
}

export const About = () => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)

  return (
    <div ref={ref}>
      <PageHero title={copy.title} lead={copy.lead} label={copy.label} hasPortrait />
      <section className="section">
        {chapters.map((chapter) => (
          <article className="chapter" key={chapter.mark}>
            <p className="chapter__mark">{chapter.mark}</p>
            <div>
              <h2 data-reveal>{t(chapter.title)}</h2>
              {chapter.body.map((paragraph) => <p key={paragraph.en} data-reveal>{t(paragraph)}</p>)}
              <div className="chapter__photos">{chapter.photos.map((photo) => <PhotoFrame key={photo.src} photo={photo} />)}</div>
            </div>
          </article>
        ))}
        <Sources items={[sources.wikipedia, sources.profile, sources.school, sources.fudma, sources.award, sources.candidate]} />
      </section>
      <Closing />
    </div>
  )
}
