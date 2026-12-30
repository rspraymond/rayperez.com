import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Projects from './Projects'
import type { Project } from '../types/contentData'

const project = (overrides: Partial<Project>): Project => ({
  title: 'Prejump',
  description: 'A training platform.',
  technologies: ['React'],
  liveUrl: 'https://prejump.com',
  featured: false,
  ...overrides,
})

const renderProjects = (projects: Project[]) =>
  render(
    <MemoryRouter>
      <Projects projects={projects} />
    </MemoryRouter>,
  )

describe('Projects', () => {
  it('titles each project and shows its description', () => {
    renderProjects([project({}), project({ title: 'Clips Finder', liveUrl: 'https://clips.test' })])

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles).toEqual(['Prejump', 'Clips Finder'])
    expect(screen.getAllByText('A training platform.')).toHaveLength(2)
  })

  it('opens each live site in a new window under a name unique to the project', () => {
    renderProjects([project({}), project({ title: 'Clips Finder', liveUrl: 'https://clips.test' })])

    const visit = screen.getByRole('link', {
      name: 'Visit site: Clips Finder (opens in new window)',
    })
    expect(visit).toHaveAttribute('href', 'https://clips.test')
    expect(visit).toHaveAttribute('target', '_blank')
    expect(visit).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('links the case study in the same tab only when there is one', () => {
    renderProjects([
      project({ caseStudyUrl: '/case-studies/prejump' }),
      project({ title: 'Clips Finder' }),
    ])

    const caseStudies = screen.getAllByRole('link', { name: /Read the case study/ })
    expect(caseStudies).toHaveLength(1)
    expect(caseStudies[0]).toHaveAttribute('href', '/case-studies/prejump')
    expect(caseStudies[0]).not.toHaveAttribute('target')
  })

  it('links the source code only when it is public', () => {
    renderProjects([
      project({ githubUrl: 'https://github.com/example/prejump' }),
      project({ title: 'Clips Finder' }),
    ])

    const sources = screen.getAllByRole('link', { name: /Source code/ })
    expect(sources).toHaveLength(1)
    expect(sources[0]).toHaveAttribute('href', 'https://github.com/example/prejump')
  })

  it('draws how the first project fits together and explains the part that is picked', () => {
    const system = {
      entryPoints: [
        { name: 'Web app', detail: 'React', decision: 'Public pages.' },
        { name: 'Bot', detail: 'NestJS', decision: 'Its own service.' },
      ],
      application: { name: 'API', detail: 'Laravel', decision: 'Validates first.' },
      store: { name: 'Database', detail: 'MySQL', decision: 'Indexed columns.' },
    }
    renderProjects([project({ system }), project({ title: 'Clips Finder', system })])

    expect(screen.getAllByRole('group')).toHaveLength(1)
    const diagram = within(screen.getByRole('group', { name: 'How Prejump fits together' }))
    expect(diagram.getAllByRole('radio')).toHaveLength(4)
    expect(diagram.getByText('Validates first.')).toBeInTheDocument()

    fireEvent.click(diagram.getByRole('radio', { name: /^Bot/ }))

    expect(diagram.getByRole('heading', { name: 'Bot' })).toBeInTheDocument()
    expect(diagram.getByText('Its own service.')).toBeInTheDocument()
    expect(diagram.queryByText('Validates first.')).not.toBeInTheDocument()
  })

  it('shows a project that has no capture as text alone', () => {
    const { container } = renderProjects([project({ title: 'Brand new' })])

    expect(screen.getByRole('heading', { name: 'Brand new' })).toBeInTheDocument()
    expect(container.querySelector('img')).not.toBeInTheDocument()
  })
})
