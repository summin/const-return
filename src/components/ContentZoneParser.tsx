import React from 'react'
import ContentElement from './ContentElement'
import type { ContentData, ZoneEntries } from '../types/content'

interface Props {
  data: ContentData | null
}

function entriesParser(entries: ZoneEntries) {
  return Object.entries(entries).map(([key, entry]) => (
    <ContentElement key={key} {...entry} />
  ))
}

export default function ContentZoneParser({ data }: Props) {
  if (!data) return null

  const zones = Object.entries(data)
    .filter(([key]) => key.startsWith('zone-'))
    .map(([, zone], i) => (
      <ContentElement
        key={i}
        type={zone.type}
        style={zone.style}
        layout={zone.layout}
        theme={zone.theme}
        main={zone.entries.main?.content.name}
      >
        {entriesParser(zone.entries)}
      </ContentElement>
    ))

  return <>{zones}</>
}
