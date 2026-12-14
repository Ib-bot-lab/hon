import type { Lang } from '../content'
import { milestones, ui } from '../content'

type StoryProps = { lang: Lang }

export const Story = ({ lang }: StoryProps) => (
  <section className="story" id="story">
    <div className="story__intro">
      <h2 data-reveal>{ui.storyTitle[lang]}</h2>
      <p data-reveal>{ui.storyBody[lang]}</p>
    </div>
    <div className="story__milestones">
      <div className="story__line" />
      <ol>
        {milestones.map(({ year, text }) => (
          <li key={year} data-reveal>
            <strong>{year}</strong>
            <span>{text[lang]}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
