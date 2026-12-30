import React from 'react'
import { Box, Container, CssBaseline, GlobalStyles } from '@mui/material'
import { Outlet, useMatch } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import SkipLink from './SkipLink'
import { MAIN_CONTENT_ID } from '../constants/paths'
import { SITE_FONT_FACES } from '../styles/siteTheme'
import { SITE_COLUMN_MAX_WIDTH } from '../styles/sectionStyles'

/**
 * The skip link, the full width header and menu, then the page and the footer.
 * Every page lines up with the header. Home's bands run the full width of the window and hold the same column themselves.
 */
const SiteLayout: React.FC = () => {
  const isHome = useMatch('/') !== null

  return (
    <React.Fragment>
      <GlobalStyles styles={SITE_FONT_FACES} />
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
      <Container maxWidth={false} sx={{ maxWidth: SITE_COLUMN_MAX_WIDTH }}>
        <Footer />
      </Container>
    </React.Fragment>
  )
}

export default SiteLayout
