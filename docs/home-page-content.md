# Updating the home page content

What to edit when a job, a project, a skill, or an article changes. How the page is built and styled is in [page-sections-and-skeletons.md](page-sections-and-skeletons.md).

## Find your change

| If you want to…                 | Edit                                                                                           | Also check                                                           |
| ------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Start a new job                 | `src/data/content/experiences.json`, first entry, and `employer` in `src/constants/profile.ts` | End the previous role's `duration`, and update the resume PDF        |
| Add work to a role              | `bullets` in `experiences.json`                                                                | The role with the most bullets opens by default                      |
| Add a project                   | `src/data/content/projects.json`                                                               | The first project leads the section                                  |
| Show a capture of a project     | A `.webp` file in `src/assets/projects/`, then a line in `src/constants/projectScreens.ts`     | The key must equal the project's `title`                             |
| Draw how the lead project works | `system` on the first project in `projects.json`                                               | Each `decision` restates the case study                              |
| Add a technology to the stack   | `technologies` on a layer in `src/data/content/stack.json`                                     | It must already appear in a role, a project, or the case study       |
| Add a line of work to the stack | `work` on a layer in `stack.json`                                                              | `source` must equal a senior role's `company` or a project's `title` |
| Add an article                  | [Adding new articles](../CONTRIBUTING.md#adding-new-articles)                                  | `topic` picks its group, and the newest article leads                |
| Change the introduction         | `tagline` in `src/constants/profile.ts`                                                        | It is the first paragraph on the page                                |

`src/data/content/profile.json` does not feed the page. The page reads `src/constants/profile.ts`.

## Rules the page follows

| Rule                                                                   | Why                                                                                                                      |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Only roles with "senior" in the `title` show on Home                   | The resume carries the full history                                                                                      |
| Entries show in file order                                             | Put the newest role and the strongest project first                                                                      |
| A role with one bullet shows in full, with nothing to open             | There is no more to reveal                                                                                               |
| Company and project names become addresses, such as `/#dealer-inspire` | Renaming one breaks links people have saved                                                                              |
| A company or project name appears once on Home                         | Two entries with one name would share an address, and a link would reach only the first                                  |
| The stack has four layers                                              | The drawing is built for four. A fifth needs changes in `StackDrawing.tsx`, `stackGeometry.ts`, and `src/types/stack.ts` |
| Captures are 16 by 10, such as 1280 by 800                             | The page holds that space before the image loads                                                                         |

## Example: a new job

1. Add the role to the top of `experiences.json`:

   ```json
   {
     "title": "Senior Software Engineer",
     "company": "Example, Inc. (Example.com)",
     "duration": "Jan 2027 - Present",
     "bullets": ["What you build there."]
   }
   ```

2. Change the previous role's `duration` so only one role says `Present`.
3. Set the same name in `src/constants/profile.ts`. The introduction and the structured data for search engines both read it:

   ```ts
   employer: { name: 'Example, Inc.', alternateName: 'Example.com' },
   ```

## Check your work

```bash
npm test -- src/types/contentData.test.ts src/components src/constants
npm run dev
```

| Tests catch                                                      | A person has to check                             |
| ---------------------------------------------------------------- | ------------------------------------------------- |
| A missing or wrong field                                         | That each sentence in the stack is true           |
| An employer that differs between `profile.ts` and the first role | That the resume PDF matches                       |
| A second role marked `Present`                                   | That a new capture looks right on a phone         |
| A stack technology or source that is not in the work history     | That each `decision` still matches the case study |
