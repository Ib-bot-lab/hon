import { Fragment } from 'react'
import type { Text } from '../content/site'
import { useT } from '../lang'

type TitleProps = { text: Text; as?: 'h1' | 'h2'; label?: Text }

/** Condensed headline that rises word by word, closing on one serif word. */
export const Title = ({ text, as: Tag = 'h2', label }: TitleProps) => {
  const t = useT()
  const words = t(text).split(' ')
  const accent = words.length > 1 ? words.length - 1 : -1
  return (
    <div className="title">
      {label && <p className="label" data-reveal>( {t(label)} )</p>}
      <Tag className="display" aria-label={t(text)} data-title>
        {words.map((word, position) => (
          <Fragment key={`${word}-${position}`}>
            <span className="display__word" aria-hidden="true"><span>{position === accent ? <em>{word}</em> : word}</span></span>{' '}
          </Fragment>
        ))}
      </Tag>
    </div>
  )
}
