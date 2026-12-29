import React, { useMemo } from 'react'
import { Box, Container, CssBaseline, GlobalStyles, ThemeProvider, useTheme } from '@mui/material'
import { Outlet, useMatch } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import SkipLink from './SkipLink'
import { MAIN_CONTENT_ID } from '../constants/paths'
import { HOME_FONT_FACES, toHomeTheme } from '../styles/homeTheme'
import { HOME_COLUMN_MAX_WIDTH } from '../styles/homeStyles'
import { SITE_COLUMN_MAX_WIDTH } from '../styles/sectionStyles'

/**
 * The skip link, the full width header and menu, then the page and the footer.
 * Pages sit in one reading column, except Home, whose bands run the full width of the window and hold their own column.
 */
const SiteLayout: React.FC = () => {
  const isHome = useMatch('/') !== null
  const siteTheme = useTheme()
  const theme = useMemo(() => (isHome ? toHomeTheme(siteTheme) : siteTheme), [isHome, siteTheme])

  return (
    // One provider for every route, so the header keeps its state when a visitor leaves or returns to Home.
    <ThemeProvider theme={theme}>
      {isHome && <GlobalStyles styles={HOME_FONT_FACES} />}
      <CssBaseline />
      <SkipLink />
      {/* The header spans the full window so its sticky bar reads as one layer above the page. */}
      <Header />
      <Container
        maxWidth={false}
        disableGutters={isHome}
        sx={{ maxWidth: isHome ? 'none' : SITE_COLUMN_MAX_WIDTH }}
      >
        <Box
          component='main'
          id={MAIN_CONTENT_ID}
          tabIndex={-1}
          sx={{
            // Navigation focuses main from script; show the ring only when a keyboard user lands here.
            '&:focus': { outline: 'none' },
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 2,
            },
          }}
        >
          <Outlet />
        </Box>
      </Container>
      <Container
        maxWidth={false}
        sx={{ maxWidth: isHome ? HOME_COLUMN_MAX_WIDTH : SITE_COLUMN_MAX_WIDTH }}
      >
        <Footer />
      </Container>
    </ThemeProvider>
  )
}

export default SiteLayout
