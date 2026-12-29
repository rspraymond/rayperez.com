import React from 'react'
import { Box, Button, Typography } from '@mui/material'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import RouterLinkRef from '../utils/RouterLink'
import HomeSection from './HomeSection'
import SystemDiagram from './SystemDiagram'
import { HOME_SECTIONS } from '../constants/paths'
import { PROJECT_SCREENS } from '../constants/projectScreens'
import {
  HOME_BUTTON_SX,
  HOME_DATA_SX,
  HOME_TITLE_SX,
  MOTION_OK,
  RAISED_SX,
} from '../styles/homeStyles'
import { BODY_SX } from '../styles/sectionStyles'
import { toSlug } from '../utils/toSlug'
import type { Project } from '../types/contentData'

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const

/** Repeated link text like "Visit site" gets an accessible name that adds the project, so screen reader link lists stay distinct. */
const ProjectLinks: React.FC<{ project: Project }> = ({
  project: { title, liveUrl, caseStudyUrl, githubUrl },
}) => (
  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 'auto', pt: 2 }}>
    {caseStudyUrl && (
      <Button
        variant='contained'
        disableElevation
        component={RouterLinkRef}
        to={caseStudyUrl}
        aria-label={`Read the case study: ${title}`}
        sx={HOME_BUTTON_SX}
      >
        Read the case study
      </Button>
    )}
    <Button
      variant='outlined'
      color='inherit'
      href={liveUrl}
      aria-label={`Visit site: ${title} (opens in new window)`}
      endIcon={<ArrowOutwardIcon />}
      {...externalProps}
      sx={HOME_BUTTON_SX}
    >
      Visit site
    </Button>
    {githubUrl && (
      <Button
        color='inherit'
        href={githubUrl}
        aria-label={`Source code: ${title} (opens in new window)`}
        {...externalProps}
        sx={HOME_BUTTON_SX}
      >
        Source code
      </Button>
    )}
  </Box>
)

/** Opens the site for mouse and touch. The Visit site button already does that for keyboards and screen readers, so this copy stays out of their way. */
const Screen: React.FC<{ src: string; href: string }> = ({ src, href }) => (
  <Box
    component='a'
    href={href}
    {...externalProps}
    tabIndex={-1}
    aria-hidden='true'
    sx={{
      ...RAISED_SX,
      display: 'block',
      overflow: 'hidden',
      '&:hover img': { transform: 'scale(1.02)' },
      [MOTION_OK]: { '& img': { transition: 'transform 250ms ease' } },
    }}
  >
    <Box
      component='img'
      src={src}
      alt=''
      loading='lazy'
      decoding='async'
      // Holds the space until the image loads, so jumping to a section below lands in the right place.
      sx={{ display: 'block', width: '100%', aspectRatio: '1440 / 900' }}
    />
  </Box>
)

/** The first project leads across the row with its system drawn beneath it; the rest pair up below. */
const Projects: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <HomeSection section={HOME_SECTIONS.projects}>
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
        columnGap: 6,
        rowGap: { xs: 7, md: 9 },
        mt: { xs: 3, md: 4 },
      }}
    >
      {projects.map((project, index) => {
        const leads = index === 0
        const screen = PROJECT_SCREENS[project.title]
        return (
          <Box
            component='article'
            id={toSlug(project.title)}
            key={project.title}
            sx={{
              scrollMarginTop: '6rem',
              display: 'grid',
              columnGap: 6,
              rowGap: 3,
              gridColumn: { md: leads ? '1 / -1' : 'auto' },
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: leads && screen ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
              },
              // Beside each other, projects line up their buttons whatever the length of the text above them.
              gridTemplateRows: leads ? 'none' : 'auto 1fr',
              alignItems: leads ? 'center' : 'stretch',
            }}
          >
            {screen && <Screen src={screen} href={project.liveUrl} />}
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography
                component='h3'
                sx={{ ...HOME_TITLE_SX, ...(leads && { fontSize: '1.625rem' }) }}
              >
                {project.title}
              </Typography>
              <Typography sx={{ ...BODY_SX, mt: 1 }}>{project.description}</Typography>
              <Typography sx={{ ...HOME_DATA_SX, mt: 1.5 }}>
                {project.technologies.join(', ')}
              </Typography>
              <ProjectLinks project={project} />
            </Box>
            {leads && project.system && (
              <Box sx={{ gridColumn: '1 / -1', mt: { md: 2 } }}>
                <SystemDiagram title={project.title} system={project.system} />
              </Box>
            )}
          </Box>
        )
      })}
    </Box>
  </HomeSection>
)

export default Projects
