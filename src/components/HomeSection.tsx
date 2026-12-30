import React from 'react'
import { Box, Typography } from '@mui/material'
import {
  HOME_ASIDE_GRID_SX,
  HOME_COLUMN_SX,
  HOME_HEADING_SX,
  HOME_SECTION_SX,
} from '../styles/homeStyles'

interface HomeSectionProps {
  section: { id: string; title: string }
  /** Sits under the heading in a left column that stays in view while the content beside it scrolls. */
  aside?: React.ReactNode
  children: React.ReactNode
}

/** A full width band of the home page with its heading. It is the jump target for the menu and the search palette. */
const HomeSection: React.FC<HomeSectionProps> = ({ section: { id, title }, aside, children }) => {
  const headingId = `${id}-heading`
  const heading = (
    <Typography component='h2' id={headingId} sx={HOME_HEADING_SX}>
      {title}
    </Typography>
  )

  return (
    <Box component='section' id={id} aria-labelledby={headingId} sx={HOME_SECTION_SX}>
      {aside ? (
        <Box
          sx={{
            ...HOME_COLUMN_SX,
            ...HOME_ASIDE_GRID_SX,
          }}
        >
          <Box sx={{ position: { md: 'sticky' }, top: '7rem' }}>
            {heading}
            {aside}
          </Box>
          <Box>{children}</Box>
        </Box>
      ) : (
        <Box sx={HOME_COLUMN_SX}>
          {heading}
          {children}
        </Box>
      )}
    </Box>
  )
}

export default HomeSection
