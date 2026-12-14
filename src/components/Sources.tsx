import type { Source } from '../content/site'
import { ui } from '../content/site'
import { useT } from '../lang'

type SourcesProps = { items: Source[] }

export const Sources = ({ items }: SourcesProps) => {
  const t = useT()
  return (
    <p className="sources">
      {t(ui.sources)}: {items.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>)}
    </p>
  )
}
