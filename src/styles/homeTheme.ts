import { alpha, createTheme } from '@mui/material'
import type { Theme } from '@mui/material'
import plexSansUrl from '@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2'
import plexMonoUrl from '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'

type Mode = Theme['palette']['mode']

const SANS_FONT = "'IBM Plex Sans Variable', 'Plex Sans Fallback', sans-serif"

/** For names of technologies and dates, the parts of the page a reader scans like data. */
export const MONO_FONT = "'IBM Plex Mono', ui-monospace, Menlo, monospace"

// One object per face, because Emotion merges an array under a single @font-face key into one rule.
export const HOME_FONT_FACES = [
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

interface HomePalette {
  page: string
  paper: string
  ink: string
  softInk: string
  accent: { main: string; dark: string; contrastText: string }
  slab: SlabColors
  pickedSlab: SlabColors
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

export const HOME_PALETTE: Readonly<Record<Mode, HomePalette>> = {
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
  },
}

/** The site theme in the home colors and type, so shared styles that use theme tokens pick them up here only. */
export const toHomeTheme = ({ palette: { mode }, shape, components }: Theme): Theme => {
  const { page, paper, ink, softInk, accent } = HOME_PALETTE[mode]
  return createTheme({
    palette: {
      mode,
      background: { default: page, paper },
      text: { primary: ink, secondary: softInk },
      divider: alpha(ink, 0.16),
      primary: accent,
    },
    typography: { fontFamily: SANS_FONT },
    shape,
    components,
  })
}
