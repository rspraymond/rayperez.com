import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Intro from './Intro'
import experiences from '../data/content/experiences.json'
import { PROFILE } from '../constants/profile'

const renderIntro = () =>
  render(
    <MemoryRouter>
      <Intro />
    </MemoryRouter>,
  )

describe('Intro', () => {
  it('introduces the person by name, photo, and one sentence', () => {
    renderIntro()

    expect(screen.getByRole('heading', { level: 1, name: PROFILE.name })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: new RegExp(PROFILE.name) })).toBeInTheDocument()
    expect(screen.getByText(PROFILE.tagline)).toBeInTheDocument()
  })

  it('offers email first, then the resume, LinkedIn, and GitHub', () => {
    renderIntro()

    const contact = screen
      .getAllByRole('link')
      .slice(0, 4)
      .map((link) => [link.textContent, link.getAttribute('href')])
    expect(contact).toEqual([
      ['Email me', `mailto:${PROFILE.email}`],
      ['Resume', expect.stringContaining('.pdf')],
      ['LinkedIn', PROFILE.linkedinUrl],
      ['GitHub', PROFILE.githubUrl],
    ])
    expect(screen.getByRole('link', { name: 'LinkedIn (opens in new window)' })).toHaveAttribute(
      'target',
      '_blank',
    )
    expect(screen.getByRole('link', { name: 'Email me' })).not.toHaveAttribute('target')
  })

  it('names the same current employer as the experience list', () => {
    const { name, alternateName } = PROFILE.employer
    expect(experiences[0].company).toBe(`${name} (${alternateName})`)
    expect(experiences[0].duration).toMatch(/present/i)
  })
})
