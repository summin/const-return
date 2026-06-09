import React, { useState } from 'react'
import Nav from './Nav'
import Content from './Content'
import Footer from './Footer'
import HeroLogo from '../components/HeroLogo'
import type { ContentData } from '../types/content'

const ROUTES: Record<string, () => Promise<{ default: ContentData }>> = {
  technology: () => import('../contentData/technology.json'),
  projects: () => import('../contentData/projects.json'),
  about: () => import('../contentData/about.json'),
}

type Slot = 'A' | 'B'

export default function App() {
  const [contentA, setContentA] = useState<ContentData | null>(null)
  const [contentB, setContentB] = useState<ContentData | null>(null)
  const [opacityA, setOpacityA] = useState('')
  const [opacityB, setOpacityB] = useState('')
  const [lastSlot, setLastSlot] = useState<Slot>('B')
  const [selected, setSelected] = useState('')
  const [heroAnimate, setHeroAnimate] = useState(0)
  const [heroAnimated, setHeroAnimated] = useState(false)
  const [navOpen, setNavOpen] = useState(false)

  const onNavClick = (label: string) => {
    const key = label.toLowerCase()
    const loader = ROUTES[key]
    if (!loader || label === selected) return

    loader().then(({ default: data }) => {
      const next: Slot = lastSlot === 'A' ? 'B' : 'A'
      const prev: Slot = lastSlot === 'A' ? 'A' : 'B'

      if (next === 'A') {
        setContentA(data)
        setOpacityA('opacity-1')
        setOpacityB('opacity-0 max-height-100-vh of-h')
      } else {
        setContentB(data)
        setOpacityB('opacity-1')
        setOpacityA('opacity-0 max-height-100-vh of-h')
      }

      setLastSlot(next)
      setSelected(label)
      setNavOpen(false)
      setHeroAnimate(n => n + 1)
      setHeroAnimated(true)
    })
  }

  return (
    <>
      <Nav
        open={navOpen}
        selected={selected}
        onItemClick={onNavClick}
        onToggle={() => setNavOpen(o => !o)}
      />
      <div className="of-h">
        <HeroLogo
          heroAnimate={heroAnimate}
          heroAnimated={heroAnimated}
          stringA="Const"
          stringB="return"
        />
      </div>
      <Content
        contentA={contentA}
        contentB={contentB}
        opacityA={opacityA}
        opacityB={opacityB}
      />
      <Footer />
    </>
  )
}
