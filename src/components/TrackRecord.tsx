import type { Lang, RecordItem } from '../content'
import { record, ui } from '../content'

type RecordCardProps = { item: RecordItem; lang: Lang }

const RecordCard = ({ item, lang }: RecordCardProps) => (
  <article className={`card card--${item.id}`}>
    <div className="card__text">
      <p className="card__number">
        <span data-count={item.value}>{item.value}</span>{item.suffix}
      </p>
      <h3>{item.title[lang]}</h3>
      <p className="card__body">{item.body[lang]}</p>
    </div>
    {item.image && (
      <figure className="card__figure">
        <img src={item.image.src} alt={item.image.alt} width="1606" height="850" loading="lazy" />
        <figcaption>{item.image.credit}</figcaption>
      </figure>
    )}
  </article>
)

type TrackRecordProps = { lang: Lang }

export const TrackRecord = ({ lang }: TrackRecordProps) => (
  <section className="record" id="record">
    <h2 data-reveal>{ui.recordTitle[lang]}</h2>
    <div className="record__stack">
      {record.map((item) => <RecordCard key={item.id} item={item} lang={lang} />)}
    </div>
  </section>
)
