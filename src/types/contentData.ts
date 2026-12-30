export interface Location {
  city: string
  state: string
  stateName?: string
  country: string
}

export interface Profile {
  name: string
  role: string
  image: string
  email: string
  location: Location
  description: string
  twitterCreator: string
}

export interface SystemPart {
  name: string
  detail: string
  /** Why it is built this way, shown when the part is picked. */
  decision: string
}

/** How a project fits together: the ways in, the application they reach, and where it keeps its data. */
export interface ProjectSystem {
  entryPoints: SystemPart[]
  application: SystemPart
  store: SystemPart
}

export interface Project {
  title: string
  description: string
  system?: ProjectSystem
  technologies: string[]
  liveUrl: string
  githubUrl?: string
  caseStudyUrl?: string
  featured: boolean
}

export interface Achievement {
  text: string
}

export interface Experience {
  title: string
  company: string
  duration: string
  bullets: string[]
}

export interface Education {
  degree: string
  school: string
  duration: string
  details: string
}
