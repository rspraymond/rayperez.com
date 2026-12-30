import { readFileSync } from 'node:fs'
import { render, screen, RenderResult } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import NotFound from './NotFound'
import { SITE_PALETTE } from '../styles/siteTheme'

/**
 * Mock React Helmet to avoid warnings and test metadata
 * This simple mock allows us to test that Helmet is used without testing the library itself
 */
vi.mock('react-helmet-async', () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => (
    <div data-testid='helmet'>{children}</div>
  ),
  HelmetProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

describe('NotFound', () => {
  /**
   * Helper function to render the NotFound component in a test environment
   * Following the Dependency Inversion principle by providing the necessary context
   * @returns RenderResult from testing-library
   */
  const renderComponent = (): RenderResult => {
    return render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    )
  }

  /**
   * Test that the component renders with the expected content
   * This test focuses on the core functionality of displaying error information
   */
  it('renders the 404 error page with correct text content', () => {
    renderComponent()

    // Verify primary content elements are present
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
    expect(screen.getByText('Go to Home Page')).toBeInTheDocument()
  })

  /**
   * Test that the component sets appropriate metadata
   * This test verifies that SEO elements are properly configured
   */
  it('sets the correct page metadata', () => {
    renderComponent()

    const helmet = screen.getByTestId('helmet')
    const title = Array.from(helmet.children).find(
      (child) => (child as HTMLElement).tagName.toLowerCase() === 'title',
    )
    expect(title).toHaveTextContent('404 - Page Not Found')

    const robotsMeta = Array.from(helmet.children).find(
      (child) =>
        (child as HTMLElement).tagName.toLowerCase() === 'meta' &&
        (child as HTMLElement).getAttribute('name') === 'robots',
    )
    expect(robotsMeta).toBeTruthy()

    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute(
      'content',
      '404 - Page Not Found',
    )
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      "The page you're looking for doesn't exist. Please check the URL or return to the home page.",
    )
  })

  /**
   * Test that the navigation link to home works
   * This test focuses on the user action of returning to the home page
   */
  it('provides a navigation link to the home page', () => {
    renderComponent()

    // Verify the home button has the correct link
    const homeButton = screen.getByText('Go to Home Page')
    expect(homeButton.closest('a')).toHaveAttribute('href', '/')
  })
})

describe('the static 404 page the host serves for a missing address', () => {
  it.each(['light', 'dark'] as const)('uses the site colors in %s mode', (mode) => {
    const { page, ink, accent } = SITE_PALETTE[mode]
    const html = readFileSync('public/404.html', 'utf8')
    const [light, dark] = html.split('@media (prefers-color-scheme: dark)')
    const styles = mode === 'light' ? light : dark

    expect(styles).toContain(`background: ${page};`)
    expect(styles).toContain(`color: ${ink};`)
    expect(styles).toContain(`background: ${accent.main};`)
    expect(styles).toContain(`color: ${accent.contrastText};`)
  })
})
