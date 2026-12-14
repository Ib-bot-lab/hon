import { useRef } from 'react'
import { photos } from '../content/media'
import { say, sources } from '../content/site'
import { budgetSteps, worksYears } from '../content/stories'
import { useT } from '../lang'
import { usePageMotion } from '../motion'
import { Closing } from '../components/Closing'
import { PageHero } from '../components/PageHero'
import { PhotoFrame } from '../components/PhotoFrame'
import { Sources } from '../components/Sources'
import { Title } from '../components/Title'

const copy = {
  label: say('In Parliament', 'A Majalisa'),
  title: say('Chairing the nation’s budget.', 'Shugaban kwamitin kasafi.'),
  lead: say('He chairs the House committee that assembles Nigeria’s federal budget.', 'Yana shugabantar kwamitin kasafin kuɗi na Majalisar Wakilai.'),
  followLabel: say('Step by step', 'Mataki-mataki'),
  follow: say('How a budget becomes law', 'Yadda kasafi ke zama doka'),
  his: say('His committee', 'Kwamitinsa'),
  changedLabel: say('The 2024 budget', 'Kasafin 2024'),
  changed: say('What changed in his first budget', 'Abin da ya sauya a kasafinsa na farko'),
  changedBody: say(
    'The 2024 budget grew by about ₦1.2 trillion on its way through the National Assembly. He said the extra came from a more realistic exchange rate and higher income from government-owned companies, and went to capital projects.',
    'Kasafin 2024 ya ƙaru da kusan Naira tiriliyan 1.2 a Majalisa. Ya ce ƙarin ya fito ne daga canjin dala da kuɗin kamfanonin gwamnati, kuma an sa shi a manyan ayyuka.',
  ),
  proposed: say('Proposed', 'Abin da aka gabatar'),
  passed: say('Passed', 'Abin da aka amince'),
  worksLabel: say('2019 to 2023', '2019 zuwa 2023'),
  works: say('Before that, the roads', 'Kafin nan, hanyoyi'),
  worksBody: say('From 2019 to 2023 he chaired the Committee on Works.', 'Daga 2019 zuwa 2023 ya shugabanci kwamitin ayyuka.'),
}

const BUDGET_2024 = [
  { id: 'proposed', label: copy.proposed, value: 27.5 },
  { id: 'passed', label: copy.passed, value: 28.77 },
]
const LARGEST_BUDGET = Math.max(...BUDGET_2024.map(({ value }) => value))

export const Parliament = () => {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  usePageMotion(ref)

  return (
    <div ref={ref}>
      <PageHero title={copy.title} lead={copy.lead} label={copy.label} hasPortrait />

      <section className="section">
        <Title text={copy.follow} label={copy.followLabel} />
        <ol className="tiles">
          {budgetSteps.map(({ title, body, his }, position) => (
            <li className="tile" key={title.en} data-strong={Boolean(his)} data-reveal>
              <span className="tile__number">0{position + 1}</span>
              <h3>{t(title)}</h3>
              <p>{t(body)}</p>
              {his && <span className="status">{t(copy.his)}</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="section section--tint split">
        <div>
          <Title text={copy.changed} label={copy.changedLabel} />
          <p data-reveal>{t(copy.changedBody)}</p>
        </div>
        <div className="bars">
          {BUDGET_2024.map(({ id, label, value }) => (
            <div key={id} data-reveal>
              <p>{t(label)}</p>
              <div className={`bars__bar bars__bar--${id}`} style={{ width: `${(value / LARGEST_BUDGET) * 100}%` }}>₦{value} trn</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section split split--top">
        <div>
          <Title text={copy.works} label={copy.worksLabel} />
          <p data-reveal>{t(copy.worksBody)}</p>
          <ul className="lines">{worksYears.map((item) => <li key={item.en} data-reveal>{t(item)}</li>)}</ul>
          <Sources items={[sources.budget, sources.worksBudget, sources.profile, sources.wikipedia]} />
        </div>
        <div className="split__photos"><PhotoFrame photo={photos.committee} /><PhotoFrame photo={photos.seated} /></div>
      </section>
      <Closing />
    </div>
  )
}
