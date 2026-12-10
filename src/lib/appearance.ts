export type Palette = 'dark' | 'light' | 'warm'
export const THEMES = [
  { value: 'system', label: 'Системная' },
  { value: 'dark', label: 'Графит' },
  { value: 'light', label: 'Фарфор' },
  { value: 'warm', label: 'Лён' },
] as const
export type ThemeChoice = typeof THEMES[number]['value']
export const ACCENTS = {
  standard: { label: 'По теме', dark: '#F1EFEB', light: '#2D4037', warm: '#854738' },
  blue: { label: 'Сланец', dark: '#A6C0D9', light: '#365972', warm: '#3B546B' },
  sand: { label: 'Песок', dark: '#D9C3A4', light: '#6E563C', warm: '#715536' },
  sage: { label: 'Шалфей', dark: '#B2C7AA', light: '#456146', warm: '#435B40' },
  clay: { label: 'Терракота', dark: '#DB8E77', light: '#854738', warm: '#854738' },
  mauve: { label: 'Дымчатый лиловый', dark: '#C5B2CF', light: '#634F72', warm: '#67516C' },
} as const
export type Accent = keyof typeof ACCENTS
const PALETTES = {
  dark: { bg: '#0A0A0A', card: '#171717', field: '#262626', line: '#383838', text: '#FAFAF9', muted: '#B3B3B3', on: '#191716' },
  light: { bg: '#F3F4F2', card: '#FFFFFF', field: '#EAEEEB', line: '#D8DEDA', text: '#202723', muted: '#535F59', on: '#FFFFFF' },
  warm: { bg: '#F4ECE0', card: '#FFF9F0', field: '#EDE0D1', line: '#D8C8B8', text: '#2D2520', muted: '#65574B', on: '#FFF9F0' },
} satisfies Record<Palette, Record<string, string>>
export type Appearance = { palette: Palette; colors: Record<keyof typeof PALETTES.dark | 'accent', string> }

export function describeAppearance(palette: Palette, accent: Accent): Appearance {
  return { palette, colors: { ...PALETTES[palette], accent: ACCENTS[accent][palette] } }
}

// Also runs inside the opaque-origin journal/board/dashboard frames. Keep the
// inputs finite and the vocabulary shared; never interpret a message as CSS.
function applyAppearance(root: HTMLElement, appearance: Appearance) {
  if (!appearance || !['dark', 'light', 'warm'].includes(appearance.palette)) return
  const colors = appearance.colors
  const names = ['bg', 'card', 'field', 'line', 'text', 'muted', 'on', 'accent'] as const
  if (!colors || !names.every(key => /^#[0-9a-f]{6}$/i.test(colors[key]))) return
  root.dataset.theme = appearance.palette === 'dark' ? 'dark' : 'light'
  root.dataset.appearance = appearance.palette
  for (const key of names) root.style.setProperty('--ui-' + key, colors[key])
}
export { applyAppearance }

// Static inlined script (no interpolated settings or private data). The app
// sends settings at init and via the established MessagePort on later changes.
export const pairedFrame = (html: string) => {
  const script = '<script>function syncAppearance(appearance){(' + applyAppearance.toString() + ')(document.documentElement,appearance)}</script>'
  return html.replace(/<script(?=[\s>])/, () => script + '<script')
}
