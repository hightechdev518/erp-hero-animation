import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ScrollAnimationResult } from './types'

gsap.registerPlugin(ScrollTrigger)

export default function useScrollAnimation(
  containerRef: RefObject<HTMLDivElement>,
  layerTopRef: RefObject<HTMLDivElement>,
  layerMidRef: RefObject<HTMLDivElement>,
  layerBotRef: RefObject<HTMLDivElement>,
  isMobile: boolean,
): ScrollAnimationResult {
  const [isExploded, setIsExploded] = useState(false)
  const [showConnectors, setShowConnectors] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const layerTop = layerTopRef.current
    const layerMid = layerMidRef.current
    const layerBot = layerBotRef.current

    const resetScrollUiState = () => {
      queueMicrotask(() => {
        setIsExploded(false)
        setShowConnectors(false)
      })
    }

    if (!container || !layerTop || !layerMid || !layerBot) {
      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill())
      }
    }

    if (isMobile) {
      resetScrollUiState()

      const layers = [layerTop, layerMid, layerBot]

      ScrollTrigger.batch(layers, {
        start: 'top 85%',
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, stagger: 0.2, duration: 0.5 },
          )
        },
      })

      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill())
      }
    }

    resetScrollUiState()

    let timeline: gsap.core.Timeline | undefined

    const initTimer = window.setTimeout(() => {
      const c = containerRef.current
      const lt = layerTopRef.current
      const lm = layerMidRef.current
      const lb = layerBotRef.current

      if (!c || !lt || !lm || !lb) {
        return
      }

      gsap.set([lt, lm, lb], {
        opacity: 0,
        z: 0,
        transformStyle: 'preserve-3d',
      })

      const isoStage = document.getElementById('iso-stage')

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: c,
          pin: true,
          scrub: 1.5,
          start: 'top top',
          end: '+=180%',
          anticipatePin: 1,
          pinnedContainer: c,
          onLeave: () => {
            const el = containerRef.current
            if (el) {
              gsap.set(el, { backgroundColor: '#0a1f35' })
            }
          },
          onLeaveBack: () => {
            const el = containerRef.current
            if (el) {
              gsap.set(el, { backgroundColor: '#0a1f35' })
            }
          },
          onUpdate: (self) => {
            setIsExploded(self.progress > 0.2)
            setShowConnectors(self.progress > 0.55)
          },
        },
      })

      timeline.set(
        c,
        {
          transformPerspective: 1600,
          transformStyle: 'preserve-3d',
        },
        0,
      )

      timeline.fromTo(
        lt,
        {
          z: 0,
          opacity: 0,
          transformOrigin: 'center center',
          force3D: true,
        },
        {
          z: 480,
          opacity: 1,
          duration: 0.33,
          ease: 'none',
          force3D: true,
        },
        0,
      )
      timeline.fromTo(
        lm,
        { z: 0, opacity: 0, force3D: true },
        { z: 200, opacity: 1, duration: 0.33, ease: 'none', force3D: true },
        0,
      )
      timeline.fromTo(
        lb,
        { z: 0, opacity: 0, force3D: true },
        { z: -100, opacity: 1, duration: 0.33, ease: 'none', force3D: true },
        0,
      )

      if (isoStage) {
        timeline.fromTo(
          isoStage,
          { rotateX: 42, rotateZ: -22, transformOrigin: '50% 50%' },
          {
            rotateX: 38,
            rotateZ: -15,
            duration: 0.15,
            ease: 'none',
            transformOrigin: '50% 50%',
          },
          0.85,
        )
      }
    }, 300)

    return () => {
      window.clearTimeout(initTimer)
      timeline?.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
    // Refs are stable; re-run only when viewport mode changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs intentionally omitted
  }, [isMobile])

  return { isExploded, showConnectors }
}
