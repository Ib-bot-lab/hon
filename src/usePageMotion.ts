import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const playHeroIntro = () => {
  gsap
    .timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero__letter', { yPercent: 110, duration: 1.1, stagger: 0.07 })
    .from('.hero__portrait', { y: 140, autoAlpha: 0, duration: 1.2 }, 0.35)
    .from('.hero__motif', { scale: 0.6, autoAlpha: 0, duration: 1.4 }, 0.2)
    .from('.hero__badge', { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(1.6)' }, 0.9)
    .from('.hero__copy > *', { y: 28, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 0.8)
}

const parallaxHero = () => {
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
    })
    .to('.hero__word', { yPercent: 35 }, 0)
    .to('.hero__portrait-drift', { yPercent: 8 }, 0)
    .to('.hero__motif-turn', { rotate: 90 }, 0)
}

const revealOnScroll = () => {
  gsap.set('[data-reveal]', { y: 44, autoAlpha: 0 })
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 }),
  })
}

const countUpNumbers = () => {
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
    const counter = { value: 0 }
    gsap.to(counter, {
      value: Number(element.dataset.count),
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 85%', once: true },
      onUpdate: () => {
        element.textContent = String(Math.round(counter.value))
      },
    })
  })
}

const drawTimeline = () => {
  gsap.from('.story__line', {
    scaleX: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.story__milestones', start: 'top 85%', end: 'top 35%', scrub: 1 },
  })
}

const stackRecordCards = () => {
  const cards = gsap.utils.toArray<HTMLElement>('.card')
  cards.slice(0, -1).forEach((card, index) => {
    gsap.to(card, {
      scale: 0.92,
      ease: 'none',
      scrollTrigger: { trigger: cards[index + 1], start: 'top bottom', end: 'top 15%', scrub: true },
    })
  })
}

const scrollGallerySideways = () => {
  const track = document.querySelector<HTMLElement>('.gallery__track')
  if (!track) return
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.gallery',
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
}

export const usePageMotion = (scope: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const media = gsap.matchMedia()

      // Pinning must be created before the triggers below it are measured.
      media.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
        stackRecordCards()
        scrollGallerySideways()
      })

      media.add('(prefers-reduced-motion: no-preference)', () => {
        playHeroIntro()
        parallaxHero()
        revealOnScroll()
        countUpNumbers()
        drawTimeline()
        ScrollTrigger.sort()
      })

      let isActive = true
      document.fonts.ready.then(() => isActive && ScrollTrigger.refresh())
      return () => {
        isActive = false
        media.revert()
      }
    },
    { scope },
  )
}
