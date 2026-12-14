import type { Text } from '../content/site'
import { useT } from '../lang'

type MarqueeProps = { items: Text[]; tone: 'green' | 'red' }

const COPIES = [0, 1, 2, 3, 4, 5]

/** Endless band of words. The repeats are decorative, so only the first run is read out. */
export const Marquee = ({ items, tone }: MarqueeProps) => {
  const t = useT()
  return (
    <div className={`marquee marquee--${tone}`}>
      <div className="marquee__track">
        {COPIES.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {items.map((item) => <li key={item.en}>{t(item)}<span aria-hidden="true">✦</span></li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
