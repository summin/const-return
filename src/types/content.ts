export interface ContentItem {
  name?: string
  src?: string
  text?: string | string[]
  title?: string
}

export interface EntryStyle {
  type?: string
  width?: string
  height?: string
  placeholder?: string
}

export interface ZoneStyle {
  type: string
  width?: string
  height?: string
}

export interface Entry {
  content: ContentItem
  style: EntryStyle
  theme: string
}

export interface ZoneEntries {
  [key: string]: Entry
}

export interface Zone {
  type: string
  style: ZoneStyle
  layout: string
  entries: ZoneEntries
}

export interface ContentData {
  [key: string]: Zone
}
