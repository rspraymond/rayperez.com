import React from 'react'
import { Box } from '@mui/material'
import type { SystemStyleObject } from '@mui/system'
import type { Theme } from '@mui/material'
import { HOME_DATA_SX, HOME_TITLE_SX, MOTION_OK, RAISED_SX } from '../styles/homeStyles'
import { PICKED_COLOR } from '../styles/siteTheme'
import { VISUALLY_HIDDEN_SX } from '../styles/sectionStyles'

interface PickOptionProps {
  /** Radio buttons that share a group name exclude each other and share the arrow keys. */
  group: string
  name: string
  detail: string
  picked: boolean
  onPick: () => void
  /** The id of the panel that shows what was picked. */
  controls: string
  sx?: SystemStyleObject<Theme>
}

/** A native radio button drawn as a labeled box, so keyboards and screen readers work without extra code. */
const PickOption: React.FC<PickOptionProps> = ({
  group,
  name,
  detail,
  picked,
  onPick,
  controls,
  sx = {},
}) => (
  <Box
    component='label'
    sx={{
      display: 'block',
      px: 1.5,
      py: 1,
      borderRadius: '0.5rem',
      cursor: 'pointer',
      ...(picked ? RAISED_SX : { '&:hover': { bgcolor: 'action.hover' } }),
      '&:has(input:focus-visible)': { outline: '3px solid', outlineColor: 'primary.main' },
      [MOTION_OK]: { transition: 'background-color 220ms ease, box-shadow 220ms ease' },
      ...sx,
    }}
  >
    <Box
      component='input'
      type='radio'
      name={group}
      checked={picked}
      aria-controls={controls}
      onChange={onPick}
      sx={{ ...VISUALLY_HIDDEN_SX, m: 0, appearance: 'none' }}
    />
    <Box
      component='span'
      sx={{
        ...HOME_TITLE_SX,
        fontSize: '1.0625rem',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        '&::after': picked
          ? { content: '""', width: 10, height: 10, borderRadius: '2px', bgcolor: PICKED_COLOR }
          : {},
      }}
    >
      {name}
    </Box>{' '}
    <Box
      component='span'
      sx={{ ...HOME_DATA_SX, fontSize: '0.8125rem', lineHeight: 1.45, display: 'block' }}
    >
      {detail}
    </Box>
  </Box>
)

export default PickOption
