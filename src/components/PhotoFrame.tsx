import type { Photo } from '../content/media'
import { useT } from '../lang'

type PhotoFrameProps = { photo: Photo }

/** A captioned, credited photo that settles as it scrolls into view. */
export const PhotoFrame = ({ photo }: PhotoFrameProps) => {
  const t = useT()
  return (
    <figure className="frame">
      <div className="frame__mask">
        <img data-drift src={photo.src} alt={t(photo.caption)} width={photo.width} height={photo.height} loading="lazy" />
      </div>
      <figcaption>{t(photo.caption)} <small>{photo.credit}</small></figcaption>
    </figure>
  )
}
