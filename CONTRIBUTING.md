# Contributing to rayperez-site

Thank you for considering contributing to this project! This document outlines the process for contributing to the project, including how to report bugs, suggest improvements, and submit pull requests.

## Table of Contents

- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Performance Optimization Guidelines](#performance-optimization-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Branch Naming Conventions](#branch-naming-conventions)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Testing Guidelines](#testing-guidelines)
- [Project Structure](#project-structure)
- [SEO Guidelines](#seo-guidelines)
- [Style Guide](#style-guide)
- [Article Guidelines](#article-guidelines)
- [Case Study Guidelines](#case-study-guidelines)
- [Release Process](#release-process)

## Quick Reference

### Common Commands

| Command                 | Purpose                               | When to Run                             |
| ----------------------- | ------------------------------------- | --------------------------------------- |
| `npm run dev`           | Start Vite dev server with hot reload | Local development                       |
| `npm run preview`       | Preview production build locally      | Final QA before shipping                |
| `npm run build`         | Type-check and build optimized bundle | Before PR to ensure build passes        |
| `npm run lint`          | Run ESLint with strict settings       | Before committing to catch issues       |
| `npm run lint:fix`      | Auto-fix lint issues when possible    | After lint failures or large refactors  |
| `npm run format`        | Apply Prettier formatting             | Before committing markdown/code changes |
| `npm run test`          | Execute entire Vitest suite once      | Pre-PR regression check                 |
| `npm run test:watch`    | Watch mode for Vitest                 | Active TDD / feature work               |
| `npm run test:coverage` | Generate coverage report              | Before submitting PRs (enforces ≥70%)   |

### Branch Prefix Cheatsheet

| Prefix      | Description                                  | Example                     |
| ----------- | -------------------------------------------- | --------------------------- |
| `feature/`  | New product or UI functionality              | `feature/recent-posts-cta`  |
| `fix/`      | Bug fixes or regressions                     | `fix/mobile-sidebar-toggle` |
| `docs/`     | Documentation-only changes                   | `docs/add-schema-notes`     |
| `refactor/` | Structural improvements without new features | `refactor/use-query-hook`   |
| `style/`    | Pure styling or visual polish                | `style/hero-spacing`        |
| `test/`     | Adding or updating automated tests           | `test/article-renderer`     |

### Commit Message Snapshot

| Guideline  | Do                                | Avoid                              |
| ---------- | --------------------------------- | ---------------------------------- |
| Tense      | Present tense (`Add feature`)     | Past tense (`Added feature`)       |
| Voice      | Imperative mood (`Update styles`) | Descriptive (`Updates styles`)     |
| Length     | Keep subject ≤72 characters       | Overflowing first lines            |
| References | Mention issues/PRs after body     | Embedding issue numbers in subject |
| Detail     | Use bullet body for context       | Leaving rationale unexplained      |

### Test Coverage Targets

| Metric     | Threshold | Notes                                |
| ---------- | --------- | ------------------------------------ |
| Statements | ≥70%      | Enforced via CI                      |
| Branches   | ≥70%      | Include conditional paths            |
| Functions  | ≥70%      | Cover hooks and utilities            |
| Lines      | ≥70%      | Measured via `npm run test:coverage` |

### Key File Locations

| Purpose               | File/Directory                             |
| --------------------- | ------------------------------------------ |
| Lazy loading fallback | `src/assets/LoadingFallback.tsx`           |
| Code block renderer   | `src/assets/LazySyntaxHighlighter.tsx`     |
| Home stack and work   | `src/data/content/stack.json`              |
| Home colors and fonts | `src/styles/homeTheme.ts`                  |
| Home Writing list     | `src/components/Writing.tsx`               |
| Social meta defaults  | `src/constants/social.ts`                  |
| Article metadata      | `src/constants/posts.ts`                   |
| JSON article content  | `src/data/articles/`                       |
| Article wrappers      | `src/pages/articles/`                      |
| Case study metadata   | `src/constants/caseStudies.ts`             |
| Case study content    | `src/data/case-studies/`                   |
| Case study pages      | `src/pages/case-studies/`                  |
| Search palette        | `src/components/CommandPalette.tsx`        |
| Search commands       | `src/hooks/usePaletteCommands.ts`          |
| Search shortcuts      | `src/components/CommandPaletteTrigger.tsx` |

## Development Setup

### Prerequisites

- Node.js (version 18 or later recommended)
- npm or yarn

### Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR-USERNAME/rayperez-site.git
   cd rayperez-site
   ```
3. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```
4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
5. The site should now be running at `http://localhost:5173`

## Coding Standards

This project uses ESLint and Prettier to enforce consistent code style. Before submitting a pull request, make sure your code follows these standards:

1. Run the linter:

   ```bash
   npm run lint
   # or
   yarn lint
   ```

2. Format your code:
   ```bash
   npm run format
   # or
   yarn format
   ```

### TypeScript Guidelines

- Use TypeScript for all new files
- Define explicit types for function parameters and return values
- Use interfaces for complex object types
- Avoid the use of `any` where possible

### React Guidelines

- Use functional components with hooks instead of class components
- Keep components focused on a single responsibility
- Extract reusable logic into custom hooks
- Use Material UI components for consistent UI
- Follow the established component structure pattern
- Use lazy loading for route components and heavy UI elements
- Prefer the `LazySyntaxHighlighter` component for code blocks instead of importing SyntaxHighlighter directly

## Performance Optimization Guidelines

This project implements several performance optimizations that should be maintained:

### Code Splitting

- All page components are loaded with React.lazy for code splitting
- The main syntax highlighter library is lazy-loaded to reduce initial bundle size

### Bundle Optimization

- The build system uses manual chunk splitting to separate vendor code
- External libraries are grouped by category (UI, routing, etc.) to optimize caching
- When adding new dependencies, consider updating the `manualChunks` configuration in vite.config.ts

### Loading States

- Use the `LoadingFallback` component as the fallback for Suspense, except on routes with a matching skeleton in `RouteSkeleton.tsx` (Home and About)
- Route skeletons reuse the section styles in `src/styles/homeStyles.ts` and `src/styles/sectionStyles.ts`, so placeholder lines take the same space as the text that replaces them
- Render content known at build time, such as the home page name and introduction, outside `Suspense` so it paints with the entry chunk
- Section rules, the type scale, and how to build a skeleton: **[docs/page-sections-and-skeletons.md](docs/page-sections-and-skeletons.md)**
- The loading screen maintains a dark theme to prevent flash of white background
- When creating new lazy-loaded components, provide meaningful loading indicators

## Pull Request Process

1. Create a new branch from `main` (see [branch naming conventions](#branch-naming-conventions))
2. Make your changes and commit them with [meaningful commit messages](#commit-message-guidelines)
3. Push your branch to your fork on GitHub
4. Open a pull request against the `main` branch of the original repository
5. Fill out the pull request template with details about your changes (see [Pull Request Template](#pull-request-template))
6. Wait for review and address any feedback

### Pull Request Template

When creating a pull request, GitHub will automatically populate the description with our PR template. The template includes:

**Required Sections:**

- **Opening Summary**: A brief one-sentence description following the pattern "This PR [action verb] [what it does]..."
- **Changes**: A list of specific modifications made in this PR, using bullet points with dashes

**Optional Sections:**

- **Impact**: Explain user-facing or technical benefits (include when there's a clear benefit to highlight)
- **Testing**: Describe how the changes were tested
- **Screenshots**: Add screenshots for UI changes
- **Related Issues**: Reference related issues using `Closes #issue-number`

**Example Structure:**

```markdown
This PR adds copy-to-clipboard functionality to code blocks.

## Changes

- Add copy button next to fullscreen in normal and fullscreen views
- Integrate Clipboard API with browser compatibility check
- Add snackbar notification confirming copy action

## Impact

Readers can copy code examples with one click, improving usability when viewing technical content.
```

The PR template is located at `.github/PULL_REQUEST_TEMPLATE.md`. Remove any sections that don't apply to your PR.

### Pull Request Requirements

- All linting and formatting checks must pass
- Code should build without errors
- New features should include documentation

## Issue Reporting

When reporting issues, please use the provided issue templates and include:

1. A clear and descriptive title
2. Steps to reproduce the issue
3. Expected behavior
4. Actual behavior
5. Screenshots if applicable
6. System information:
   - Browser and version
   - Operating system
   - Any relevant environment details

## Branch Naming Conventions

Use the following format for branch names:

| Prefix                       | Description                                     | Example                     |
| ---------------------------- | ----------------------------------------------- | --------------------------- |
| `feature/short-description`  | New features or major UI additions              | `feature/home-hero-updates` |
| `fix/short-description`      | Bug fixes, regressions, production issues       | `fix/collapse-animation`    |
| `docs/short-description`     | Documentation changes only                      | `docs/seo-guidelines`       |
| `refactor/short-description` | Internal improvements without new functionality | `refactor/usePosts-hook`    |
| `style/short-description`    | Pure styling or design tweaks                   | `style/sidebar-spacing`     |
| `test/short-description`     | Adding or updating automated tests              | `test/socialmeta-component` |

## Commit Message Guidelines

Follow these guidelines for commit messages:

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests after the first line

Example commit message:

```
Add skill section component for the home page

- Create Skills.tsx component
- Add skill items with links to articles
- Implement responsive grid layout

Fixes #123
```

## Testing Guidelines

This project uses Vitest and React Testing Library for testing components and functionality. All tests should be co-located with their respective components, making it easier to find and maintain them.

### Test Coverage Requirements

The project enforces a minimum 70% code coverage threshold for every metric:

| Metric     | Threshold | Rationale                                             |
| ---------- | --------- | ----------------------------------------------------- |
| Statements | ≥70%      | Ensures overall feature behavior is exercised         |
| Branches   | ≥70%      | Validates conditional logic and error paths           |
| Functions  | ≥70%      | Confirms hooks and utilities are invoked during tests |
| Lines      | ≥70%      | Acts as the final aggregate guardrail                 |

Code that doesn't meet these thresholds will fail the CI build. You can check your coverage locally by running:

```bash
npm run test:coverage
```

Coverage reports are generated in the `coverage` directory and are also uploaded as artifacts in CI builds.

### Test File Structure

- Test files should be named with the `.test.tsx` or `.test.ts` extension
- Place test files in the same directory as the component or module they test
- Example: For `SectionCard.tsx`, the test file should be `SectionCard.test.tsx` in the same directory

### Writing Effective Tests

- Focus on testing behavior rather than implementation details
- Follow the Arrange-Act-Assert pattern for test structure
- Each test should be independent and deterministic (no random values or dependencies on external state)
- Mock external dependencies to ensure tests are isolated
- Use meaningful test and describe block names that describe the expected behavior

### Component Testing Best Practices

- Test the component's primary functionality first (happy path)
- Test edge cases and error states
- Verify that the component renders without errors
- Test that the right content is displayed
- Test user interactions using fireEvent or userEvent
- Avoid testing library implementation details

### Example Test Structure

```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import YourComponent from './YourComponent'

describe('YourComponent', () => {
  it('renders correctly with default props', () => {
    // Arrange: Set up the test
    const testProps = {
      /* ... */
    }

    // Act: Perform the action being tested
    render(<YourComponent {...testProps} />)

    // Assert: Check that the expected outcome occurred
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })

  // Additional test cases...
})
```

### Running Tests

| Command                   | Description                                       | When to Use                              |
| ------------------------- | ------------------------------------------------- | ---------------------------------------- |
| `npm test`                | Executes the full Vitest suite once and exits     | Pre-commit regression check              |
| `npm run test:watch`      | Runs Vitest in watch mode with interactive reruns | Iterative development and TDD            |
| `npm run test:coverage`   | Runs the suite with Istanbul instrumentation      | Before PRs to validate 70% thresholds    |
| `npm run test:sequential` | Executes tests without file parallelism           | Debugging flaky tests or race conditions |

### Testing Hooks and Custom Logic

- Test custom hooks with the `renderHook` utility from `@testing-library/react-hooks`
- For utility functions, focus on testing inputs and outputs
- For complex business logic, consider using multiple test cases with different inputs

### Deterministic UI Tests

When writing tests for UI components, especially those with heavy dependencies or complex rendering:

- **Mock heavy or unstable dependencies**: Mock libraries like syntax highlighters, chart libraries, or other complex rendering libraries to ensure tests are fast and deterministic. Use lightweight mock implementations that expose stable attributes (e.g., `data-*` attributes) for assertions.
- **Prefer stable selectors**: Use ARIA roles, labels, and stable `data-*` attributes for querying elements rather than snapshots or implementation details. This makes tests more resilient to styling changes.
- **Avoid timeouts and animations**: Tests should not rely on timeouts or animation delays. If timing is necessary, use fake timers with `vi.useFakeTimers()` and restore them in `afterEach`.
- **Ensure test independence**: Tests must be independent and not order-dependent. Each test should set up its own state and clean up after itself. Use `test:sequential` only for debugging, not as a permanent solution.
- **Mock context providers**: When testing components that depend on context (like theme), mock the context hook directly rather than wrapping in providers when possible, using mutable variables to test different states.

### When to Add Tests

- Always add tests for new components and features
- Add tests when fixing bugs to prevent regressions
- Aim for good test coverage, but focus on critical paths and logic

## Project Structure

```
rayperez-site/
├── public/             # Static assets
├── src/
│   ├── assets/         # Project assets (images, fonts, etc.)
│   │   ├── LoadingFallback.tsx  # Loading indicator for lazy-loaded components
│   │   ├── LazySyntaxHighlighter.tsx # Lazy-loaded code syntax highlighter
│   │   ├── SyntaxHighlighterWithTheme.tsx # Implementation for syntax highlighting
│   │   └── ...
│   ├── components/     # Reusable UI components
│   │   └── ...
│   ├── data/           # JSON-driven content
│   │   ├── articles/   # Article JSON files (e.g., WhyReactJS.json)
│   │   └── case-studies/ # Case study content and metadata JSON files
│   ├── pages/          # Page components (lazy-loaded)
│   │   ├── articles/   # Blog article pages
│   │   └── case-studies/ # Case study page components
│   ├── static/         # Static content
│   ├── App.tsx         # Main App component with route definitions
│   └── main.tsx        # Entry point with preloading configuration
├── index.html          # HTML template
├── vite.config.ts      # Build configuration with optimizations
└── package.json        # Project dependencies and scripts
```

### Component Guidelines

- Place all reusable components in the `src/components` directory
- Each component should have its own file
- Use consistent naming: PascalCase for component files (e.g., `SectionCard.tsx`)
- When modifying data-driven components like `Writing.tsx`, ensure the data is accurate and up-to-date
- Use the `LazySyntaxHighlighter` component for code blocks in articles instead of importing the syntax highlighter directly
- New articles and case studies appear in the search palette on their own because it reads `src/constants/posts.ts` and `src/constants/caseStudies.ts`; add pages and actions in `src/hooks/usePaletteCommands.ts`
- Mark a palette command `waitForClose` when it scrolls the page, so it runs after the dialog finishes closing and releases its scroll lock; leave it off for commands that call `window.open`, which browsers only allow during the click

#### Social Media Meta Tags

- **Always use the `SocialMeta` component** for implementing social media meta tags
- **Never implement meta tags directly** in components using React Helmet (JSON-LD via Helmet `script` is fine)
- **Page routes own `SocialMeta`**; nested UI such as `AuthorBio` must not add share tags
- The `SocialMeta` component provides comprehensive Open Graph and Twitter Card coverage
- All props are optional and will use sensible defaults from `SOCIAL_CONFIG`
- Use appropriate content types: `'website'` for general pages, `'article'` for blog posts, `'profile'` for author pages

**Example usage:**

```tsx
// Basic usage with defaults
<SocialMeta />

// Custom article meta tags
<SocialMeta
  title="Article Title"
  description="Custom description for social sharing"
  type="article"
/>

// Profile page with custom image
<SocialMeta
  title="About Raymond Perez"
  description="Software engineer and web developer"
  type="profile"
  image="/custom-profile-image.jpg"
/>
```

### Page Guidelines

- Place all page components in the `src/pages` directory
- Article pages should go in the `src/pages/articles` directory
- Case study pages should go in the `src/pages/case-studies` directory
- Follow the established article structure for consistency
- New article pages only need an entry in `src/constants/posts.ts`; routing and the home Writing section read from it
- Case studies are automatically routed when added to `src/constants/caseStudies.ts`

### Constants and Configuration

#### Social Media Configuration

- Social media settings are centralized in `src/constants/social.ts`
- The `SOCIAL_CONFIG` object contains all default values for meta tags
- Update this file to change site-wide social media branding
- Profile-specific settings are imported from `src/constants/profile.ts`

**Available configuration options:**

- `siteName`: Site branding for social media shares
- `defaultDescription`: Fallback description for pages without custom descriptions
- `defaultImage`: Default image for social media sharing
- `twitterCreator`: Twitter handle for attribution

**Content types supported:**

| Type        | Description                                                          | Use When                                    |
| ----------- | -------------------------------------------------------------------- | ------------------------------------------- |
| `'website'` | Default Open Graph/Twitter card for general pages                    | Home page, project overviews, landing pages |
| `'article'` | Includes article-specific metadata such as published date and author | Blog posts and long-form content            |
| `'profile'` | Optimized for individuals with profile data                          | About/author pages                          |

## SEO Guidelines

This project follows several SEO best practices. Crawlable HTML for each canonical route is generated at build time (extensionless keys in `dist/`), while the SPA still handles navigation after load. Meta descriptions for articles come from `leadArticleText` or locked copy in `seoCopy.ts`, not from reading time.

Full build, deploy order, and contributor checklist: **[docs/static-route-html.md](docs/static-route-html.md)**.

After the first load, only `SocialMeta` updates Open Graph and Twitter tags in `document.head` (in place, no duplicate Helmet meta). Lazy sections such as `AuthorBio` must not mount a second `SocialMeta`. Full runtime rules and decision table: **[docs/client-route-meta.md](docs/client-route-meta.md)**.

### Social Media Meta Tags

- **All pages use the centralized `SocialMeta` component** for consistent social media optimization
- The component automatically generates comprehensive Open Graph and Twitter Card meta tags
- No manual meta tag implementation is needed or allowed
- Social media configuration is centralized in `src/constants/social.ts`
- **Do not add `SocialMeta` inside lazy-loaded fragments** (for example the author bio); the route page already owns share tags

### Internal Linking

- The home page links every article from its Writing section (`src/components/Writing.tsx`), the newest first and the rest grouped by topic, so search engines can reach each one from `/`
- Adding a post with a `topic` to `src/constants/posts.ts` adds it to that section; no other change is needed. Topics come from `POST_TOPICS` in the same file
- Once the section grows past about fifteen articles, add a link to a full archive rather than trimming the list
- The menu's Writing and Projects links jump to `/#writing` and `/#projects`; the ids come from `HOME_SECTIONS` in `src/constants/paths.ts`

### Structured Data

- All blog posts use Schema.org structured data via `react-schemaorg`
- Build article schema with `buildBlogPostingSchema` from `src/constants/schema.ts`; the `BlogPost` component and the static HTML generator both use it so they cannot drift
- The author is a `Person` referenced by `PERSON_ID`; the full `Person` block lives on `Home` and `AuthorBio`, and the About page uses `ProfilePage`
- Set the optional `updated` date in `posts.ts` or `caseStudies.ts` only after a substantive content revision; it becomes `dateModified` and the sitemap `lastmod`
- Ensure all new pages have appropriate structured data

## Style Guide

This section details the design guidelines and styling standards that should be followed when developing for this site.

### Color Scheme

The home page has its own light and dark colors in `src/styles/homeTheme.ts`. Every other page uses a dark theme with the following color palette:

| Color                | Value / Token                  | Usage                                 |
| -------------------- | ------------------------------ | ------------------------------------- |
| Primary Background   | `#121212`                      | Page backgrounds, loading screen      |
| Secondary Background | `#2d2d2d`                      | Code blocks, cards, elevated surfaces |
| Primary Text         | `#ffffff` (varying opacity)    | Main text                             |
| Secondary Text       | `theme.palette.text.secondary` | Supporting text, captions             |
| Primary Accent       | `theme.palette.primary.main`   | Links, icons, highlights              |
| Dividers             | `theme.palette.divider`        | Section separators, subtle borders    |

When creating new components:

- Use the ThemeProvider and access colors through the theme object
- Don't hardcode hex values except when absolutely necessary
- Maintain the dark mode aesthetic across all components

Example of proper color usage:

```tsx
import { useTheme } from '@mui/material/styles'

const MyComponent: React.FC = () => {
  const theme = useTheme()

  return (
    <Box
      sx={{
        bgcolor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        borderColor: theme.palette.divider,
      }}
    >
      {/* Component content */}
    </Box>
  )
}
```

### Typography

- Use Material UI's Typography component for consistent text styling
- Follow this hierarchy for content:

| Variant   | Component                                  | Use Case                           |
| --------- | ------------------------------------------ | ---------------------------------- |
| `h1`      | `<Typography variant="h1" component="h1">` | Page titles                        |
| `h2`      | `<Typography variant="h2" component="h2">` | Section headings                   |
| `h3`      | `<Typography variant="h3" component="h3">` | Subsection headings                |
| `body1`   | `<Typography variant="body1">`             | Primary narrative content          |
| `body2`   | `<Typography variant="body2">`             | Secondary or supportive text       |
| `caption` | `<Typography variant="caption">`           | Captions, footnotes, figure labels |

Example:

```tsx
<Typography variant="h1" component="h1">Page Title</Typography>
<Typography variant="h2" component="h2">Section Heading</Typography>
<Typography variant="body1">Main content text.</Typography>
```

### Spacing & Layout

- Use Material UI's spacing system through the `theme.spacing()` function
- Common spacing values:

| Value              | Pixels | Primary Use                                | Typical Context                          |
| ------------------ | ------ | ------------------------------------------ | ---------------------------------------- |
| `theme.spacing(1)` | 8px    | Tight grouping between related UI elements | Icon + label pairs, inline chips         |
| `theme.spacing(2)` | 16px   | Default spacing between components         | Stack spacing, grid gutters on mobile    |
| `theme.spacing(3)` | 24px   | Section separation and card padding        | Page sections, desktop container padding |

For container padding and margins:

- Desktop: Use `theme.spacing(3)` (24px) minimum
- Mobile: Use `theme.spacing(2)` (16px) minimum

### Border Radius

The project uses a modern border radius scale aligned with 2026 design trends:

| Value                 | Pixels | Recommended Use                              | Example Components             |
| --------------------- | ------ | -------------------------------------------- | ------------------------------ |
| `borderRadius: 1`     | 8px    | Compact elements, inputs, micro-interactions | Buttons, chip-like controls    |
| `borderRadius: 2`     | 16px   | Default Material UI elements and containers  | Forms, modal bodies            |
| `borderRadius: 3`     | 24px   | Hero cards and elevated surfaces             | Article tables and code blocks |
| `borderRadius: '50%'` | Circle | Strictly for circular imagery                | Profile avatars                |

This scale supports emerging design trends like glassmorphism and enhanced 3D depth effects.

**Card surfaces** (About sections are plain, borderless sections; the home page has one raised surface, `RAISED_SX`, described in [docs/page-sections-and-skeletons.md](docs/page-sections-and-skeletons.md); use cards only inside article content):

```tsx
const StyledCard = styled(Paper)(({ theme }) => ({
  borderRadius: 3, // 24px - Modern card appearance
  backgroundColor: theme.palette.background.paper,
}))
```

### Component Styling

- Use Material UI's `sx` prop for styling components
- For complex or reusable styles, create a dedicated styles object
- Follow this structure for component files with styles:

| Approach              | Pros                                                                                 | Cons                                                               | When to Use                                           |
| --------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------- |
| `styled()` components | Co-locates styles with reusable primitives, theme-aware by default, enables variants | Less flexible for one-off overrides, additional component wrappers | Shared patterns across the app (cards, layout shells) |
| `sx` prop             | Inline, readable, great for component-specific tweaks, supports responsive objects   | Can become verbose if reused, harder to share between components   | Localized styling, prototypes, conditional styles     |

```tsx
import { Box, styled } from '@mui/material'

// Option 1: Using styled components
const StyledContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
}))

// Option 2: Using sx prop
const MyComponent: React.FC = () => {
  return (
    <Box
      sx={{
        p: 2,
        bgcolor: 'background.paper',
        borderRadius: 3,
      }}
    >
      {/* Component content */}
    </Box>
  )
}
```

### UI Elements

#### Cards and Containers

- Use Material UI's `Paper` component for cards and elevated content
- Apply consistent elevation levels:

| Elevation         | Use Case                            | Example Components                 |
| ----------------- | ----------------------------------- | ---------------------------------- |
| `elevation={1}`   | Default cards and containers        | Recent posts, social blocks        |
| `elevation={2-3}` | Highlighted or interactive elements | Hoverable cards, featured callouts |
| `elevation={4+}`  | Modals, dialogs, transient overlays | Dialogs, command palettes          |

#### Navigation and Links

- Text links should use the `primary.main` color
- Apply hover effects for better interactivity
- Use Material UI's `Link` component for text links and `Button` for action links
- Include appropriate icons where applicable

#### Forms and Inputs

- Use Material UI form components
- Provide validation and feedback for all input fields
- Maintain consistent label and helper text patterns

#### Icons

- Use Material UI icons (`@mui/icons-material`) for all iconography
- Keep icons at standard sizes:

| Size                | Description                 | Typical Context                           |
| ------------------- | --------------------------- | ----------------------------------------- |
| `fontSize="small"`  | Compact or inline icons     | Buttons with dense content, inline labels |
| `fontSize="medium"` | Default size for general UI | Navigation lists, cards                   |
| `fontSize="large"`  | Prominent visual anchors    | Section headers, hero callouts            |

### Responsiveness

- Use Material UI's `Grid` system for complex layouts
- Implement responsive breakpoints consistently:

| Breakpoint | Range      | Device Type   | Common Usage                                |
| ---------- | ---------- | ------------- | ------------------------------------------- |
| `xs`       | 0-599px    | Mobile        | Single-column layouts, collapsed navigation |
| `sm`       | 600-899px  | Tablet        | Menu and name share one row                 |
| `md`       | 900-1199px | Desktop       | Larger type in the same single column       |
| `lg`       | 1200px+    | Large Desktop | Wide hero sections, multi-column dashboards |

Example:

```tsx
<Grid container spacing={2}>
  <Grid item xs={12} sm={6} md={4}>
    {/* Content that takes full width on mobile, half on tablet, third on desktop */}
  </Grid>
</Grid>
```

### Accessibility

- Maintain a minimum contrast ratio of 4.5:1 for text
- Use semantic HTML elements
- Include proper ARIA attributes for interactive elements
- Ensure all interactive elements have focus states
- Support keyboard navigation for all interactive features

## Article Guidelines

This section provides guidelines for creating and maintaining articles on the site.

### File Structure

- Place article page wrappers in the `src/pages/articles` directory
- Place article content JSON files in the `src/data/articles` directory
- Follow the established naming convention (e.g., `Why[Topic].tsx`)
- Maintain consistency with existing article components

### Article Content

Each article should follow these general principles:

1. **Structure**: Include key takeaways, introduction, content sections with headings, and conclusion
2. **Component Usage**: Use appropriate Material UI components (Typography, List, Divider, etc.)
3. **Code Examples**: Use `LazySyntaxHighlighter` for code examples with proper language specification
4. **Styling**: Follow the project's style guide for spacing, colors, and typography

#### JSON-Driven Articles

- Articles are rendered from JSON using the `JsonBlogPost` wrapper and `ArticleRenderer`.
- JSON schema is defined by `ArticleContent` and `ArticleDocument` in `src/types/articleContent.ts`.
- Store content as `src/data/articles/Why[Topic].json` and import it in the page wrapper.

Example page wrapper:

```tsx
import React from 'react'
import JsonBlogPost from '../../components/JsonBlogPost'
import { ArticleDocument } from '../../types/articleContent'
import content from '../../data/articles/WhyReactJS.json'

const WhyReactJS: React.FC = () => (
  <JsonBlogPost
    title='Why I Choose React'
    author='Raymond Perez'
    date='2024-07-04'
    content={content as ArticleDocument}
  />
)

export default WhyReactJS
```

### Adding New Articles

When adding a new article:

1. Add metadata (title, date, path, topic, and lazy import) to `src/constants/posts.ts`
2. Create the JSON file in `src/data/articles/` following the `ArticleDocument` schema
3. Create a minimal page wrapper in `src/pages/articles/` that imports the JSON and renders `JsonBlogPost`
4. Ensure URL paths follow the established pattern and test navigation

### Article Testing

- Verify rendering in both desktop and mobile views
- Check all links and references
- Ensure code examples display correctly
- Test navigation to and from your article

#### Adding a New Blog Post

Add your post's metadata (title, date, path, topic, and component import) to `src/constants/posts.ts`. An optional `excerpt`, a sentence quoted from the article, shows while the post is the newest one. This array is the single source for routing, navigation, and the home Writing list. No other changes are needed.

## Case Study Guidelines

Case studies provide detailed documentation of project work, including problem-solving approaches, technical decisions, and outcomes. They integrate with the projects list to offer deeper insights into specific projects.

### File Structure

- Case study page components: `src/pages/case-studies/`
- Case study content JSON: `src/data/case-studies/[name].json`
- Case study metadata JSON: `src/data/case-studies/[name]-metadata.json`
- Case study routing: `src/constants/caseStudies.ts`
- Type definitions: `src/types/caseStudy.ts`

### Case Study Components

A case study consists of three parts:

1. **Metadata** (`[name]-metadata.json`): Project details displayed in a sidebar card
2. **Content** (`[name].json`): The narrative content using the same `ArticleDocument` schema as articles
3. **Page Component** (`[name].tsx`): Wrapper that combines metadata and content

### Creating a New Case Study

#### Step 1: Create Metadata File

Create `src/data/case-studies/[name]-metadata.json`:

```json
{
  "project": "Project Name",
  "role": "Your Role",
  "timeline": "Duration or Status",
  "techStack": ["Technology 1", "Technology 2"],
  "links": [
    {
      "url": "https://example.com",
      "label": "Visit Project",
      "ariaLabel": "Visit Project Name (opens in new window)"
    }
  ]
}
```

#### Step 2: Create Content File

Create `src/data/case-studies/[name].json` following the `ArticleDocument` schema (same as articles). You can use markdown-style links in paragraph content: `[link text](https://url.com)`.

#### Step 3: Create Page Component

Create `src/pages/case-studies/[Name].tsx`:

```tsx
import React from 'react'
import JsonBlogPost from '../../components/JsonBlogPost'
import { ArticleContent } from '../../types/articleContent'
import { caseStudies } from '../../constants/caseStudies'
import articleContent from '../../data/case-studies/[name].json'
import caseStudyMetadata from '../../data/case-studies/[name]-metadata.json'
import { PROFILE } from '../../constants/profile'
import { Box, Typography, Chip, Stack, Link, Card, CardContent, Divider } from '@mui/material'
import LaunchIcon from '@mui/icons-material/Launch'
import { useLocation } from 'react-router-dom'
import { CaseStudyMetadata } from '../../types/caseStudy'

const metadata = caseStudyMetadata as CaseStudyMetadata

const [Name]: React.FC = () => {
  const location = useLocation()
  const caseStudy = caseStudies.find((cs) => cs.path === location.pathname)

  if (!caseStudy) {
    return (
      <JsonBlogPost
        title='Case Study Title'
        author={PROFILE.name}
        date='YYYY-MM-DD'
        content={articleContent as ArticleContent[]}
      />
    )
  }

  const metadataCard = (
    <Card
      elevation={2}
      sx={{ borderRadius: 3, border: 1, borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
        {/* Metadata card content - see Prejump.tsx for full example */}
      </CardContent>
    </Card>
  )

  return (
    <JsonBlogPost
      title={caseStudy.title}
      author={PROFILE.name}
      date={caseStudy.date}
      content={articleContent as ArticleContent[]}
      metadata={metadataCard}
    />
  )
}

export default [Name]
```

#### Step 4: Register Route

Add the case study to `src/constants/caseStudies.ts`:

```tsx
{
  title: 'Case Study Title',
  date: 'YYYY-MM-DD',
  path: '/case-studies/[name]',
  project: 'Project Name',
  role: 'Your Role',
  timeline: 'Duration or Status',
  Component: lazy(() => import('../pages/case-studies/[Name]')),
}
```

#### Step 5: Link from Project

Add `caseStudyUrl` to the project entry in `src/data/content/projects.json`:

```json
{
  "title": "Project Name",
  "caseStudyUrl": "/case-studies/[name]"
  // ... other project fields
}
```

### Case Study Content Guidelines

- Use the same `ArticleDocument` schema as articles
- Include sections like: Executive Summary, Problem, Solution, Challenges & Solutions, Results & Impact, Conclusion
- Use markdown-style links in paragraph content: `[text](url)`
- Include tables, lists, and code examples as appropriate
- Focus on technical decisions, problem-solving, and measurable outcomes

### Integration with Projects

- Projects can optionally link to case studies via the `caseStudyUrl` field
- The `Projects` component automatically displays a "View Case Study" button when `caseStudyUrl` is present
- Case studies are accessible via direct URL even without project links

### Example

See `src/pages/case-studies/Prejump.tsx` and `src/data/case-studies/prejump.json` for a complete reference implementation.

## Content Flow

This section explains how to update site content that is stored in structured data files. The content data in `src/data/content/` is the **source of truth** for site content, ensuring consistency across the site and other assets.

### Content Data Overview

Site content is stored in structured JSON files in `src/data/content/`. These files are version-controlled and validated by automated tests. All components that display this content read directly from these files.

### Content Data Files

| File                | Content Type                                                                                       | Used By            |
| ------------------- | -------------------------------------------------------------------------------------------------- | ------------------ |
| `profile.json`      | Profile information (name, role, image, email, location, description)                              | Content type tests |
| `projects.json`     | Project portfolio items (title, description, technologies, URLs, optional caseStudyUrl and system) | `Home` page        |
| `stack.json`        | Layers of the stack with technologies and work, all restated from the files below                  | `Home` page        |
| `achievements.json` | Achievement list items                                                                             | `Home` page        |
| `experiences.json`  | Work experience entries (title, company, duration, bullets)                                        | `Home` page        |
| `education.json`    | Education entries (degree, school, duration, details)                                              | `Home` page        |

### Updating Content Data

1. **Edit the appropriate JSON file** in `src/data/content/`
2. **Follow the TypeScript schema** defined in `src/types/contentData.ts`
3. **Run validation tests** to ensure your changes are valid:
   ```bash
   npm test src/types/contentData.test.ts
   ```
4. **Verify the changes** by running the development server:
   ```bash
   npm run dev
   ```

### Content Data Schema

All content data files must conform to their TypeScript interfaces defined in `src/types/contentData.ts`:

- `Profile` - Profile information with location object
- `ProfessionalSummary` - Single text field for summary
- `Project[]` - Array of project objects with required and optional fields
- `Achievement[]` - Array of achievement text items
- `Experience[]` - Array of experience entries with bullets
- `Education[]` - Array of education entries

### Validation and CI

Content data files are automatically validated:

- **Local validation**: Run `npm test` to validate content data schema
- **CI validation**: The CI pipeline automatically runs content data validation tests on every push and pull request
- **Type checking**: TypeScript ensures all JSON files match their interfaces during build

If content data validation fails, the CI build will fail, preventing invalid content from being merged.

### Workflow Best Practices

1. **Update content data first**: When updating site content, always update the JSON files in `src/data/content/` first
2. **Test locally**: Run tests and verify changes in the development server before committing
3. **Keep data structured**: Maintain consistent formatting and structure across all content files
4. **Version control**: All content changes should be committed with meaningful commit messages

## Release Process

For information about the release process, versioning, and deployment, see [RELEASE_PROCESS.md](docs/RELEASE_PROCESS.md).

The release process covers:

- Automated and manual release workflows
- Version management and semantic versioning
- Changelog generation and maintenance
- Pre-release checklist and post-release tasks
- Troubleshooting common release issues

---

Thank you for contributing to rayperez-site!
