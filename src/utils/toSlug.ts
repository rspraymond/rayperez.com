/** "DHI Group, Inc. (Dice.com)" becomes "dhi-group-inc-dice-com", for ids and the links that point at them. */
export const toSlug = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
