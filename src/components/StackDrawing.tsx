import React from 'react'
import { Box } from '@mui/material'
import { MOTION_OK } from '../styles/homeStyles'
import { SITE_PALETTE } from '../styles/siteTheme'
import {
  HEIGHT,
  LAYER_GAP,
  project,
  SLAB_SIZE,
  SLAB_THICKNESS,
  slabOffset,
  toPoints,
  WIDTH,
  X_SCALE,
  Y_SCALE,
} from '../utils/stackGeometry'
import type { Point } from '../utils/stackGeometry'
import type { StackLayer } from '../types/stack'

type LayerId = StackLayer['id']

interface BlockProps {
  x: number
  y: number
  width: number
  depth: number
  height: number
  base?: number
  kind?: 'slab' | 'part'
}

/** A box seen from above, lit from the top: a bright lid, a middle left face, and a dark right face. */
const Block: React.FC<BlockProps> = ({ x, y, width, depth, height, base = 0, kind = 'part' }) => {
  const lid = base + height
  const [right, front, left] = [
    [x + width, y],
    [x + width, y + depth],
    [x, y + depth],
  ] as const
  return (
    <g>
      <polygon
        className={`${kind}-top`}
        points={toPoints([
          project(x, y, lid),
          project(...right, lid),
          project(...front, lid),
          project(...left, lid),
        ])}
      />
      <polygon
        className={`${kind}-left`}
        points={toPoints([
          project(...left, lid),
          project(...front, lid),
          project(...front, base),
          project(...left, base),
        ])}
      />
      <polygon
        className={`${kind}-right`}
        points={toPoints([
          project(...front, lid),
          project(...right, lid),
          project(...right, base),
          project(...front, base),
        ])}
      />
    </g>
  )
}

const Cylinder: React.FC<{ x: number; y: number; radius: number; height: number }> = ({
  x,
  y,
  radius,
  height,
}) => {
  const [cx, bottom] = project(x, y, 0)
  const rx = radius * X_SCALE * 1.2
  const ry = radius * Y_SCALE * 1.4
  const top = bottom - height
  return (
    <g>
      <path
        className='part-left'
        d={`M${cx - rx} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom}V${top}Z`}
      />
      <path
        className='part-right'
        d={`M${cx} ${top}V${bottom + ry}A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom}V${top}Z`}
      />
      <ellipse className='part-top' cx={cx} cy={top} rx={rx} ry={ry} />
    </g>
  )
}

const Wire: React.FC<{ from: Point; to: Point }> = ({ from, to }) => {
  const [x1, y1] = project(...from, 0)
  const [x2, y2] = project(...to, 0)
  return <line className='wire' x1={x1} y1={y1} x2={x2} y2={y2} />
}

/** What stands on each slab: screens, connected services, databases, and a rack of containers. */
const PARTS: Record<LayerId, React.ReactNode> = {
  interface: (
    <React.Fragment>
      <Block x={12} y={14} width={76} depth={12} height={3} />
      <Block x={12} y={32} width={24} depth={54} height={3} />
      <Block x={42} y={32} width={46} depth={24} height={3} />
      <Block x={42} y={62} width={20} depth={24} height={3} />
      <Block x={68} y={62} width={20} depth={24} height={3} />
    </React.Fragment>
  ),
  services: (
    <React.Fragment>
      <Wire from={[50, 50]} to={[22, 22]} />
      <Wire from={[50, 50]} to={[80, 24]} />
      <Wire from={[50, 50]} to={[24, 80]} />
      <Wire from={[50, 50]} to={[80, 80]} />
      <Block x={13} y={13} width={18} depth={18} height={9} />
      <Block x={71} y={15} width={18} depth={18} height={9} />
      <Block x={38} y={38} width={24} depth={24} height={15} />
      <Block x={15} y={71} width={18} depth={18} height={9} />
      <Block x={71} y={71} width={18} depth={18} height={9} />
    </React.Fragment>
  ),
  data: (
    <React.Fragment>
      <Cylinder x={28} y={28} radius={14} height={13} />
      <Cylinder x={72} y={36} radius={14} height={20} />
      <Cylinder x={36} y={74} radius={14} height={16} />
      <Block x={62} y={68} width={26} depth={7} height={7} />
      <Block x={62} y={80} width={26} depth={7} height={7} />
    </React.Fragment>
  ),
  infrastructure: (
    <React.Fragment>
      {[14, 42, 70].flatMap((y) =>
        [14, 42, 70].map((x) => (
          <Block key={`${x}-${y}`} x={x} y={y} width={18} depth={18} height={8} />
        )),
      )}
    </React.Fragment>
  ),
}

interface StackDrawingProps {
  layerIds: readonly LayerId[]
  picked: LayerId
  onPick: (id: LayerId) => void
}

/**
 * The stack pulled apart, top layer first. It repeats the labeled choices beside it,
 * so it is hidden from assistive technology and its click is only a convenience for the mouse.
 */
const StackDrawing: React.FC<StackDrawingProps> = ({ layerIds, picked, onPick }) => (
  <Box
    component='svg'
    viewBox={`0 0 ${WIDTH.toFixed(1)} ${HEIGHT.toFixed(1)}`}
    aria-hidden='true'
    sx={{ display: 'block', width: '100%', height: 'auto', overflow: 'visible' }}
  >
    {/* Drawn from the bottom up, so each slab covers the one below it. */}
    {[...layerIds.entries()].reverse().map(([index, id]) => (
      <Box
        component='g'
        key={id}
        onClick={() => onPick(id)}
        sx={({ palette }) => {
          const { slab, pickedSlab } = SITE_PALETTE[palette.mode]
          const colors = id === picked ? pickedSlab : slab
          return {
            cursor: 'pointer',
            '& .slab-top': { fill: colors.top },
            '& .slab-left': { fill: colors.left },
            '& .slab-right': { fill: colors.right },
            '& .part-top': { fill: colors.part },
            '& .part-left': { fill: colors.partLeft },
            '& .part-right': { fill: colors.partRight },
            '& .wire': { stroke: colors.partLeft, strokeWidth: 1.4 },
            '& .slab': { transform: id === picked ? 'translateY(-7px)' : 'none' },
            '&:hover .slab': { transform: id === picked ? 'translateY(-7px)' : 'translateY(-3px)' },
            [MOTION_OK]: {
              '& .slab': { transition: 'transform 220ms ease-out' },
              '& polygon, & path, & ellipse': { transition: 'fill 220ms ease-out' },
            },
          }
        }}
      >
        <g transform={`translate(0 ${slabOffset(index)})`}>
          {index < layerIds.length - 1 &&
            (
              [
                [0, SLAB_SIZE],
                [SLAB_SIZE, 0],
              ] as const
            ).map(([x, y]) => {
              const [cx, cy] = project(x, y, 0)
              return (
                <Box
                  component='line'
                  key={`${x}-${y}`}
                  x1={cx}
                  x2={cx}
                  y1={cy}
                  y2={cy + LAYER_GAP}
                  sx={{
                    stroke: 'currentColor',
                    opacity: 0.4,
                    strokeWidth: 0.7,
                    strokeDasharray: '2 2',
                  }}
                />
              )
            })}
          <g className='slab'>
            <Block
              x={0}
              y={0}
              width={SLAB_SIZE}
              depth={SLAB_SIZE}
              height={SLAB_THICKNESS}
              base={-SLAB_THICKNESS}
              kind='slab'
            />
            {PARTS[id]}
          </g>
        </g>
      </Box>
    ))}
  </Box>
)

export default StackDrawing
