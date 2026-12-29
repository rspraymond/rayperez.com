import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { helmetJsonLdProp } from 'react-schemaorg'
import { Person } from 'schema-dts'
import { Helmet } from 'react-helmet-async'
import Contact from '../components/Contact.tsx'
import Experiences from '../components/Experiences.tsx'
import Projects from '../components/Projects.tsx'
import Writing from '../components/Writing.tsx'
import SocialMeta from '../components/SocialMeta.tsx'
import BackToTopButton from '../components/BackToTopButton'
import { PROFILE } from '../constants/profile'
import { PERSON_SCHEMA } from '../constants/schema'
import { SITE_URL } from '../constants/social'
import { HOME_DOCUMENT_TITLE, HOME_META_DESCRIPTION } from '../constants/seoCopy'
import { SHARE_IMAGE_URL } from '../constants/shareImage'
import { useScrollToTop } from '../hooks/useScrollToTop'
import { posts } from '../constants/posts'
import projectsData from '../data/content/projects.json'
import experiencesData from '../data/content/experiences.json'
import type { Project, Experience as ExperienceType } from '../types/contentData'

const projects = projectsData as Project[]
const experiences = experiencesData as ExperienceType[]

/** Focus follows the jump, as it does for a plain page link, so the next Tab continues from the target instead of the menu or the stack. */
const jumpTo = (target: HTMLElement): void => {
  const summary = target.querySelector<HTMLElement>(':scope > summary')
  // A link to a role should show the role, not its closed heading.
  if (target instanceof HTMLDetailsElement) target.open = true
  // Only a summary takes focus on its own. Sections and projects need to be told they can.
  if (!summary) target.tabIndex = -1
  target.scrollIntoView()
  const focusTarget = summary ?? target
  focusTarget.focus({ preventScroll: true })
}

/** The route renders Intro above this page so the heading does not wait for this chunk. */
const Home: React.FC = () => {
  const { showBackToTop, scrollToTop } = useScrollToTop()
  const { hash, key } = useLocation()

  // This page loads after the browser's own jump to a hash such as /#writing, so the menu target is scrolled to here.
  // The location key reruns it when the same menu link is used twice.
  useEffect(() => {
    // Section ids are plain words, so the hash is used as is; decoding would throw on a malformed link and crash the page.
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) jumpTo(target)
  }, [hash, key])

  return (
    <React.Fragment>
      <Helmet
        script={[
          helmetJsonLdProp<Person>(
            Object.assign({}, PERSON_SCHEMA, {
              description: PROFILE.description,
              email: PROFILE.email,
              address: {
                '@type': 'PostalAddress' as const,
                addressLocality: PROFILE.location.city,
                addressRegion: PROFILE.location.state,
                addressCountry: PROFILE.location.country,
              },
            }),
          ),
        ]}
      >
        <link rel='canonical' href={SITE_URL} />
        <title>{HOME_DOCUMENT_TITLE}</title>
      </Helmet>
      <SocialMeta
        title={HOME_DOCUMENT_TITLE}
        description={HOME_META_DESCRIPTION}
        image={SHARE_IMAGE_URL}
        url={SITE_URL}
        type='profile'
      />
      <Experiences experiences={experiences} />
      <Projects projects={projects} />
      <Writing posts={posts} />
      <Contact />
      <BackToTopButton show={showBackToTop} onClick={scrollToTop} />
    </React.Fragment>
  )
}

export default Home
