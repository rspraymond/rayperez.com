import React from 'react'
import { Box, Button, Typography } from '@mui/material'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { helmetJsonLdProp } from 'react-schemaorg'
import { Occupation } from 'schema-dts'
import { Helmet } from 'react-helmet-async'
import HomeSection from './HomeSection'
import resumePdf from '../assets/raymond-perez-software-engineer-resume.pdf'
import { HOME_SECTIONS } from '../constants/paths'
import { toSlug } from '../utils/toSlug'
import { toYearRange } from '../utils/toYearRange'
import {
  HOME_BUTTON_SX,
  HOME_DATA_SX,
  HOME_JUMP_TARGET_SX,
  HOME_TITLE_SX,
  MOTION_OK,
  RAISED_SX,
} from '../styles/homeStyles'
import { BODY_SX, META_SX } from '../styles/sectionStyles'
import type { Experience as ExperienceType } from '../types/contentData'

type ExperiencesProps = {
  experiences: ExperienceType[]
}

/** The job title is the only sign of seniority in the data, so a role without this word shows in the resume but not on Home. */
const SENIOR_TITLE = /\bsenior\b/i

const hasMoreToShow = ({ bullets }: ExperienceType): boolean => bullets.length > 1

const ROLE_PADDING = { px: { xs: 2, md: 3 }, py: 2 } as const

const RoleSummary: React.FC<{ experience: ExperienceType }> = ({ experience }) => {
  const { company, title, duration, bullets } = experience
  const hasMore = hasMoreToShow(experience)
  return (
    <Box>
      <Typography component='h3' sx={HOME_TITLE_SX}>
        {company}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 1.5 }}>
        <Typography component='span' sx={META_SX}>
          {title}
        </Typography>
        <Typography component='span' sx={HOME_DATA_SX}>
          {toYearRange(duration)}
        </Typography>
      </Box>
      <Typography
        component='span'
        // A first look while the role is closed; screen readers get the full list instead.
        aria-hidden={hasMore}
        className='preview'
        sx={{
          ...META_SX,
          mt: 0.5,
          display: 'block',
          ...(hasMore && {
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: { xs: '3', md: '2' },
          }),
        }}
      >
        {bullets[0]}
      </Typography>
    </Box>
  )
}

/** One line of work fits on the page as it is, so there is nothing to open. */
const ShortRole: React.FC<{ experience: ExperienceType }> = ({ experience }) => (
  <Box id={toSlug(experience.company)} sx={{ ...ROLE_PADDING, ...HOME_JUMP_TARGET_SX }}>
    <RoleSummary experience={experience} />
  </Box>
)

/**
 * A native details element, so it opens by click, tap, Enter, or Space, and find in page can open it.
 * A closed role lies flat on the page and an open one rises off it.
 */
const Role: React.FC<{ experience: ExperienceType; defaultOpen: boolean }> = ({
  experience,
  defaultOpen,
}) => (
  <Box
    component='details'
    id={toSlug(experience.company)}
    open={defaultOpen}
    sx={{
      borderRadius: '0.75rem',
      ...HOME_JUMP_TARGET_SX,
      interpolateSize: 'allow-keywords',
      '&::details-content': { blockSize: 0, overflow: 'clip' },
      '&[open]::details-content': { blockSize: 'auto' },
      '&[open]': RAISED_SX,
      '&[open] > summary .preview': { display: 'none' },
      '&[open] > summary svg': { transform: 'rotate(180deg)' },
      [MOTION_OK]: {
        transition: 'background-color 250ms ease, box-shadow 250ms ease',
        '&::details-content': {
          transition: 'block-size 250ms ease, content-visibility 250ms allow-discrete',
        },
        '& > summary svg': { transition: 'transform 250ms ease' },
      },
    }}
  >
    <Box
      component='summary'
      sx={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) auto',
        columnGap: 2,
        alignItems: 'center',
        ...ROLE_PADDING,
        borderRadius: '0.75rem',
        cursor: 'pointer',
        listStyle: 'none',
        '&::-webkit-details-marker': { display: 'none' },
        '&:hover': { bgcolor: 'action.hover' },
        '&:hover svg': { color: 'primary.main' },
        '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main' },
      }}
    >
      <RoleSummary experience={experience} />
      <ExpandMoreIcon sx={{ color: 'text.secondary' }} />
    </Box>
    <Box
      component='ul'
      sx={{
        m: 0,
        pl: { xs: 4.5, md: 5.5 },
        pr: { xs: 2, md: 3 },
        pb: 3,
        display: 'grid',
        gap: 1.25,
        '& ::marker': { color: 'primary.main' },
      }}
    >
      {experience.bullets.map((bullet) => (
        <Typography component='li' key={bullet} sx={BODY_SX}>
          {bullet}
        </Typography>
      ))}
    </Box>
  </Box>
)

/** Home shows only the senior roles; the resume carries the full history. */
const Experiences: React.FC<ExperiencesProps> = ({ experiences }) => {
  const seniorRoles = experiences.filter((experience) => SENIOR_TITLE.test(experience.title))
  // The role with the most work makes the strongest first read; the newest wins a tie.
  const mostWork = Math.max(...seniorRoles.map(({ bullets }) => bullets.length))
  const openIndex = seniorRoles.findIndex(({ bullets }) => bullets.length === mostWork)
  const occupationScripts = seniorRoles.map((experience) =>
    helmetJsonLdProp<Occupation>({
      '@context': 'https://schema.org',
      '@type': 'Occupation',
      name: experience.title,
      responsibilities: experience.bullets.join(' '),
    }),
  )

  return (
    <HomeSection
      section={HOME_SECTIONS.experience}
      aside={
        <React.Fragment>
          <Typography sx={{ ...BODY_SX, mt: 2, color: 'text.secondary' }}>
            Senior roles only. Open one to see the work. My resume has the full history.
          </Typography>
          <Button
            variant='outlined'
            color='inherit'
            href={resumePdf}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Full history in my resume (opens in new window)'
            endIcon={<ArrowOutwardIcon />}
            sx={{ ...HOME_BUTTON_SX, mt: 2.5 }}
          >
            Full history in my resume
          </Button>
        </React.Fragment>
      }
    >
      <Helmet script={occupationScripts} />
      {seniorRoles.length === 0 ? (
        <Typography sx={META_SX}>No experiences to display.</Typography>
      ) : (
        <Box component='ul' sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 0.5 }}>
          {seniorRoles.map((experience, index) => (
            <li key={`${experience.company}-${experience.duration}`}>
              {hasMoreToShow(experience) ? (
                <Role experience={experience} defaultOpen={index === openIndex} />
              ) : (
                <ShortRole experience={experience} />
              )}
            </li>
          ))}
        </Box>
      )}
    </HomeSection>
  )
}

export default Experiences
