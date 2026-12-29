# Page sections and route skeletons

How the site column, the menu, and the content sections on Home and About are built, and how those routes stay fast and steady while their code loads. Home and About look different on purpose: Home is the overview an employer sees first, and About is a plain reference page.

## The pieces

| File                               | Role                                                                                                                                |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `src/styles/sectionStyles.ts`      | Column width, page spacing, type scale, and text link look for About and shared text                                                |
| `src/styles/homeTheme.ts`          | Colors, fonts, and theme for Home only                                                                                              |
| `src/styles/homeStyles.ts`         | Column width, type scale, buttons, and the raised surface for Home only                                                             |
| `src/components/SiteLayout.tsx`    | Header and menu, the page, then the footer. One reading column everywhere except Home, which gets the full width and the home theme |
| `src/components/Header.tsx`        | Menu with no menu button; sticky with a blur from `sm` up, and the name hidden on phones                                            |
| `src/components/HomeSection.tsx`   | A Home section: large `h2`, optional side column that stays in view, and the jump target                                            |
| `src/components/SectionCard.tsx`   | About sections: a plain `section` with a top rule and a small uppercase `h2`, named for assistive technology by `aria-labelledby`   |
| `src/components/ItemHeader.tsx`    | Title, detail, and dates row in Education                                                                                           |
| `src/components/Intro.tsx`         | Home page name, photo, introduction, contact buttons, and the stack, rendered outside `Suspense`                                    |
| `src/components/StackExplorer.tsx` | Pick a layer of the stack to see the work behind it                                                                                 |
| `src/components/StackDrawing.tsx`  | The drawing of the stack. Its shapes are positioned by `src/utils/stackGeometry.ts`                                                 |
| `src/components/SystemDiagram.tsx` | How the lead project fits together. Pick a part to read the decision behind it, from `system` in `projects.json`                    |
| `src/components/PickOption.tsx`    | The radio button both drawings use, drawn as a labeled box                                                                          |
| `src/components/Writing.tsx`       | The newest article, then the rest grouped by topic, on Home                                                                         |
| `src/components/RouteSkeleton.tsx` | Placeholders for Home and About, built from the same styles as the real sections                                                    |

## Type scale

Change sizes in these files, never inline, so the skeletons keep matching.

Shared, in `sectionStyles.ts`:

| Role          | Export             | Element                                    |
| ------------- | ------------------ | ------------------------------------------ |
| Section label | `SECTION_LABEL_SX` | `h2` in SectionCard                        |
| Item title    | `ITEM_TITLE_SX`    | `h3` for a project, company, or school     |
| Role, degree  | `META_SX`          | text beside the item title                 |
| Dates         | `DATES_SX`         | never wraps, uses tabular numbers          |
| Body          | `BODY_SX`          | descriptions, bullets, the Skills sentence |

Home only, in `homeStyles.ts`:

| Role            | Export            | Element                                           |
| --------------- | ----------------- | ------------------------------------------------- |
| Name            | `HOME_NAME_SX`    | `h1` in Intro                                     |
| Introduction    | `HOME_LEAD_SX`    | first paragraph in Intro                          |
| Section heading | `HOME_HEADING_SX` | `h2` in HomeSection                               |
| Item title      | `HOME_TITLE_SX`   | `h3` for a project, company, or topic             |
| Data            | `HOME_DATA_SX`    | dates and technology lists, in the monospace font |

## Home

The page leads with engineering work, not decoration. Every drawing on it has to explain something real.

- **The stack** reads `src/data/content/stack.json`. Every technology and every line of work in it must already appear in the experience, project, or case study data, and `StackExplorer.test.tsx` fails when a technology or a source does not. A source name links to that role or project on the page, through the id `toSlug` makes from its name.
- **The system diagram** shows for the first project only, and only when it has a `system` in `projects.json`. Each part's `decision` restates the case study.
- **Project captures** are `.webp` files in `src/assets/projects/`, listed in `src/constants/projectScreens.ts`. A project without one shows as text.
- **Depth** has one meaning. `RAISED_SX` marks what is open, newest, picked, or something to press, such as a project capture. Everything else stays flat on the page, with no chips. The parts of the system diagram keep an outline, because the arrows need boxes to connect.
- **Gold** marks what is picked in the stack or the system diagram, and nothing else.
- **Motion** only answers the visitor, such as picking a layer, opening a role, or pointing at a capture. Nothing moves on its own. Wrap every transition in `MOTION_OK` so it stays off for people who ask for less motion.
- **Experience** opens the role with the most work. A role with a single line shows it in full and has nothing to open.
- **Fonts** are self hosted. `SiteLayout` declares them on Home only, so other routes never download them.

## Rules for a section

- Wrap it in `HomeSection` on Home and `SectionCard` on About.
- One `h1` per page. Section headings are `h2`, items are `h3`, and a detail inside an item is `h4`.
- Text links use `TEXT_LINK_PROPS`. It applies `primary.dark`, which passes AA contrast on the light background where `primary.main` does not, and always underlines.
- When the same link text repeats, such as "Visit site", give each link an `aria-label` that starts with the visible text and names the item.
- Use theme palette tokens only. The colors behind them on Home, and the colors of the stack drawing, live in `homeTheme.ts`.
- Pages do not set their own width or side padding. `SiteLayout` owns both through `SITE_COLUMN_MAX_WIDTH`, and pages use `PAGE_SX` for vertical spacing only. Home is the exception: its sections use `HOME_COLUMN_SX`.
- A Home section the menu jumps to takes its `id` and title from `HOME_SECTIONS` in `src/constants/paths.ts`. Home scrolls to the hash after it loads, because the browser's own jump happens before the lazy sections exist. If the hash names a role, Home opens it first.
- On About, add no transitions or animations, so its sections need no reduced motion handling.

## Loading a route

The default fallback, `LoadingFallback`, covers the page with a spinner. That hides the prerendered heading and delays the largest paint until the route chunk arrives. Home and About avoid it.

| If the route content is…                          | Do this                                                          | Example                                 |
| ------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------- |
| Known at build time and small                     | Render it outside `Suspense` so it paints with the entry chunk   | `Intro` on `/` in `AppContent.tsx`      |
| Loaded with the route chunk, with a stable layout | Use a matching skeleton from `RouteSkeleton.tsx` as the fallback | `HomeSectionsSkeleton`, `AboutSkeleton` |
| Anything else                                     | Use `LoadingFallback`                                            | articles, case studies, Not Found       |

### Building a skeleton

- Compose it from the same styles as the real section: `HomeSection` and `homeStyles.ts` for Home, `SectionSkeleton` and `sectionStyles.ts` for About. A text `Skeleton` takes its height from the font size and line height it is given, so each bar fills exactly one line of the real text.
- Match line counts that change by breakpoint. For example, the About heading has three bars on phones and one from `sm` up.
- Set `minHeight: '100vh'` so the footer cannot move into view before the content arrives.
- Put `aria-busy='true'` on the wrapper, and keep `animation={false}` on the bars.
- Never put real copy in a skeleton that also lives elsewhere.

## Checking your change

| Check             | How                                                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Behavior          | `npm run test`. Query by role and accessible name, as in `AppContent.routes.test.tsx`, which proves the Home heading renders before the Home chunk loads                                     |
| Crawler HTML      | `routeDescriptions.test.ts` covers the home lead and outline, and the About outline                                                                                                          |
| Skeleton fidelity | On `npm run preview`, block the route chunk in the browser's network tools and compare against the loaded page at 390px and 1440px. The Intro and the first section's top edge must not move |
| Speed             | Run Lighthouse on the build before and after your change. LCP and CLS must not get worse                                                                                                     |

Styling is checked in the browser, not in unit tests, because jsdom does not compute responsive MUI styles.
