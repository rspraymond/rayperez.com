import React, { useState, useMemo } from 'react'
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/prism-light'
import { materialDark, materialLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { useTheme as useCustomTheme } from '../contexts/useTheme'
import { Box, Dialog, IconButton, Tooltip, Snackbar, useTheme } from '@mui/material'
import type { Theme } from '@mui/material'
import type { ThemeMode } from '../contexts/ThemeTypes'
import { MONO_FONT, SITE_PALETTE } from '../styles/siteTheme'
import FullscreenIcon from '@mui/icons-material/Fullscreen'
import CloseIcon from '@mui/icons-material/Close'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'

// Import only the languages actually used in articles
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript'
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx'
import php from 'react-syntax-highlighter/dist/esm/languages/prism/php'
import html from 'react-syntax-highlighter/dist/esm/languages/prism/markup'
import graphql from 'react-syntax-highlighter/dist/esm/languages/prism/graphql'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'

// Register languages (only once at module load)
SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('typescript', typescript)
SyntaxHighlighter.registerLanguage('tsx', tsx)
SyntaxHighlighter.registerLanguage('php', php)
SyntaxHighlighter.registerLanguage('html', html)
SyntaxHighlighter.registerLanguage('graphql', graphql)
SyntaxHighlighter.registerLanguage('json', json)
SyntaxHighlighter.registerLanguage('bash', bash)

/** The material themes set the layout of a code block. Their colors are replaced, because many fall below AA contrast here. */
const toSyntaxTheme = (mode: ThemeMode, { palette }: Theme) => {
  const base = mode === 'light' ? materialLight : materialDark
  const { code } = SITE_PALETTE[mode]
  const plain = { background: 'transparent', color: palette.text.primary, fontFamily: MONO_FONT }
  const color = (value: string, tokens: readonly string[]) =>
    Object.fromEntries(tokens.map((token) => [token, { color: value }]))

  return {
    ...base,
    'code[class*="language-"]': { ...base['code[class*="language-"]'], ...plain },
    'pre[class*="language-"]': { ...base['pre[class*="language-"]'], ...plain, margin: 0 },
    ...color(palette.text.primary, ['operator', 'punctuation', 'property', 'variable', 'entity']),
    ...color(code.comment, ['comment', 'prolog', 'doctype', 'cdata']),
    ...color(code.keyword, ['keyword', 'atrule', 'important', 'boolean', 'constant']),
    ...color(code.string, ['string', 'attr-value', 'char', 'url', 'inserted', 'regex']),
    ...color(code.function, ['function', 'selector', 'tag', 'id']),
    ...color(code.number, ['number', 'deleted', 'symbol', 'unit', 'hexcode']),
    ...color(code.type, [
      'class-name',
      'builtin',
      'attr-name',
      'attribute',
      'class',
      'pseudo-class',
    ]),
  }
}

interface SyntaxHighlighterWithThemeProps {
  language: string
  children: string
}

const SyntaxHighlighterWithTheme: React.FC<SyntaxHighlighterWithThemeProps> = ({
  language,
  children,
}) => {
  const { themeMode } = useCustomTheme()
  const theme = useTheme()
  const [fullscreen, setFullscreen] = useState(false)
  const [snackbarOpen, setSnackbarOpen] = useState(false)

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard && children) {
      navigator.clipboard.writeText(children)
      setSnackbarOpen(true)
    }
  }

  const handleSnackbarClose = () => {
    setSnackbarOpen(false)
  }

  const syntaxTheme = useMemo(() => toSyntaxTheme(themeMode, theme), [themeMode, theme])

  const codeBlock = (
    <Box
      sx={{
        position: 'relative',
      }}
    >
      <SyntaxHighlighter
        language={language}
        style={syntaxTheme}
        customStyle={{
          margin: 0,
          background: 'transparent',
          padding: theme.spacing(2),
        }}
      >
        {children}
      </SyntaxHighlighter>
      {!fullscreen && (
        <>
          <Tooltip title='Copy code' placement='top'>
            <IconButton
              aria-label='Copy code'
              size='small'
              onClick={handleCopy}
              sx={{ position: 'absolute', top: 8, right: 40, zIndex: 1 }}
            >
              <ContentCopyIcon fontSize='small' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Fullscreen' placement='top'>
            <IconButton
              aria-label='Enter fullscreen'
              size='small'
              onClick={() => setFullscreen(true)}
              sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
            >
              <FullscreenIcon fontSize='small' />
            </IconButton>
          </Tooltip>
        </>
      )}
    </Box>
  )

  return (
    <>
      {codeBlock}
      <Dialog
        open={fullscreen}
        onClose={() => setFullscreen(false)}
        fullScreen
        aria-label='Code block fullscreen dialog'
        PaperProps={{
          sx: {
            bgcolor: 'background.default',
            p: 0,
          },
        }}
        TransitionProps={{
          timeout: 200,
        }}
      >
        <Box
          sx={{
            position: 'relative',
            height: '100vh',
            width: '100vw',
            bgcolor: 'inherit',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Tooltip title='Copy code' placement='left'>
            <IconButton
              aria-label='Copy code'
              onClick={handleCopy}
              sx={{ position: 'absolute', top: 16, right: 64, zIndex: 2 }}
            >
              <ContentCopyIcon fontSize='medium' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Close fullscreen' placement='left'>
            <IconButton
              aria-label='Exit fullscreen'
              onClick={() => setFullscreen(false)}
              sx={{ position: 'absolute', top: 16, right: 16, zIndex: 2 }}
            >
              <CloseIcon fontSize='medium' />
            </IconButton>
          </Tooltip>
          <Box
            sx={{
              flex: 1,
              width: '100%',
              overflow: 'auto',
              p: theme.spacing(4),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                width: '100%',
                maxWidth: '1400px',
                borderRadius: 1,
                overflow: 'hidden',
                border: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <SyntaxHighlighter
                language={language}
                style={syntaxTheme}
                customStyle={{
                  margin: 0,
                  background: 'transparent',
                  padding: theme.spacing(3),
                }}
              >
                {children}
              </SyntaxHighlighter>
            </Box>
          </Box>
        </Box>
      </Dialog>
      <Snackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        autoHideDuration={1500}
        message='Code copied'
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        TransitionProps={{
          timeout: 200,
        }}
        sx={{
          '& .MuiSnackbarContent-root': {
            backgroundImage: 'none',
            bgcolor: themeMode === 'light' ? 'grey.900' : 'grey.800',
            color: 'common.white',
            backdropFilter: 'blur(8px)',
            boxShadow:
              themeMode === 'light'
                ? '0 8px 24px rgba(0, 0, 0, 0.2)'
                : '0 8px 24px rgba(0, 0, 0, 0.5)',
            borderRadius: 2,
          },
          '& .MuiSnackbarContent-message': {
            color: 'common.white',
          },
        }}
      />
    </>
  )
}

export default SyntaxHighlighterWithTheme
