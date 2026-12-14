import type { Article } from '../content/media'
import { useLang, useT } from '../lang'

type ArticleCardProps = { article: Article }

export const ArticleCard = ({ article }: ArticleCardProps) => {
  const t = useT()
  const { lang } = useLang()
  const date = new Date(article.date).toLocaleDateString(lang === 'ha' ? 'ha' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <a className="card" href={article.source.href} target="_blank" rel="noreferrer" data-reveal>
      <div className="card__photo"><img src={article.photo.src} alt="" width={article.photo.width} height={article.photo.height} loading="lazy" /></div>
      <small><time dateTime={article.date}>{date}</time> · {article.source.label.split(',')[0]}</small>
      <strong>{t(article.title)}</strong>
      <span>{t(article.summary)}</span>
    </a>
  )
}
