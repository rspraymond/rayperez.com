import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter } from 'react-router-dom'
import { afterEach, describe, it, expect, vi } from 'vitest'
import Home from './Home'
import { PROFILE } from '../constants/profile'
import { posts } from '../constants/posts'
import { HOME_DOCUMENT_TITLE, HOME_META_DESCRIPTION } from '../constants/seoCopy'

interface HelmetScript {
  type: string
  innerHTML: string
}

// Renders JSON-LD inline so a test can read it on the first render, the way crawlers do once Helmet flushes.
vi.mock('react-helmet-async', () => ({
  Helmet: ({ script, children }: { script?: HelmetScript[]; children?: React.ReactNode }) => (
    <div>
      {script?.map((entry, index) => (
        <script key={index} type={entry.type}>
          {entry.innerHTML}
        </script>
      ))}
      {children}
    </div>
  ),
  HelmetProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )

const jsonLdTypes = (): string[] =>
  Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}')['@type'],
  )

describe('Home', () => {
  it('shows Experience, Projects, Writing, then how to get in touch', () => {
    renderHome()

    const sectionHeadings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)
    expect(sectionHeadings).toEqual(['Experience', 'Projects', 'Writing', 'Get in touch'])
  })

  it('links to every article', () => {
    renderHome()

    const linked = new Set(screen.getAllByRole('link').map((link) => link.getAttribute('href')))
    for (const post of posts) {
      expect(linked).toContain(post.path)
    }
  })

  // jsdom has no scrollIntoView, so each scroll test installs a spy and removes it afterward.
  const stubScrollIntoView = () => {
    const scrollIntoView = vi.fn()
    Element.prototype.scrollIntoView = scrollIntoView
    return scrollIntoView
  }

  afterEach(() => {
    delete (Element.prototype as Partial<Element>).scrollIntoView
  })

  it('scrolls to the section named in the address, as the menu links do', () => {
    const scrollIntoView = stubScrollIntoView()

    render(
      <MemoryRouter initialEntries={['/#writing']}>
        <Home />
      </MemoryRouter>,
    )

    expect(scrollIntoView).toHaveBeenCalledTimes(1)
    const writing = screen.getByRole('region', { name: 'Writing' })
    expect(scrollIntoView.mock.instances[0]).toBe(writing)
    expect(writing).toHaveFocus()
  })

  it('opens a closed role a link points at, scrolls to it, and moves focus to its heading', () => {
    const { unmount } = renderHome()
    expect(document.getElementById('dealer-inspire')).not.toHaveAttribute('open')
    unmount()
    const scrollIntoView = stubScrollIntoView()

    render(
      <MemoryRouter initialEntries={['/#dealer-inspire']}>
        <Home />
      </MemoryRouter>,
    )

    const role = document.getElementById('dealer-inspire')
    expect(role).toHaveAttribute('open')
    expect(scrollIntoView.mock.instances[0]).toBe(role)
    expect(role?.querySelector('summary')).toHaveFocus()
  })

  it('moves focus from a followed link to the project it names, so Tab continues from there', async () => {
    const user = userEvent.setup()
    stubScrollIntoView()
    render(
      <MemoryRouter>
        <Link to={{ pathname: '/', hash: 'prejump' }}>Jump</Link>
        <Home />
      </MemoryRouter>,
    )
    const project = document.getElementById('prejump')

    await user.click(screen.getByRole('link', { name: 'Jump' }))
    expect(project).toHaveFocus()

    await user.tab()
    expect(project).toContainElement(document.activeElement as HTMLElement)
    expect(project).not.toHaveFocus()
  })

  it('still shows the page when a link carries a malformed address fragment', () => {
    const scrollIntoView = stubScrollIntoView()

    render(
      <MemoryRouter initialEntries={['/#%E0%A4%A']}>
        <Home />
      </MemoryRouter>,
    )

    expect(screen.getByRole('region', { name: 'Writing' })).toBeInTheDocument()
    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  it('leaves the name and introduction to the route, so the page has no heading of its own', () => {
    renderHome()

    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
    expect(screen.queryByText(PROFILE.tagline)).not.toBeInTheDocument()
  })

  it('no longer shows skills, achievements, or education, which now live on About', () => {
    renderHome()

    for (const name of ['Skills', 'Achievements', 'Education']) {
      expect(screen.queryByRole('heading', { name })).not.toBeInTheDocument()
    }
  })

  it('describes the person and each role as structured data on the first render', () => {
    renderHome()

    const types = jsonLdTypes()
    expect(types).toContain('Person')
    expect(types).toContain('Occupation')
  })

  it('sets the home title and description for sharing', () => {
    renderHome()

    expect(document.title).toBe(HOME_DOCUMENT_TITLE)
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      HOME_META_DESCRIPTION,
    )
  })
})
