import React from 'react'
import HeroLogoLetter from './HeroLogoLetter'

interface Props {
  heroAnimate: number
  heroAnimated: boolean
  stringA: string
  stringB: string
}

export default function HeroLogo({ heroAnimate, heroAnimated, stringA, stringB }: Props) {
  let counter = 0
  const letters = (word: string, group: 'a' | 'b') =>
    word.split('').map(letter => {
      counter++
      return (
        <HeroLogoLetter
          key={counter}
          letter={letter}
          counter={counter}
          word={group}
          animate={heroAnimate}
          animated={heroAnimated}
        />
      )
    })

  return (
    <div className="text-centre hero-animated">
      <br />
      <div className="hero-animated-a">{letters(stringA, 'a')}</div>
      <div className="hero-animated-b">{letters(stringB, 'b')}</div>
    </div>
  )
}
