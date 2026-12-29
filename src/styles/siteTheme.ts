import { alpha, createTheme } from '@mui/material'
import type { Theme } from '@mui/material'
import plexSansUrl from '@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2'
import plexMonoUrl from '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'

type Mode = Theme['palette']['mode']

const SANS_FONT = "'IBM Plex Sans Variable', 'Plex Sans Fallback', sans-serif"

/** For names of technologies and dates, the parts of the page a reader scans like data. */
export const MONO_FONT = "'IBM Plex Mono', ui-monospace, Menlo, monospace"

// One object per face, because Emotion merges an array under a single @font-face key into one rule.
export const SITE_FONT_FACES = [
  {
    '@font-face': {
      fontFamily: 'IBM Plex Sans Variable',
      fontStyle: 'normal',
      fontWeight: '100 700',
      fontDisplay: 'swap',
      src: `url(${plexSansUrl}) format('woff2')`,
    },
  },
  {
    // Regular Arial is already as wide as Plex Sans. The bold face is not, so it is resized to keep headings still when the font swaps.
    '@font-face': {
      fontFamily: 'Plex Sans Fallback',
      fontWeight: '100 500',
      src: "local('Arial'), local('ArialMT')",
    },
  },
  {
    '@font-face': {
      fontFamily: 'Plex Sans Fallback',
      fontWeight: '600 700',
      src: "local('Arial Bold'), local('Arial-BoldMT')",
      sizeAdjust: '97.4%',
    },
  },
  {
    '@font-face': {
      fontFamily: 'IBM Plex Mono',
      fontStyle: 'normal',
      fontWeight: 400,
      fontDisplay: 'swap',
      src: `url(${plexMonoUrl}) format('woff2')`,
    },
  },
]

interface SlabColors {
  top: string
  left: string
  right: string
  /** The parts standing on the slab, from the lit face to the shaded one. */
  part: string
  partLeft: string
  partRight: string
}

/** Every color here reads at 4.5:1 or better on the paper color behind code. */
interface CodeColors {
  comment: string
  keyword: string
  string: string
  function: string
  number: string
  type: string
}

interface SitePalette {
  page: string
  paper: string
  ink: string
  softInk: string
  accent: { main: string; dark: string; contrastText: string }
  slab: SlabColors
  pickedSlab: SlabColors
  code: CodeColors
}

/** The one bright color, kept for whatever is picked. */
export const PICKED_COLOR = '#ffc92e'

const PICKED_SLAB: SlabColors = {
  top: PICKED_COLOR,
  left: '#e0a812',
  right: '#bf8c06',
  part: '#0f5a4e',
  partLeft: '#0b463d',
  partRight: '#08352e',
}

export const SITE_PALETTE: Readonly<Record<Mode, SitePalette>> = {
  light: {
    page: '#f4f6f4',
    paper: '#ffffff',
    ink: '#10201c',
    softInk: '#465852',
    accent: { main: '#0f5a4e', dark: '#0b463d', contrastText: '#ffffff' },
    slab: {
      top: '#cfe0d9',
      left: '#a3beb4',
      right: '#86a59a',
      part: '#4d8375',
      partLeft: '#3a6a5e',
      partRight: '#2c564c',
    },
    pickedSlab: PICKED_SLAB,
    code: {
      comment: '#5c6b66',
      keyword: '#7a3b9a',
      string: '#0f6b45',
      function: '#0b5f8a',
      number: '#a8321f',
      type: '#8a4b08',
    },
  },
  dark: {
    page: '#0d1513',
    paper: '#1d2b26',
    ink: '#e9f0ed',
    softInk: '#a3b3ad',
    accent: { main: '#8fd6c1', dark: '#a5e2d0', contrastText: '#0d1513' },
    slab: {
      top: '#2b4a42',
      left: '#1f3731',
      right: '#172a25',
      part: '#6fae9d',
      partLeft: '#4f8778',
      partRight: '#3b6a5d',
    },
    pickedSlab: PICKED_SLAB,
    code: {
      comment: '#94a69f',
      keyword: '#d3a6ee',
      string: '#9bdcae',
      function: '#8ccbf0',
      number: '#f5a894',
      type: '#f0c27a',
    },
  },
}

/**
 * Light falls from above on every raised surface: a bright top edge, a tight contact shadow, and a wide soft one.
 * Raised means open, newest, or something to press. Reference material stays flat on the page.
 */
export const raisedShadow = (mode: Mode): string =>
  mode === 'dark'
    ? `inset 0 1px 0 ${alpha('#ffffff', 0.16)}, 0 2px 4px ${alpha('#000000', 0.4)}, 0 24px 48px -12px ${alpha('#000000', 0.6)}`
    : `inset 0 1px 0 #ffffff, 0 1px 3px ${alpha('#0b2f2b', 0.12)}, 0 24px 48px -16px ${alpha('#0b2f2b', 0.28)}`

const headingStyle = (fontSize: string, lineHeight: number, letterSpacing = '-0.02em') => ({
  fontSize,
  lineHeight,
  letterSpacing,
  fontWeight: 600,
})

export const createSiteTheme = (mode: Mode): Theme => {
  const { page, paper, ink, softInk, accent } = SITE_PALETTE[mode]
  return createTheme({
    palette: {
      mode,
      background: { default: page, paper },
      text: { primary: ink, secondary: softInk },
      divider: alpha(ink, 0.16),
      primary: accent,
    },
    typography: {
      fontFamily: SANS_FONT,
      h1: headingStyle('clamp(2rem, 1.4rem + 2.5vw, 3.25rem)', 1.1),
      h2: headingStyle('clamp(1.75rem, 1.4rem + 1.3vw, 2.375rem)', 1.15),
      h3: headingStyle('clamp(1.5rem, 1.3rem + 0.7vw, 1.75rem)', 1.2),
      h4: headingStyle('1.5rem', 1.25),
      h5: headingStyle('1.25rem', 1.3, '-0.01em'),
      h6: headingStyle('1.125rem', 1.4, '-0.01em'),
      button: { textTransform: 'none', fontWeight: 600 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiCard: { defaultProps: { elevation: 0 } },
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundImage: 'none',
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: 'none',
          }),
        },
      },
      MuiDialog: { styleOverrides: { paper: { boxShadow: raisedShadow(mode) } } },
    },
  })
}
