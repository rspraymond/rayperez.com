import React from 'react'
import { Box, Link, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import HomeSection from './HomeSection'
import RouterLinkRef from '../utils/RouterLink'
import { HOME_SECTIONS } from '../constants/paths'
import { POST_TOPICS } from '../constants/posts'
import type { PostMeta } from '../constants/posts'
import { formatIsoDate } from '../utils/formatIsoDate'
import { newestFirst } from '../utils/newestFirst'
import {
  HOME_DATA_SX,
  HOME_FEATURE_TITLE_SX,
  HOME_TITLE_SX,
  MOTION_OK,
  RAISED_SX,
} from '../styles/homeStyles'
import { BODY_SX } from '../styles/sectionStyles'

type WritingPost = Pick<PostMeta, 'title' | 'date' | 'path' | 'topic' | 'excerpt' | 'description'>

interface WritingProps {
  posts: WritingPost[]
}

/** Stretches a link's click target over its positioned parent, while its name stays the title alone. */
const STRETCHED_LINK_SX = {
  color: 'text.primary',
  textUnderlineOffset: '0.2em',
  '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: 'inherit' },
  '&:focus-visible': { outline: 'none' },
  '&:focus-visible::after': { outline: '3px solid', outlineColor: 'primary.main' },
} as const

const PostDate: React.FC<{ date: string }> = ({ date }) => (
  <Typography component='time' dateTime={date} sx={HOME_DATA_SX}>
    {formatIsoDate(date)}
  </Typography>
)

const LatestPost: React.FC<{ post: WritingPost }> = ({ post }) => {
  const summary = post.excerpt ?? post.description
  return (
    <Box
      component='article'
      sx={{
        ...RAISED_SX,
        position: 'relative',
        px: { xs: 2.5, md: 4 },
        py: { xs: 2.5, md: 3.5 },
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) auto',
        alignItems: 'center',
        columnGap: 3,
        '&:hover svg': { color: 'primary.main', transform: 'translateX(4px)' },
        [MOTION_OK]: { '& svg': { transition: 'transform 220ms ease' } },
      }}
    >
      <Box>
        <Typography component='h3' sx={HOME_FEATURE_TITLE_SX}>
          <Link component={RouterLinkRef} to={post.path} underline='hover' sx={STRETCHED_LINK_SX}>
            {post.title}
          </Link>
        </Typography>
        <Typography component='p' sx={HOME_DATA_SX}>
          Latest, <PostDate date={post.date} />
        </Typography>
        {summary && (
          <Typography sx={{ ...BODY_SX, mt: 1, maxWidth: '44rem' }}>{summary}</Typography>
        )}
      </Box>
      <ArrowForwardIcon sx={{ color: 'text.secondary' }} />
    </Box>
  )
}

/**
 * Every article, so each one is a single link from the home page. The newest leads, and the rest are
 * grouped by topic, newest first, because titles that all start with "Why I" are hard to scan in one list.
 * Add an archive link here once the list grows past about fifteen articles.
 */
const Writing: React.FC<WritingProps> = ({ posts }) => {
  const [latest, ...rest] = [...posts].sort(newestFirst)
  const groups = POST_TOPICS.map((topic) => ({
    topic,
    posts: rest.filter((post) => post.topic === topic),
  })).filter((group) => group.posts.length > 0)

  return (
    <HomeSection section={HOME_SECTIONS.writing}>
      <Box sx={{ mt: { xs: 3, md: 4 } }}>
        {latest && <LatestPost post={latest} />}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
            columnGap: 5,
            rowGap: 5,
            mt: 5,
          }}
        >
          {groups.map(({ topic, posts: topicPosts }) => (
            <Box key={topic}>
              <Typography component='h3' sx={{ ...HOME_TITLE_SX, mb: 1 }}>
                {topic}
              </Typography>
              <Box component='ul' sx={{ m: 0, p: 0, listStyle: 'none' }}>
                {topicPosts.map((post) => (
                  <Box
                    component='li'
                    key={post.path}
                    sx={{
                      position: 'relative',
                      py: 1.5,
                      borderTop: 1,
                      borderColor: 'divider',
                      '&:hover': { borderColor: 'primary.main' },
                    }}
                  >
                    <Link
                      component={RouterLinkRef}
                      to={post.path}
                      underline='hover'
                      sx={{ ...BODY_SX, ...STRETCHED_LINK_SX, display: 'block', fontWeight: 600 }}
                    >
                      {post.title}
                    </Link>
                    <PostDate date={post.date} />
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </HomeSection>
  )
}

export default Writing
