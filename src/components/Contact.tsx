import React, { useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import GitHubIcon from '@mui/icons-material/GitHub'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import HomeSection from './HomeSection'
import { HOME_SECTIONS } from '../constants/paths'
import { PROFILE } from '../constants/profile'
import { HOME_BUTTON_SX } from '../styles/homeStyles'
import { BODY_SX } from '../styles/sectionStyles'

type CopyState = 'idle' | 'copied' | 'failed'

const COPY_STATUS: Record<CopyState, string> = {
  idle: '',
  copied: 'Copied. Paste it into your email app.',
  failed: `Your browser blocked the copy. The address is ${PROFILE.email}.`,
}

const Contact: React.FC = () => {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  const copyAddress = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopyState('copied')
    } catch {
      // Browsers refuse clipboard access on insecure pages or without permission, so the address is shown instead.
      setCopyState('failed')
    }
  }

  return (
    <HomeSection
      section={HOME_SECTIONS.contact}
      aside={
        <Typography sx={{ ...BODY_SX, mt: 2, color: 'text.secondary' }}>
          Have a role, a project, or a question about something I wrote? Send me an email.
        </Typography>
      }
    >
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
        <Button
          variant='contained'
          disableElevation
          href={`mailto:${PROFILE.email}`}
          startIcon={<MailOutlineIcon />}
          sx={HOME_BUTTON_SX}
        >
          {PROFILE.email}
        </Button>
        <Button
          variant='outlined'
          color='inherit'
          onClick={copyAddress}
          startIcon={<ContentCopyIcon />}
          sx={HOME_BUTTON_SX}
        >
          Copy address
        </Button>
        <Button
          color='inherit'
          href={PROFILE.siteSourceUrl}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='Source code of this site (opens in new window)'
          startIcon={<GitHubIcon />}
          sx={{ ...HOME_BUTTON_SX, px: 1.5 }}
        >
          Source code of this site
        </Button>
      </Box>
      {/* The line keeps its height while empty, so the message does not push the page. */}
      <Typography role='status' sx={{ mt: 1.5, minHeight: '1.5em' }}>
        {COPY_STATUS[copyState]}
      </Typography>
    </HomeSection>
  )
}

export default Contact
