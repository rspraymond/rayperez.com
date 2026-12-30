import React, { useId, useState } from 'react'
import { Box, Typography } from '@mui/material'
import type { Theme } from '@mui/material'
import type { SystemStyleObject } from '@mui/system'
import PickOption from './PickOption'
import { HOME_TITLE_SX, RAISED_SX } from '../styles/homeStyles'
import { BODY_SX } from '../styles/sectionStyles'
import type { ProjectSystem, SystemPart } from '../types/contentData'

const RAIL_WIDTH = '1.5rem'

/** Lit lines trace the picked part's requests; the rest stay in the background. */
const lineColor = (lit: boolean): string => (lit ? 'primary.main' : 'text.secondary')
const lineOpacity = (lit: boolean): number => (lit ? 1 : 0.35)

/** A line with an arrowhead: down the left rail on phones, where the parts stack, and right once they sit side by side. */
const Arrow: React.FC<{ lit: boolean }> = ({ lit }) => (
  <Box
    aria-hidden='true'
    sx={{
      position: 'relative',
      ml: { xs: `calc(${RAIL_WIDTH} / 4 - 1px)`, md: 0 },
      mr: { md: 0.75 },
      width: { xs: '2px', md: 'auto' },
      height: { xs: 24, md: '2px' },
      mb: { xs: 0.5, md: 0 },
      bgcolor: lineColor(lit),
      opacity: lineOpacity(lit),
      '&::after': {
        content: '""',
        position: 'absolute',
        right: { xs: -3, md: 0 },
        bottom: { xs: 0, md: -3 },
        width: 8,
        height: 8,
        borderTop: '2px solid',
        borderRight: '2px solid',
        borderColor: lineColor(lit),
        transform: { xs: 'rotate(135deg)', md: 'rotate(45deg)' },
      },
    }}
  />
)

interface BracketProps {
  /** One flag per way in, from the top: whether its line is lit. */
  lit: readonly boolean[]
  toPath: (rowCenter: number) => string
  sx: SystemStyleObject<Theme>
}

/** Joins every way in to one line. Each row is the same height, so its center is a plain share of the whole. */
const Bracket: React.FC<BracketProps> = ({ lit, toPath, sx }) => (
  <Box
    component='svg'
    aria-hidden='true'
    viewBox='0 0 100 100'
    preserveAspectRatio='none'
    sx={{ width: '100%', height: '100%', overflow: 'visible', ...sx }}
  >
    {lit
      .map((isLit, row) => ({ isLit, row }))
      // Lit lines draw last, over the shared stretch of the others.
      .sort((one, other) => Number(one.isLit) - Number(other.isLit))
      .map(({ isLit, row }) => (
        <Box
          component='path'
          key={`${row}-${isLit}`}
          d={toPath(((row + 0.5) / lit.length) * 100)}
          vectorEffect='non-scaling-stroke'
          sx={{
            fill: 'none',
            stroke: ({ palette }) => (isLit ? palette.primary.main : palette.text.secondary),
            strokeWidth: 2,
            opacity: lineOpacity(isLit),
          }}
        />
      ))}
  </Box>
)

interface SystemDiagramProps {
  title: string
  system: ProjectSystem
}

/** The parts of a project in the order a request meets them. Pick one to light its path and read the decision behind it. */
const SystemDiagram: React.FC<SystemDiagramProps> = ({
  title,
  system: { entryPoints, application, store },
}) => {
  const [picked, setPicked] = useState<SystemPart>(application)
  const groupId = useId()
  const panelId = `${groupId}-decision`
  // Every way in leads to the application, so picking the application lights them all.
  const litEntries = entryPoints.map((part) => part === picked || picked === application)

  const renderPart = (part: SystemPart): React.ReactElement => (
    <PickOption
      key={part.name}
      group={groupId}
      name={part.name}
      detail={part.detail}
      picked={part === picked}
      onPick={() => setPicked(part)}
      controls={panelId}
      sx={{
        px: 2.5,
        py: 1.5,
        // Flat parts keep an outline, so the drawing still reads as connected boxes.
        ...(part !== picked && {
          boxShadow: ({ palette }) => `inset 0 0 0 1px ${palette.divider}`,
        }),
      }}
    />
  )

  return (
    <Box component='fieldset' sx={{ minWidth: 0, m: 0, p: 0, border: 0 }}>
      <Typography component='legend' sx={{ ...HOME_TITLE_SX, p: 0, mb: 2 }}>
        How {title} fits together
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'minmax(0, 5fr) 2.5rem minmax(0, 4fr) 2.5rem minmax(0, 4fr)',
          },
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: `${RAIL_WIDTH} minmax(0, 1fr)`,
              md: 'minmax(0, 1fr) 2rem',
            },
          }}
        >
          <Bracket
            lit={litEntries}
            toPath={(center) => `M100 ${center}H25V100`}
            sx={{ display: { md: 'none' } }}
          />
          <Box sx={{ display: 'grid', gridAutoRows: '1fr' }}>
            {entryPoints.map((part) => (
              <Box key={part.name} sx={{ py: 0.75 }}>
                {renderPart(part)}
              </Box>
            ))}
          </Box>
          <Bracket
            lit={litEntries}
            toPath={(center) => `M0 ${center}H100V50`}
            sx={{ display: { xs: 'none', md: 'block' } }}
          />
        </Box>
        <Arrow lit={litEntries.includes(true)} />
        {renderPart(application)}
        <Arrow lit />
        {renderPart(store)}
      </Box>
      <Box
        id={panelId}
        aria-live='polite'
        sx={{ ...RAISED_SX, mt: 3, px: { xs: 2.5, md: 4 }, py: { xs: 2.5, md: 3 } }}
      >
        <Typography component='h4' sx={HOME_TITLE_SX}>
          {picked.name}
        </Typography>
        {/* Room for the longest decision, so the page below holds still. Phones skip it, where it would leave a gap. */}
        <Typography
          sx={{
            ...BODY_SX,
            mt: 0.5,
            maxWidth: '44rem',
            minHeight: { sm: '3lh', md: '2lh' },
          }}
        >
          {picked.decision}
        </Typography>
      </Box>
    </Box>
  )
}

export default SystemDiagram
