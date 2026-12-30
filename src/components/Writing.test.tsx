import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Writing from './Writing'

const posts = [
  { title: 'Older', date: '2024-07-04', path: '/why-b', topic: 'Frameworks' },
  {
    title: 'Newest',
    date: '2026-03-25',
    path: '/why-c',
    topic: 'Ways of working',
    excerpt: 'One sentence from it.',
  },
  { title: 'Same day', date: '2024-07-04', path: '/why-a', topic: 'Frameworks' },
  { title: 'Typed', date: '2025-01-01', path: '/why-d', topic: 'Languages and APIs' },
] as const

const renderWriting = () =>
  render(
    <MemoryRouter>
      <Writing posts={[...posts]} />
    </MemoryRouter>,
  )

describe('Writing', () => {
  it('is a section named Writing that the menu can jump to', () => {
    renderWriting()

    expect(screen.getByRole('region', { name: 'Writing' })).toHaveAttribute('id', 'writing')
  })

  it('leads with the newest article and a sentence from it', () => {
    renderWriting()

    const lead = within(screen.getByRole('article'))
    expect(lead.getByRole('link', { name: 'Newest' })).toHaveAttribute('href', '/why-c')
    expect(lead.getByText('One sentence from it.')).toBeInTheDocument()
    expect(lead.getByText('Mar 25, 2026')).toHaveAttribute('datetime', '2026-03-25')
  })

  it('links every article once, grouped by topic, newest first, breaking same day ties by path', () => {
    renderWriting()

    const titles = screen.getAllByRole('link').map((link) => link.textContent)
    expect(titles).toEqual(['Newest', 'Same day', 'Older', 'Typed'])
  })

  it('leaves out a topic whose only article already leads the section', () => {
    renderWriting()

    const topics = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(topics).toEqual(['Newest', 'Frameworks', 'Languages and APIs'])
  })
})
