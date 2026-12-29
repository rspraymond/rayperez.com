import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Contact from './Contact'
import { PROFILE } from '../constants/profile'

const stubClipboard = (writeText: () => Promise<void>) =>
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })

describe('Contact', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('links the email address and the source of this site', () => {
    render(<Contact />)

    expect(screen.getByRole('link', { name: PROFILE.email })).toHaveAttribute(
      'href',
      `mailto:${PROFILE.email}`,
    )
    expect(screen.getByRole('link', { name: /Source code of this site/ })).toHaveAttribute(
      'href',
      PROFILE.siteSourceUrl,
    )
  })

  it('copies the address and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    stubClipboard(writeText)
    render(<Contact />)

    fireEvent.click(screen.getByRole('button', { name: 'Copy address' }))

    expect(await screen.findByText(/^Copied/)).toBeInTheDocument()
    expect(writeText).toHaveBeenCalledWith(PROFILE.email)
  })

  it('shows the address when the browser blocks the copy', async () => {
    stubClipboard(vi.fn().mockRejectedValue(new Error('blocked')))
    render(<Contact />)

    fireEvent.click(screen.getByRole('button', { name: 'Copy address' }))

    expect(await screen.findByText(new RegExp(`blocked.*${PROFILE.email}`))).toBeInTheDocument()
  })
})
