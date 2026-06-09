import React, { useEffect } from 'react'

interface Props {
  letter: string
  counter: number
  word: 'a' | 'b'
  animate: number
  animated: boolean
}

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max)
}

export default function HeroLogoLetter({ letter, counter, animate, animated }: Props) {
  useEffect(() => {
    const sideRand = getRandomInt(4)
    const dRand = getRandomInt(7)

    let side1: string
    let side2: string
    let zoom: 'in' | 'out'

    switch (sideRand) {
      case 0: side1 = 'top'; side2 = 'left'; zoom = 'out'; break
      case 1: side1 = 'bottom'; side2 = 'left'; zoom = 'in'; break
      case 2: side1 = 'top'; side2 = 'right'; zoom = 'out'; break
      default: side1 = 'bottom'; side2 = 'right'; zoom = 'in'; break
    }

    let run: ReturnType<typeof setInterval> | null = null

    const animate_ = () => {
      const elem = document.getElementsByClassName('h ' + counter)[0] as HTMLElement | undefined
      if (!elem) return

      let b = 1
      let c = 2

      run = setInterval(() => {
        b++
        c = (c * 2) / 1.9

        if (c > 10_000_000) {
          clearInterval(run!)
          return
        }

        const slow = dRand === 3
        elem.style[side1 as any] = slow ? c / 300 + 'px' : c + 'px'
        elem.style[side2 as any] = slow ? c / 300 + 'px' : c + 'px'

        const x = slow ? 0.2 : 3
        const effectiveZoom = slow ? 'in' : zoom
        elem.style.fontSize = (effectiveZoom === 'in' ? b / x : -b / x) + 100 + '%'
      }, (Math.random() + 1) * 10)
    }

    if (animate <= 1 && animated) animate_()

    return () => {
      if (run !== null) clearInterval(run)
      const elem = document.getElementsByClassName('h ' + counter)[0] as HTMLElement | undefined
      if (elem) elem.style.zIndex = '-10'
    }
  }, [animate, animated])

  return (
    <span className={`h hero-letter ${counter}`}>
      {letter}
    </span>
  )
}
