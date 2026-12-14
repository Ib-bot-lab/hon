import type { Text } from '../content/site'
import { useT } from '../lang'

type StatsProps = { items: { value: string; label: Text }[] }

const isWholeNumber = (value: string) => /^\d+$/.test(value)

export const Stats = ({ items }: StatsProps) => {
  const t = useT()
  return (
    <dl className="stats">
      {items.map(({ value, label }) => (
        <div key={`${value}-${label.en}`} data-reveal>
          <dt>{t(label)}</dt>
          <dd data-count={isWholeNumber(value) ? value : undefined}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
