import { useRef } from 'react'
import { Link } from 'react-router'
import { IS_DRAFT, ui } from '../content/site'
import { useT } from '../lang'
import { CAN_MOVE, gsap, useGSAP } from '../motion'
import { GLASS_LETTERS } from './glassLetters'
import { Motif } from './Motif'

const LETTERS = (['B', 'I', 'C', 'H', 'I'] as const).map((letter, position) => ({ ...GLASS_LETTERS[letter], id: `hero-glass-${position}` }))

/** Frosted letters that blur whatever sits behind them. */
const GlassWord = () => (
  <div className="hero__word" aria-hidden="true">
    {LETTERS.map(({ id, width, height, path }) => (
      <div className="hero__letter" key={id} style={{ width: `${width / 1000}em`, height: `${height / 1000}em`, clipPath: `url(#${id})` }}>
        <svg viewBox={`0 0 ${width} ${height}`}>
          <clipPath id={id} clipPathUnits="objectBoundingBox" transform={`scale(${1 / width} ${1 / height})`}><path d={path} /></clipPath>
          <path className="hero__glass-edge" d={path} />
        </svg>
      </div>
    ))}
  </div>
)

export const Hero = () => {
  const t = useT()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(CAN_MOVE, () => {
        gsap
          .timeline({ defaults: { ease: 'power4.out' }, delay: 0.3 })
          .from('.hero__letter', { y: 60, opacity: 0, duration: 1.1, stagger: 0.07 })
          .from('.hero__portrait', { y: 140, autoAlpha: 0, duration: 1.2 }, 0.35)
          .from('.hero__motif', { scale: 0.6, autoAlpha: 0, duration: 1.4 }, 0.2)
          .from('.hero__badge', { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(1.6)' }, 0.9)
          .from('.hero__copy > *', { y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 0.8)
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 1 } })
          .to('.hero__word', { yPercent: -15 }, 0)
          .to('.hero__portrait-drift', { yPercent: 8 }, 0)
          .to('.hero__motif-turn', { rotate: 90 }, 0)
      })
    },
    { scope: ref },
  )

  return (
    <section className="hero" ref={ref}>
      <div className="hero__motif"><Motif /></div>
      <div className="hero__portrait-drift">
        <img className="hero__portrait" src="/img/hero-placeholder.png" alt="Placeholder for the candidate’s portrait" width="498" height="501" fetchPriority="high" />
      </div>
      <GlassWord />
      <div className="hero__copy">
        <p className="hero__kicker">{t(ui.heroKicker)}</p>
        <h1>{t(ui.heroLine)}</h1>
        <p className="hero__body">{t(ui.heroBody)}</p>
        <Link className="button" to="/projects">{t(ui.heroCta)}</Link>
      </div>
      <div className="hero__vote">
        <img className="hero__badge" src="/img/apc.png" alt="APC logo" width="300" height="270" />
        <p>{t(ui.voteOn)}</p>
        {IS_DRAFT && <p className="hero__note">{t(ui.placeholder)}</p>}
      </div>
    </section>
  )
}
