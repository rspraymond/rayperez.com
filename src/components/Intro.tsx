import React from 'react'
import { Box, Button, Typography } from '@mui/material'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import StackExplorer from './StackExplorer'
import profileImage from '../assets/raymond-perez.jpg'
import resumePdf from '../assets/raymond-perez-software-engineer-resume.pdf'
import { PROFILE } from '../constants/profile'
import { HOME_BUTTON_SX, HOME_COLUMN_SX, HOME_LEAD_SX, HOME_NAME_SX } from '../styles/homeStyles'

const PHOTO_SIZE = 72

const NEW_WINDOW = { target: '_blank', rel: 'noopener noreferrer' } as const

const PROFILE_LINKS = [
  { label: 'LinkedIn', href: PROFILE.linkedinUrl, Icon: LinkedInIcon },
  { label: 'GitHub', href: PROFILE.githubUrl, Icon: GitHubIcon },
] as const

/**
 * The page heading and introduction for the home route, beside the stack. It renders outside the route's Suspense,
 * so it must stay light. The photo is a plain img rather than LazyImage, which would flash a spinner inside the small circle.
 */
const Intro: React.FC = () => (
  <Box
    sx={{
      ...HOME_COLUMN_SX,
      display: 'grid',
      gridTemplateColumns: {
        xs: 'minmax(0, 1fr)',
        md: 'minmax(0, 4fr) minmax(0, 6fr)',
        lg: 'minmax(0, 5fr) minmax(0, 6fr)',
      },
      gridTemplateAreas: {
        xs: '"intro" "stack" "work"',
        md: '"intro stack" "work work"',
      },
      alignItems: 'center',
      columnGap: { md: 4, lg: 6 },
      rowGap: { xs: 3, md: 3 },
      pt: { xs: 4, md: 4 },
      pb: { xs: 2, md: 4 },
    }}
  >
    <Box sx={{ gridArea: 'intro' }}>
      <Box
        component='img'
        src={profileImage}
        alt={`${PROFILE.name}'s profile picture`}
        width={PHOTO_SIZE}
        height={PHOTO_SIZE}
        loading='eager'
        decoding='async'
        sx={{
          display: 'block',
          width: PHOTO_SIZE,
          height: PHOTO_SIZE,
          mb: 2,
          borderRadius: '50%',
          objectFit: 'cover',
          bgcolor: 'action.hover',
          // Hides the broken image glyph and alt text if the photo fails; the name below it still identifies the person.
          color: 'transparent',
        }}
      />
      <Typography component='h1' sx={HOME_NAME_SX}>
        {PROFILE.name}
      </Typography>
      <Typography component='p' sx={{ ...HOME_LEAD_SX, mt: 2 }}>
        {PROFILE.tagline}
      </Typography>
      <Typography sx={{ mt: 1.5, color: 'text.secondary' }}>
        Now a senior software engineer at {PROFILE.employer.name} ({PROFILE.employer.alternateName}
        ).
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 3 }}>
        <Button
          variant='contained'
          disableElevation
          href={`mailto:${PROFILE.email}`}
          startIcon={<MailOutlineIcon />}
          sx={HOME_BUTTON_SX}
        >
          Email me
        </Button>
        <Button
          variant='outlined'
          color='inherit'
          href={resumePdf}
          {...NEW_WINDOW}
          aria-label='Resume (opens in new window)'
          sx={HOME_BUTTON_SX}
        >
          Resume
        </Button>
        {PROFILE_LINKS.map(({ label, href, Icon }) => (
          <Button
            key={label}
            color='inherit'
            href={href}
            {...NEW_WINDOW}
            aria-label={`${label} (opens in new window)`}
            startIcon={<Icon />}
            sx={{ ...HOME_BUTTON_SX, px: 1.25 }}
          >
            {label}
          </Button>
        ))}
      </Box>
    </Box>
    <StackExplorer />
  </Box>
)

export default Intro
