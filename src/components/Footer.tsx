import { Link } from 'react-router'
import { pages, say, ui } from '../content/site'
import { useT } from '../lang'

const copy = { pages: say('Pages', 'Shafuka'), vote: say('Vote', 'Zaɓe'), check: say('Check your polling unit', 'Duba rumfar zaɓenka') }

export const Footer = () => {
  const t = useT()
  return (
    <footer className="footer">
      <div className="footer__columns">
        <div>
          <img src="/img/apc.png" alt="APC" width="300" height="270" />
          <p>{t(ui.heroBody)}</p>
        </div>
        <nav aria-label="Footer">
          <p className="label">( {t(copy.pages)} )</p>
          {pages.map(({ path, label }) => <Link key={path} to={path}>{t(label)}</Link>)}
        </nav>
        <div>
          <p className="label">( {t(copy.vote)} )</p>
          <p>{t(ui.voteOn)}</p>
          <a href="https://www.inecnigeria.org" target="_blank" rel="noreferrer">{t(copy.check)}</a>
        </div>
      </div>
      <p className="footer__wordmark" aria-hidden="true">Abba Bichi</p>
    </footer>
  )
}
