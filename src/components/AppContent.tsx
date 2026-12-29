import { ThemeProvider as MuiThemeProvider } from '@mui/material'
import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import LoadingFallback from './LoadingFallback'
import PrintStyles from './PrintStyles'
import { useTheme } from '../contexts/useTheme'
import { posts } from '../constants/posts'
import { caseStudies } from '../constants/caseStudies'
import { ABOUT_PATH } from '../constants/paths'
import HashRedirectHandler from './HashRedirectHandler'
import ScrollAndFocusReset from './ScrollAndFocusReset'
import SiteLayout from './SiteLayout'
import Intro from './Intro'
import { AboutSkeleton, ArticleSkeleton, HomeSectionsSkeleton } from './RouteSkeleton'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const NotFound = lazy(() => import('../pages/NotFound'))

const AppContent: React.FC = () => {
  const { theme } = useTheme()

  return (
    <MuiThemeProvider theme={theme}>
      <PrintStyles />
      <HashRedirectHandler />
      <ScrollAndFocusReset />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route
            path='/'
            element={
              // Intro sits outside Suspense so the page heading paints with the entry chunk, not after Home loads.
              <React.Fragment>
                <Intro />
                <Suspense fallback={<HomeSectionsSkeleton />}>
                  <Home />
                </Suspense>
              </React.Fragment>
            }
          />
          <Route
            path={ABOUT_PATH}
            element={
              <Suspense fallback={<AboutSkeleton />}>
                <About />
              </Suspense>
            }
          />
          {posts.map((post) => (
            <Route
              key={post.path}
              path={post.path}
              element={
                <Suspense fallback={<ArticleSkeleton />}>
                  <post.Component />
                </Suspense>
              }
            />
          ))}
          {caseStudies.map((caseStudy) => (
            <Route
              key={caseStudy.path}
              path={caseStudy.path}
              element={
                <Suspense fallback={<ArticleSkeleton />}>
                  <caseStudy.Component />
                </Suspense>
              }
            />
          ))}
          <Route
            path='*'
            element={
              <Suspense fallback={<LoadingFallback />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </MuiThemeProvider>
  )
}

export default AppContent
