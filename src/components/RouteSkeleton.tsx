import React from 'react'
import { Box, Skeleton, Stack, Typography } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'
import {
  HOME_ASIDE_GRID_SX,
  HOME_COLUMN_SX,
  HOME_HEADING_SX,
  HOME_SECTION_SX,
  HOME_TITLE_SX,
} from '../styles/homeStyles'
import {
  ARTICLE_CONTENTS_SX,
  ARTICLE_GRID_SX,
  BODY_SX,
  READING_COLUMN_MAX_WIDTH,
  ITEM_GAP,
  ITEM_TITLE_SX,
  META_SX,
  PAGE_SX,
  PAGE_STACK_SPACING,
  SECTION_LABEL_SX,
  SECTION_SX,
} from '../styles/sectionStyles'

interface BarProps {
  sx: SxProps<Theme>
  width: string
}

/**
 * A text skeleton takes its height from the font size and line height of the text it stands in for.
 * Animation is off because the chunk usually arrives within a second, so motion would only add flicker.
 */
const Bar: React.FC<BarProps> = ({ sx, width }) => (
  <Skeleton variant='text' animation={false} width={width} sx={sx} />
)

interface SectionSkeletonProps {
  items: number
  bodyLines: number
  gap: number
}

export const SectionSkeleton: React.FC<SectionSkeletonProps> = ({ items, bodyLines, gap }) => (
  <Box sx={SECTION_SX}>
    <Bar sx={SECTION_LABEL_SX} width='7ch' />
    <Stack spacing={gap}>
      {Array.from({ length: items }, (_, item) => (
        <Box key={item}>
          <Bar sx={ITEM_TITLE_SX} width='45%' />
          <Bar sx={META_SX} width='30%' />
          {Array.from({ length: bodyLines }, (_, line) => (
            <Bar key={line} sx={BODY_SX} width={line === bodyLines - 1 ? '70%' : '95%'} />
          ))}
        </Box>
      ))}
    </Stack>
  </Box>
)

/**
 * Stands in for Home's sections while the Home chunk loads; the route already shows Intro above it.
 * It draws Experience, the only section in view that early: heading and note, then the closed roles.
 * The full viewport height keeps the footer out of view so it cannot jump when the real sections arrive.
 */
export const HomeSectionsSkeleton: React.FC = () => (
  <Box aria-busy='true' sx={{ ...HOME_SECTION_SX, minHeight: '100vh' }}>
    <Box sx={{ ...HOME_COLUMN_SX, ...HOME_ASIDE_GRID_SX }}>
      <Box>
        <Bar sx={HOME_HEADING_SX} width='60%' />
        <Bar sx={{ ...BODY_SX, mt: 2 }} width='95%' />
        <Bar sx={BODY_SX} width='70%' />
      </Box>
      <Stack spacing={0.5}>
        {Array.from({ length: 6 }, (_, role) => (
          <Box key={role} sx={{ px: { xs: 2, md: 3 }, py: 2 }}>
            <Bar sx={HOME_TITLE_SX} width='35%' />
            <Bar sx={META_SX} width='45%' />
            <Bar sx={{ ...META_SX, mt: 0.5 }} width='85%' />
          </Box>
        ))}
      </Stack>
    </Box>
  </Box>
)

export const AboutSkeleton: React.FC = () => (
  <Box aria-busy='true' sx={{ ...PAGE_SX, maxWidth: READING_COLUMN_MAX_WIDTH, minHeight: '100vh' }}>
    <Stack spacing={PAGE_STACK_SPACING}>
      <Typography variant='h1' component='div'>
        <Skeleton variant='text' animation={false} width='60%' />
      </Typography>
      <Box>
        {Array.from({ length: 5 }, (_, line) => (
          <Bar key={line} sx={BODY_SX} width={line === 4 ? '60%' : '100%'} />
        ))}
      </Box>
      <SectionSkeleton items={1} bodyLines={2} gap={ITEM_GAP} />
    </Stack>
  </Box>
)

/** Articles and case studies: the breadcrumb, title, share row, and byline, then the opening text beside the contents list. */
export const ArticleSkeleton: React.FC = () => (
  <Box aria-busy='true' sx={{ ...PAGE_SX, ...ARTICLE_GRID_SX, minHeight: '100vh' }}>
    <Stack spacing={PAGE_STACK_SPACING} sx={{ gridArea: 'intro' }}>
      <Bar sx={BODY_SX} width='14rem' />
      <Typography variant='h1' component='div'>
        <Skeleton animation={false} width='70%' />
      </Typography>
      <Box sx={{ height: 40 }} />
      <Typography variant='body2' component='div'>
        <Skeleton animation={false} width='12rem' />
        <Skeleton animation={false} width='5rem' />
      </Typography>
    </Stack>
    <Box sx={ARTICLE_CONTENTS_SX} />
    <Box sx={{ gridArea: 'body' }}>
      {Array.from({ length: 8 }, (_, line) => (
        <Bar key={line} sx={BODY_SX} width={line === 7 ? '60%' : '100%'} />
      ))}
    </Box>
  </Box>
)
