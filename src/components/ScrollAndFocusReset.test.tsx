import { useEffect, useRef } from 'react'
import type React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { MemoryRouter, Routes, Route, Link } from 'react-router-dom'
import ScrollAndFocusReset from './ScrollAndFocusReset'

describe('ScrollAndFocusReset', () => {
  const scrollToMock = vi.fn()
  const focusMock = vi.fn()
  let originalScrollTo: (x: number, y: number) => void

  beforeEach(() => {
    vi.clearAllMocks()
    originalScrollTo = window.scrollTo
    Object.defineProperty(window, 'scrollTo', { value: scrollToMock, writable: true })
    vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(focusMock)
  })

  afterEach(() => {
    Object.defineProperty(window, 'scrollTo', { value: originalScrollTo, writable: true })
    vi.restoreAllMocks()
  })

  it('does not scroll or focus on first mount', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ScrollAndFocusReset />
        <Routes>
          <Route path='/' element={<div id='main-content'>Home</div>} />
        </Routes>
      </MemoryRouter>,
    )

    expect(scrollToMock).not.toHaveBeenCalled()
    expect(focusMock).not.toHaveBeenCalled()
  })

  it('scrolls to top and focuses main-content on pathname change', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/']}>
        <ScrollAndFocusReset />
        <Routes>
          <Route path='/' element={<Link to='/other'>Go to other</Link>} />
          <Route path='/other' element={<div id='main-content'>Other page</div>} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByText('Go to other'))

    await waitFor(() => {
      expect(scrollToMock).toHaveBeenCalledWith(0, 0)
    })
    await waitFor(() => {
      expect(focusMock).toHaveBeenCalled()
    })
  })

  describe('when the address names a section', () => {
    const goToSection = async (main: React.ReactElement) => {
      const user = userEvent.setup()
      vi.mocked(HTMLElement.prototype.focus).mockRestore()
      render(
        <MemoryRouter initialEntries={['/other']}>
          <ScrollAndFocusReset />
          <Routes>
            <Route path='/other' element={<Link to='/#writing'>Writing</Link>} />
            <Route path='/' element={main} />
          </Routes>
        </MemoryRouter>,
      )
      await user.click(screen.getByText('Writing'))
      await new Promise(requestAnimationFrame)
    }

    it('leaves focus on a section the page already moved it to', async () => {
      const FocusedSection = () => {
        const ref = useRef<HTMLElement>(null)
        useEffect(() => ref.current?.focus(), [])
        return <section ref={ref} tabIndex={-1} data-testid='writing' />
      }
      await goToSection(
        <main id='main-content' tabIndex={-1}>
          <FocusedSection />
        </main>,
      )

      expect(screen.getByTestId('writing')).toHaveFocus()
    })

    it('focuses main-content when nothing on the page took focus', async () => {
      await goToSection(<main id='main-content' tabIndex={-1} />)

      expect(screen.getByRole('main')).toHaveFocus()
    })
  })
})
