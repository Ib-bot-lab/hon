import { Link } from 'react-router'
import { say, ui } from '../content/site'
import { useT } from '../lang'
import { PageHero } from '../components/PageHero'

const copy = { label: say('404', '404'), lead: say('The link may be old or mistyped.', 'Watakila hanyar ta tsufa ko an yi kuskure.') }

export const NotFound = () => {
  const t = useT()
  return (
    <>
      <PageHero title={ui.notFound} lead={copy.lead} label={copy.label} />
      <section className="section"><Link className="pill" to="/">{t(ui.goHome)}</Link></section>
    </>
  )
}
