import type { SxProps, Theme } from '@mui/material'
import { SITE_COLUMN_MAX_WIDTH } from './sectionStyles'
import { MONO_FONT, raisedShadow } from './siteTheme'

export const HOME_COLUMN_SX = {
  width: '100%',
  maxWidth: SITE_COLUMN_MAX_WIDTH,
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
  color: 'text.primary',
  // Lands a jump with the section's own edge under the sticky header, which phones do not have.
  scrollMarginTop: { sm: '4.25rem' },
  // A jump focuses the whole section, where a ring around the full band would say nothing.
  '&:focus': { outline: 'none' },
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

/** The first project and the newest article. */
export const HOME_FEATURE_TITLE_SX = {
  ...HOME_TITLE_SX,
  fontSize: '1.625rem',
} satisfies SxProps<Theme>

export const HOME_OPTION_TITLE_SX = {
  ...HOME_TITLE_SX,
  fontSize: '1.0625rem',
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

export const HOME_OPTION_DETAIL_SX = {
  ...HOME_DATA_SX,
  fontSize: '0.8125rem',
  lineHeight: 1.45,
} satisfies SxProps<Theme>

/** A role or project a stack link jumps to. */
export const HOME_JUMP_TARGET_SX = {
  scrollMarginTop: '6rem',
  '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 4 },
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
  boxShadow: (theme: Theme) => raisedShadow(theme.palette.mode),
} satisfies SxProps<Theme>

/** Motion runs only for people who have not asked for less of it. */
export const MOTION_OK = '@media (prefers-reduced-motion: no-preference)'
