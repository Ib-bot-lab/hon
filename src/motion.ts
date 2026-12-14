import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useLang } from './lang'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const CAN_MOVE = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)

const raiseTitles = () => {
  all('[data-title]').forEach((title) => {
    gsap.from(title.querySelectorAll('.display__word > span'), {
      yPercent: 115,
      duration: 1,
      ease: 'power4.out',
      stagger: 0.07,
      scrollTrigger: { trigger: title, start: 'top 92%', once: true },
    })
  })
}

const revealBlocks = () => {
  gsap.set('[data-reveal]', { y: 36, opacity: 0, filter: 'blur(10px)' })
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 94%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.09, clearProps: 'transform,opacity,filter' }),
  })
}

const fillStatements = () => {
  all('[data-fill]').forEach((statement) => {
    gsap.fromTo(statement.children, { opacity: 0.15 }, {
      opacity: 1,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: statement, start: 'top 82%', end: 'bottom 50%', scrub: true },
    })
  })
}

const countUp = () => {
  all('[data-count]').forEach((element) => {
    const counter = { value: 0 }
    gsap.to(counter, {
      value: Number(element.dataset.count),
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 94%', once: true },
      onUpdate: () => {
        element.textContent = String(Math.round(counter.value))
      },
    })
  })
}

const stackCards = () => {
  const cards = all('.stack__card')
  cards.forEach((card) => {
    gsap.fromTo(card.querySelectorAll('.stack__media > *'), { scale: 1.2 }, { scale: 1, duration: 1.2, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: card, start: 'top 85%', once: true } })
    gsap.from(card.querySelectorAll('.stack__text > *'), { y: 32, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'all', scrollTrigger: { trigger: card, start: 'top 70%', once: true } })
  })
  cards.slice(0, -1).forEach((card, position) => {
    gsap.to(card.firstElementChild, { scale: 0.94, ease: 'none', scrollTrigger: { trigger: cards[position + 1], start: 'top bottom', end: 'top 120px', scrub: true } })
  })
}

const driftPhotos = () => {
  all('[data-drift]').forEach((photo) => {
    gsap.fromTo(photo, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: photo.parentElement, start: 'top bottom', end: 'bottom 60%', scrub: true } })
  })
}

/** Shared scroll motion, driven by data attributes so pages only describe what moves. */
export const usePageMotion = (scope: RefObject<HTMLElement | null>) => {
  const { lang } = useLang()
  useGSAP(
    () => {
      gsap.matchMedia().add(CAN_MOVE, () => {
        raiseTitles()
        revealBlocks()
        fillStatements()
        countUp()
        driftPhotos()
        stackCards()
      })
    },
    { scope, dependencies: [lang], revertOnUpdate: true },
  )
}
