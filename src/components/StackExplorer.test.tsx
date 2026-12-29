import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import StackExplorer from './StackExplorer'
import stack from '../data/content/stack.json'
import experiences from '../data/content/experiences.json'
import projects from '../data/content/projects.json'
import prejumpMetadata from '../data/case-studies/prejump-metadata.json'

const renderExplorer = () =>
  render(
    <MemoryRouter>
      <StackExplorer />
    </MemoryRouter>,
  )

const shownWork = () => screen.getAllByRole('listitem').map((item) => item.textContent)

describe('StackExplorer', () => {
  it('offers every layer and starts with one already picked', () => {
    renderExplorer()

    expect(screen.getByRole('group', { name: 'Pick a layer of the stack' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(stack.length)
    expect(screen.getByRole('radio', { name: /^Services/ })).toBeChecked()
    expect(shownWork()).toHaveLength(3)
  })

  it('swaps in the work behind the layer that is picked', () => {
    renderExplorer()

    fireEvent.click(screen.getByRole('radio', { name: /^Data/ }))

    expect(screen.getByRole('heading', { name: 'Data work' })).toBeInTheDocument()
    expect(shownWork().join(' ')).toContain('Elasticsearch')
  })

  it('links each source to its entry on the page', () => {
    renderExplorer()

    expect(screen.getByRole('link', { name: 'Red Ventures' })).toHaveAttribute(
      'href',
      '/#red-ventures',
    )
  })
})

// The stack restates the resume. This guards its technologies and sources; the sentences still need a person to check them.
describe('stack data', () => {
  const history = JSON.stringify([experiences, projects, prejumpMetadata]).toLowerCase()
  const seniorCompanies = experiences
    .filter(({ title }) => /senior/i.test(title))
    .map(({ company }) => company)
  const sources = [...seniorCompanies, ...projects.map(({ title }) => title)]

  it.each(stack.flatMap((layer) => layer.technologies))(
    '%s appears in the work history',
    (name) => {
      expect(history).toContain(name.toLowerCase())
    },
  )

  it('credits only companies and projects shown on the page', () => {
    for (const { source } of stack.flatMap((layer) => layer.work)) {
      expect(sources).toContain(source)
    }
  })
})
