import React, { useState, useEffect } from 'react'

interface Props {
  text: string
}

export default function ZoneHeroFX({ text }: Props) {
  const [scrollTop, setScrollTop] = useState(0)

  useEffect(() => {
    const el = document.getElementsByClassName('content-fadable A')[0]
    if (!el) return
    const onScroll = () => setScrollTop((el as HTMLElement).scrollTop)
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return <h3>{text}</h3>
}
