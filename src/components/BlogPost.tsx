import React, { Suspense, lazy } from 'react'
import { helmetJsonLdProp } from 'react-schemaorg'
import { BlogPosting } from 'schema-dts'
import { Box, Link, Skeleton, Stack, Typography } from '@mui/material'
import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import LoadingSkeleton from './LoadingSkeleton'
import withCanonical from './WithCanonical'
import { PROFILE } from '../constants/profile'
import { ABOUT_PATH } from '../constants/paths'
import RouterLinkRef from '../utils/RouterLink'
import { buildBlogPostingSchema } from '../constants/schema'
import { SITE_URL } from '../constants/siteUrl'
import { formatIsoDate } from '../utils/formatIsoDate'
import { useScrollToTop } from '../hooks/useScrollToTop'
import { usePostNavigation } from '../hooks/usePostNavigation'
import { useReadingTime } from '../hooks/useReadingTime'
import SocialShareButtons from './SocialShareButtons'
import SocialMeta from './SocialMeta'
import PostNavigation from './PostNavigation'
import BackToTopButton from './BackToTopButton'
import BlogBreadcrumbs from './BlogBreadcrumbs'
import ReadingProgress from './ReadingProgress'
import {
  ARTICLE_CONTENTS_SX,
  ARTICLE_GRID_SX,
  PAGE_SX,
  PAGE_STACK_SPACING,
  READABLE_MEASURE,
} from '../styles/sectionStyles'

const AuthorBio = lazy(() => import('./AuthorBio'))
const TableOfContents = lazy(() => import('./TableOfContents'))

interface BlogPostProps {
  title: string
  author: string
  date: string
  updated?: string
  children: React.ReactNode
  readingText?: string
  metaDescription?: string
  metadata?: React.ReactNode
}

const BlogPost: React.FC<BlogPostProps> = ({
  title,
  author,
  date,
  updated,
  children,
  readingText,
  metaDescription,
  metadata,
}) => {
  const { showBackToTop, scrollToTop } = useScrollToTop()
  const location = useLocation()

  const currentPath = location.pathname
  // Equal dates mean the article was never revised, so showing an update would be misleading.
  const hasUpdate = updated !== undefined && updated !== date

  const readingTimeDisplay = useReadingTime(readingText ?? children)
  const { prevPost, nextPost } = usePostNavigation()
  const documentTitle = `${title} - ${PROFILE.name} - ${PROFILE.role}`
  const pageUrl = `${SITE_URL}${currentPath}`

  return (
    <React.Fragment>
      <Helmet
        script={[
          helmetJsonLdProp<BlogPosting>(
            buildBlogPostingSchema({
              title,
              url: `${SITE_URL}${currentPath}`,
              datePublished: date,
              dateModified: updated,
            }),
          ),
        ]}
      >
        <title>{documentTitle}</title>
      </Helmet>
      {/* Reading time is computed later; do not tie description to it or the head would change twice. */}
      <SocialMeta
        title={documentTitle}
        description={metaDescription}
        type='article'
        url={pageUrl}
      />
      <ReadingProgress />
      <Box component='article' sx={{ ...PAGE_SX, ...ARTICLE_GRID_SX }}>
        <Stack spacing={PAGE_STACK_SPACING} sx={{ gridArea: 'intro' }}>
          <BlogBreadcrumbs title={title} />
          <Typography variant='h1'>{title}</Typography>
          <SocialShareButtons title={title} />
          <Stack spacing={0.5}>
            <Typography variant='body2' color='text.secondary'>
              By{' '}
              <Link component={RouterLinkRef} to={ABOUT_PATH} rel='author'>
                {author}
              </Link>
              {' · '}
              <time data-testid='published-date' dateTime={date}>
                {formatIsoDate(date)}
              </time>
              {hasUpdate && (
                <React.Fragment>
                  {' · Updated '}
                  <time data-testid='updated-date' dateTime={updated}>
                    {formatIsoDate(updated)}
                  </time>
                </React.Fragment>
              )}
            </Typography>
            {readingTimeDisplay ? (
              <Typography variant='body2' color='text.secondary'>
                {readingTimeDisplay}
              </Typography>
            ) : (
              <Typography variant='body2' data-testid='reading-time'>
                <Skeleton animation={false} width='5rem' />
              </Typography>
            )}
          </Stack>
          {metadata && <Box sx={{ mb: 2 }}>{metadata}</Box>}
        </Stack>
        <Box sx={ARTICLE_CONTENTS_SX}>
          <Suspense fallback={null}>
            <TableOfContents />
          </Suspense>
        </Box>
        <Stack spacing={PAGE_STACK_SPACING} sx={{ gridArea: 'body', minWidth: 0 }}>
          {/* Prose keeps a readable measure while tables and code blocks use the full column. */}
          <Box component='section' sx={{ '& p, & li': { maxWidth: READABLE_MEASURE } }}>
            {children}
          </Box>
          <Suspense fallback={<LoadingSkeleton testId='author-bio' />}>
            <AuthorBio />
          </Suspense>
          <PostNavigation prevPost={prevPost} nextPost={nextPost} />
        </Stack>
      </Box>
      <BackToTopButton show={showBackToTop} onClick={scrollToTop} />
    </React.Fragment>
  )
}

const BlogPostWithCanonical = withCanonical(BlogPost)

export default BlogPostWithCanonical
