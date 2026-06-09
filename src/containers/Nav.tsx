import React, { useEffect, useRef } from 'react'
import Logo from '../media/images/Logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'

const NAV_ITEMS = ['Technology', 'Projects', 'About'] as const

interface Props {
  open: boolean
  selected: string
  onItemClick: (label: string) => void
  onToggle: () => void
}

export default function Nav({ open, selected, onItemClick, onToggle }: Props) {
  const contentRef = useRef<Element | null>(null)

  useEffect(() => {
    contentRef.current = document.getElementsByClassName('contentParent')[0] ?? null
  }, [])

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    el.setAttribute('class', open ? 'blur30 contentParent' : 'blur0 contentParent')
  }, [open])

  return (
    <div className={'nav' + (selected ? ' bgi' : '')}>
      <div>
        <a href=""><img src={Logo} alt="Const Return" /></a>
      </div>
      <div onClick={onToggle} className="menu-toggler">
        <FontAwesomeIcon icon={faBars} />
      </div>
      <ul className={open ? 'show' : ''}>
        {NAV_ITEMS.map(item => (
          <li
            key={item}
            className={
              (open ? 'show' : '') +
              (selected === item ? ' selected' : '') +
              ' noblur' +
              (!selected ? ' nothingSelected' : '')
            }
            onClick={() => onItemClick(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
