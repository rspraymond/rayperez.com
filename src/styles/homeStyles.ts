import { alpha } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'
import { MONO_FONT } from './homeTheme'

/** Wider than the reading column on other pages, because Home sets text beside diagrams and screenshots. */
export const HOME_COLUMN_MAX_WIDTH = '72rem'

export const HOME_COLUMN_SX = {
  width: '100%',
  maxWidth: HOME_COLUMN_MAX_WIDTH,
  textWrap: 'pretty',
  mx: 'auto',
  px: { xs: 2, sm: 3 },
} satisfies SxProps<Theme>

/** A heading and note on the left, the content on the right, stacked on phones. */
export const HOME_ASIDE_GRID_SX = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 4fr) minmax(0, 8fr)' },
  columnGap: 8,
  rowGap: 4,
  alignItems: 'start',
} satisfies SxProps<Theme>

export const HOME_SECTION_SX = {
  py: { xs: 6, md: 8 },
  bgcolor: 'background.default',
  color: 'text.primary',
  // Lands a jump with the section's own edge under the sticky header, which phones do not have.
  scrollMarginTop: { sm: '4.25rem' },
} satisfies SxProps<Theme>

export const HOME_NAME_SX = {
  m: 0,
  fontWeight: 650,
  fontSize: { xs: '2.5rem', md: '3.5rem' },
  lineHeight: 1.05,
  letterSpacing: '-0.025em',
} satisfies SxProps<Theme>

export const HOME_HEADING_SX = {
  m: 0,
  fontWeight: 600,
  fontSize: { xs: '1.75rem', md: '2.25rem' },
  lineHeight: 1.15,
  letterSpacing: '-0.02em',
} satisfies SxProps<Theme>

export const HOME_TITLE_SX = {
  m: 0,
  fontWeight: 600,
  fontSize: '1.25rem',
  lineHeight: 1.3,
  letterSpacing: '-0.01em',
} satisfies SxProps<Theme>

export const HOME_LEAD_SX = {
  m: 0,
  maxWidth: '38rem',
  fontSize: { xs: '1.125rem', md: '1.25rem' },
  lineHeight: 1.5,
} satisfies SxProps<Theme>

/** Lists of technologies and dates. */
export const HOME_DATA_SX = {
  fontFamily: MONO_FONT,
  fontSize: '0.875rem',
  lineHeight: 1.6,
  color: 'text.secondary',
} satisfies SxProps<Theme>

/** Buttons on Home: a 44px touch target and sentence case. */
export const HOME_BUTTON_SX = {
  minHeight: 44,
  px: 2.5,
  borderRadius: '0.5rem',
  fontSize: '1rem',
  fontWeight: 600,
  textTransform: 'none',
  whiteSpace: 'nowrap',
} satisfies SxProps<Theme>

/** The one surface style on Home. */
export const RAISED_SX = {
  bgcolor: 'background.paper',
  borderRadius: '0.75rem',
  boxShadow: (theme: Theme) => raisedShadow(theme),
} satisfies SxProps<Theme>

/**
 * Light falls from above on every raised surface: a bright top edge, a tight contact shadow, and a wide soft one.
 * Raised means open, newest, or something to press. Reference material stays flat on the page.
 */
const raisedShadow = ({ palette }: Theme): string =>
  palette.mode === 'dark'
    ? `inset 0 1px 0 ${alpha('#ffffff', 0.16)}, 0 2px 4px ${alpha('#000000', 0.4)}, 0 24px 48px -12px ${alpha('#000000', 0.6)}`
    : `inset 0 1px 0 #ffffff, 0 1px 3px ${alpha('#0b2f2b', 0.12)}, 0 24px 48px -16px ${alpha('#0b2f2b', 0.28)}`

/** Motion runs only for people who have not asked for less of it. */
export const MOTION_OK = '@media (prefers-reduced-motion: no-preference)'
