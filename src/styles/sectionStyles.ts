import type { SxProps, Theme } from '@mui/material'

/**
 * Shared by the real sections and their route skeletons, so a placeholder line
 * occupies exactly the space of the text that replaces it.
 */
/** One width for the header, the footer, and every page, so nothing jumps sideways between routes. */
export const SITE_COLUMN_MAX_WIDTH = '72rem'

/** Pages made of text stop here, and leave the rest of the site column free for an aside. */
export const READING_COLUMN_MAX_WIDTH = '50rem'

/** Vertical rhythm for each page inside the site column, which already owns the side gutters. */
export const PAGE_SX = {
  py: { xs: 4, md: 6 },
} satisfies SxProps<Theme>

export const PAGE_STACK_SPACING = { xs: 3, md: 4 } as const

/** On wide screens the contents list sits beside the article, so the text starts higher and does not move when the list loads. */
export const ARTICLE_GRID_SX = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: `minmax(0, ${READING_COLUMN_MAX_WIDTH}) 15rem` },
  gridTemplateAreas: { xs: '"intro" "contents" "body"', lg: '"intro contents" "body contents"' },
  justifyContent: 'space-between',
  rowGap: PAGE_STACK_SPACING,
} satisfies SxProps<Theme>

export const ARTICLE_CONTENTS_SX = {
  gridArea: 'contents',
  // The closed list, reserved before its headings are read from the page.
  minHeight: '3.25rem',
  minWidth: 0,
  position: { lg: 'sticky' },
  top: '6rem',
  alignSelf: 'start',
  maxHeight: { lg: 'calc(100vh - 8rem)' },
  overflowY: { lg: 'auto' },
} satisfies SxProps<Theme>

export const SECTION_SX = {
  borderTop: 1,
  borderColor: 'divider',
  py: { xs: 4, md: 5 },
  // Keeps a menu jump target clear of the sticky header from sm up.
  scrollMarginTop: { sm: '5rem' },
} satisfies SxProps<Theme>

/** Matches the h3 variant that articles use, so About's sections read as one set with its text. */
export const SECTION_LABEL_SX = {
  m: 0,
  mb: 2,
  typography: 'h3',
} satisfies SxProps<Theme>

export const ITEM_TITLE_SX = {
  m: 0,
  fontSize: { xs: '1.0625rem', md: '1.1875rem' },
  lineHeight: 1.4,
  fontWeight: 600,
  color: 'text.primary',
} satisfies SxProps<Theme>

export const META_SX = {
  fontSize: '0.9375rem',
  lineHeight: 1.6,
  color: 'text.secondary',
} satisfies SxProps<Theme>

export const DATES_SX = {
  ...META_SX,
  whiteSpace: 'nowrap',
  fontVariantNumeric: 'tabular-nums',
} satisfies SxProps<Theme>

/** About 70 characters per line, the comfortable reading range, however wide the column gets. */
export const READABLE_MEASURE = '70ch'

export const BODY_SX = {
  fontSize: '1rem',
  lineHeight: 1.6,
  maxWidth: READABLE_MEASURE,
} satisfies SxProps<Theme>

export const ITEM_GAP = 3

/** primary.dark contrasts with the page more than primary.main does, in both color modes. */
export const TEXT_LINK_PROPS = {
  color: 'primary.dark',
  underline: 'always',
  sx: { textUnderlineOffset: '0.2em', '&:hover': { textDecorationThickness: '2px' } },
} as const

/** Hidden on screen but still read by screen readers, for live status text. */
export const VISUALLY_HIDDEN_SX = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} satisfies SxProps<Theme>
