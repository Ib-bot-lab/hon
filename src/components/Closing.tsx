import { CAMPAIGN_WHATSAPP, ELECTION_DATE, say, ui } from '../content/site'
import { useT } from '../lang'
import { Marquee } from './Marquee'
import { Title } from './Title'

const DAY_MS = 86_400_000
const getDaysLeft = () => Math.ceil((ELECTION_DATE.getTime() - Date.now()) / DAY_MS)

const label = say('Election day', 'Ranar zaɓe')

const Countdown = () => {
  const t = useT()
  const daysLeft = getDaysLeft()
  if (daysLeft < 0) return <p className="closing__days">{t(ui.past)}</p>
  if (daysLeft === 0) return <p className="closing__days">{t(ui.today)}</p>
  return <p className="closing__days"><strong>{daysLeft}</strong>{t(ui.days)}</p>
}

export const Closing = () => {
  const t = useT()
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${t(ui.heroBody)} ${window.location.origin}`)}`
  return (
    <section className="closing">
      <Marquee items={[ui.voteOn, ui.heroLine]} tone="red" />
      <div className="closing__body">
        <div>
          <Title text={ui.closingTitle} label={label} />
          <p data-reveal>{t(ui.closingBody)}</p>
          <div className="closing__actions" data-reveal>
            <a className="pill pill--white" href={shareUrl} target="_blank" rel="noreferrer">{t(ui.share)}</a>
            {CAMPAIGN_WHATSAPP && <a className="pill" href={`https://wa.me/${CAMPAIGN_WHATSAPP}`} target="_blank" rel="noreferrer">{t(ui.contact)}</a>}
          </div>
        </div>
        <Countdown />
      </div>
    </section>
  )
}
