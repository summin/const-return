import React from 'react'
import ContentZoneParser from '../components/ContentZoneParser'
import type { ContentData } from '../types/content'

interface Props {
  contentA: ContentData | null
  contentB: ContentData | null
  opacityA: string
  opacityB: string
}

export default function Content({ contentA, contentB, opacityA, opacityB }: Props) {
  return (
    <div className="contentParent">
      <div className={`${opacityA} content-fadable A`}>
        <ContentZoneParser data={contentA} />
      </div>
      <div className={`${opacityB} content-fadable B`}>
        <ContentZoneParser data={contentB} />
      </div>
    </div>
  )
}
