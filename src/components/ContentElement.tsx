import React from 'react'
import * as images from '../media/images/index'
import Gallery from './Gallery'
import type { EntryStyle } from '../types/content'

type ImageMap = Record<string, string | string[]>

interface ContentItem {
  name?: string
  src?: string
  text?: string | string[]
}

interface Props {
  content?: ContentItem
  type?: string
  style?: EntryStyle
  layout?: string
  theme?: string
  main?: string
  children?: React.ReactNode
}

export default function ContentElement({ content, type, style, layout, theme, main, children }: Props) {
  const imgMap = images as unknown as ImageMap

  return (
    <>
      {content && (
        <div className={theme}>
          {theme !== 'gallery' && content.src && (
            <img src={imgMap[content.src] as string} alt={content.name} />
          )}
          {theme === 'gallery' && content.src && (
            <Gallery src={imgMap[content.src] as string[]} />
          )}
          {content.name && <h3>{content.name}</h3>}
          {content.text && (
            Array.isArray(content.text)
              ? content.text.map((t, i) => <p key={i}>{t}</p>)
              : <p>{content.text}</p>
          )}
        </div>
      )}
      {type === 'zone' && (
        <div className={`zone ${layout} ${style?.type} ${main ?? ''}`}>
          {children}
        </div>
      )}
    </>
  )
}
