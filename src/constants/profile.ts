export const PROFILE = {
  name: 'Raymond Perez',
  role: 'Software Engineer',
  /** The first entry in experiences.json, repeated here so the intro does not load that file. */
  employer: { name: 'DHI Group, Inc.', alternateName: 'Dice.com' },
  tagline:
    'Software engineer in Denver who builds web applications alongside AI agents and writes about the decisions behind them.',
  image: '/assets/raymond-perez.jpg',
  twitterCreator: '@onlyray7',
  email: 'ray@rayperez.com',
  linkedinUrl: 'https://www.linkedin.com/in/raymond-perez-eng/',
  githubUrl: 'https://github.com/rspraymond',
  siteSourceUrl: 'https://github.com/rspraymond/rayperez.com',
  location: {
    city: 'Denver',
    state: 'CO',
    stateName: 'Colorado',
    country: 'US',
  },
  description:
    'Senior Software Engineer specializing in modern web development, performance optimization, and scalable architecture. Experienced in React.js, Node.js, TypeScript, and Laravel.',
} as const
