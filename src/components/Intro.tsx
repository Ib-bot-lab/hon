import { Link } from 'react-router'
import { photos } from '../content/media'
import { say } from '../content/site'
import { useT } from '../lang'
import { Arrow } from './Arrow'
import { Title } from './Title'

const copy = {
  label: say('About', 'Game da shi'),
  title: say('The boy from Hagagawa.', 'Yaron Hagagawa.'),
  role: say('Member for Bichi Federal Constituency', 'Wakilin Mazaɓar Tarayya ta Bichi'),
  body: say(
    'Abba Bichi was born here, schooled here, and sent to Abuja by his neighbours in 2019. Today he chairs the House committee that assembles Nigeria’s federal budget, and the primary school he once attended has been rebuilt.',
    'An haifi Abba Bichi a nan, ya yi makaranta a nan, maƙwabtansa suka tura shi Abuja a 2019. Yau shi ne shugaban kwamitin kasafin kuɗi, kuma an sake gina firamaren da ya yi.',
  ),
  link: say('Read his story', 'Karanta tarihinsa'),
}

export const Intro = () => {
  const t = useT()
  return (
    <section className="section">
      <Title text={copy.title} label={copy.label} />
      <div className="intro">
        <figure className="intro__photo" data-reveal>
          <img src={photos.portrait.src} alt={t(photos.portrait.caption)} width="1067" height="1079" loading="lazy" />
          <figcaption><strong>Hon. Abubakar Kabir Abubakar</strong>{t(copy.role)}</figcaption>
        </figure>
        <div>
          <p className="statement" aria-label={t(copy.body)} data-fill>
            {t(copy.body).split(' ').map((word, position) => <span key={`${word}-${position}`} aria-hidden="true">{word} </span>)}
          </p>
          <Link className="pill" to="/about" data-reveal>{t(copy.link)}<Arrow /></Link>
        </div>
      </div>
    </section>
  )
}
