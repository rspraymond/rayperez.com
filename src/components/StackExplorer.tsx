import React, { useState } from 'react'
import { Box, Link, Typography } from '@mui/material'
import PickOption from './PickOption'
import StackDrawing from './StackDrawing'
import RouterLinkRef from '../utils/RouterLink'
import { slabCenter } from '../utils/stackGeometry'
import { toSlug } from '../utils/toSlug'
import stackData from '../data/content/stack.json'
import { HOME_DATA_SX, HOME_TITLE_SX, RAISED_SX } from '../styles/homeStyles'
import { BODY_SX, TEXT_LINK_PROPS, VISUALLY_HIDDEN_SX } from '../styles/sectionStyles'
import type { StackLayer } from '../types/stack'

const LAYERS = stackData as StackLayer[]
const LAYER_IDS = LAYERS.map((layer) => layer.id)
const PANEL_ID = 'stack-work'

/** Room for the longest entry, so the page below holds still when a layer with shorter entries is picked. */
const WORK_MIN_HEIGHT = { md: '4lh', lg: '3lh' }

const SOURCE_LINK_SX = {
  ...HOME_DATA_SX,
  ...TEXT_LINK_PROPS.sx,
  color: 'primary.main',
  position: 'relative',
  // A 44px touch target, mostly above the text so it does not cover the sentence below.
  '&::after': { content: '""', position: 'absolute', inset: '-1.25rem 0 -0.4rem' },
} as const

/**
 * Pick a layer of the stack to see the work behind it. Each company or project name links to its entry further down.
 */
const StackExplorer: React.FC = () => {
  const [pickedId, setPickedId] = useState<StackLayer['id']>('services')
  const picked = LAYERS.find((layer) => layer.id === pickedId) ?? LAYERS[0]

  return (
    <React.Fragment>
      <Box
        component='fieldset'
        sx={{
          gridArea: 'stack',
          minWidth: 0,
          m: 0,
          p: 0,
          border: 0,
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'minmax(0, 6fr) minmax(0, 5fr)',
            md: 'repeat(2, minmax(0, 1fr))',
            lg: 'minmax(0, 6fr) minmax(0, 5fr)',
          },
          columnGap: 2,
          rowGap: 1,
        }}
      >
        <Box component='legend' sx={VISUALLY_HIDDEN_SX}>
          Pick a layer of the stack
        </Box>
        <Box sx={{ maxWidth: { xs: 240, sm: 'none' }, width: '100%', mx: 'auto' }}>
          <StackDrawing layerIds={LAYER_IDS} picked={pickedId} onPick={setPickedId} />
        </Box>
        <Box
          sx={{
            position: 'relative',
            display: { xs: 'grid', sm: 'block' },
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 1,
          }}
        >
          {LAYERS.map(({ id, name, technologies }, index) => (
            <PickOption
              key={id}
              group='stack-layer'
              name={name}
              detail={technologies.join(', ')}
              picked={id === pickedId}
              onPick={() => setPickedId(id)}
              controls={PANEL_ID}
              sx={{
                position: { sm: 'absolute' },
                top: { sm: `${slabCenter(index) * 100}%` },
                left: 0,
                right: 0,
                transform: { sm: 'translateY(-50%)' },
              }}
            />
          ))}
        </Box>
      </Box>
      <Box
        id={PANEL_ID}
        aria-live='polite'
        sx={{ ...RAISED_SX, gridArea: 'work', px: { xs: 2.5, md: 4 }, py: { xs: 2.5, md: 3 } }}
      >
        <Typography component='h2' sx={HOME_TITLE_SX}>
          {picked.name} work
        </Typography>
        <Box
          component='ul'
          sx={{
            m: 0,
            mt: 1.5,
            p: 0,
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
            columnGap: 5,
            rowGap: 2,
          }}
        >
          {picked.work.map(({ source, text }) => (
            <Box component='li' key={source}>
              <Link
                component={RouterLinkRef}
                to={{ pathname: '/', hash: toSlug(source) }}
                {...TEXT_LINK_PROPS}
                sx={SOURCE_LINK_SX}
              >
                {source}
              </Link>
              <Typography sx={{ ...BODY_SX, minHeight: WORK_MIN_HEIGHT }}>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </React.Fragment>
  )
}

export default StackExplorer
