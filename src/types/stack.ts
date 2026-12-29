export interface StackWork {
  /** A company from experiences.json or a project from projects.json. */
  source: string
  text: string
}

export interface StackLayer {
  id: 'interface' | 'services' | 'data' | 'infrastructure'
  name: string
  technologies: string[]
  work: StackWork[]
}
