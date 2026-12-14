import { photos } from '../content/media'
import { useT } from '../lang'

const PHOTOS = [photos.rally, photos.school, photos.plenary, photos.scholarOne, photos.president, photos.floor, photos.sendoff, photos.committee]

export const PhotoBand = () => {
  const t = useT()
  return (
    <div className="photo-band">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {PHOTOS.map(({ src, width, height, caption }) => <li key={src}><img src={src} alt={copy > 0 ? '' : t(caption)} width={width} height={height} loading="lazy" /></li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
