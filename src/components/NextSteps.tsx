import type { Lang } from '../content'
import { nextSteps, ui } from '../content'

type NextStepsProps = { lang: Lang }

export const NextSteps = ({ lang }: NextStepsProps) => (
  <section className="next" id="next">
    <h2 data-reveal>{ui.nextTitle[lang]}</h2>
    <div>
      <ul>
        {nextSteps.map((step) => <li key={step.en} data-reveal>{step[lang]}</li>)}
      </ul>
      <p className="next__note" data-reveal>{ui.nextNote[lang]}</p>
    </div>
  </section>
)
