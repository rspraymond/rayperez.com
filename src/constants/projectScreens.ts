import clipsFinder from '../assets/projects/clips-finder-desktop.webp'
import palworldMap from '../assets/projects/palworld-map-desktop.webp'
import prejump from '../assets/projects/prejump-desktop.webp'

/** 1440 by 900 captures of the live sites, by project title. A project without one shows its text alone. */
export const PROJECT_SCREENS: Readonly<Record<string, string | undefined>> = {
  Prejump: prejump,
  'Twitch Clips Finder': clipsFinder,
  'Palworld Fast Travel Map': palworldMap,
}
