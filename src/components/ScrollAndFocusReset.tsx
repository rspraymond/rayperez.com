import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { MAIN_CONTENT_ID } from '../constants/paths'

const ScrollAndFocusReset: React.FC = () => {
  const location = useLocation()
  const prevPathnameRef = useRef<string | null>(null)
  const isInitialMountRef = useRef<boolean>(true)

  useEffect(() => {
    const pathname = location.pathname

    // On initial mount, just record the pathname and skip all actions
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false
      prevPathnameRef.current = pathname
      return
    }

    // Only perform scroll and focus on actual navigation (pathname change)
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname
      // A hash such as /#writing names its own scroll target, which Home handles once it renders.
      if (!location.hash) window.scrollTo(0, 0)
      // Use requestAnimationFrame to ensure DOM is ready before focusing
      requestAnimationFrame(() => {
        const main = document.getElementById(MAIN_CONTENT_ID)
        // Home may already have focused the section or role the hash names.
        if (location.hash && main?.contains(document.activeElement)) return
        main?.focus({ preventScroll: true })
      })
    }
  }, [location.pathname, location.hash])

  return null
}

export default ScrollAndFocusReset
