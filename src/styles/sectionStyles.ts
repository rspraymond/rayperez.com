import type { SxProps, Theme } from '@mui/material'

/**
 * Shared by the real sections and their route skeletons, so a placeholder line
 * occupies exactly the space of the text that replaces it.
 */
/** Wide enough to fill a desktop screen; BODY_SX caps paragraphs so reading lines stay short. */
export const SITE_COLUMN_MAX_WIDTH = '60rem'

/** Vertical rhythm for each page inside the site column, which already owns the side gutters. */
export const PAGE_SX = {
  py: { xs: 4, md: 6 },
} satisfies SxProps<Theme>

export const PAGE_STACK_SPACING = { xs: 3, md: 4 } as const

export const SECTION_SX = {
  borderTop: 1,
  borderColor: 'divider',
  py: { xs: 4, md: 5 },
  // Keeps a menu jump target clear of the sticky header from sm up.
  scrollMarginTop: { sm: '5rem' },
} satisfies SxProps<Theme>

export const SECTION_LABEL_SX = {
  m: 0,
  mb: 2.5,
  fontSize: { xs: '0.875rem', md: '0.9375rem' },
  lineHeight: 1.6,
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'text.secondary',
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

/** primary.dark keeps AA contrast on the light background, where primary.main does not. */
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
