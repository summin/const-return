import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretLeft, faCaretRight } from '@fortawesome/free-solid-svg-icons'

interface Props {
  src: string[]
}

export default function Gallery({ src }: Props) {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex(i => (i === 0 ? src.length - 1 : i - 1))
  const next = () => setIndex(i => (i === src.length - 1 ? 0 : i + 1))

  return (
    <div className="gallery-slider">
      <div onClick={prev} className="arrow left">
        <FontAwesomeIcon className="fa-5x" icon={faCaretLeft} />
      </div>
      <div onClick={next} className="arrow right">
        <FontAwesomeIcon className="fa-5x" icon={faCaretRight} />
      </div>
      <img src={src[index]} alt="" />
    </div>
  )
}
