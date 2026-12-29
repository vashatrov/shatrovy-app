// Цвета LU (lu-ios, docs/BRANDBOOK.md). Полупрозрачные токены LU здесь сведены к сплошным:
// рамки, кольца и подложки должны читаться и на фоне, и на карточке.
export type Palette = 'light' | 'gray' | 'dark' | 'night'
export const THEMES = [
  { value: 'system', label: 'Как в системе' },
  { value: 'light', label: 'Бумага' },
  { value: 'gray', label: 'Серый' },
  { value: 'dark', label: 'Графит' },
  { value: 'night', label: 'Ночь' },
] as const
export type ThemeChoice = typeof THEMES[number]['value']
const isDark = (palette: Palette) => palette === 'dark' || palette === 'night'

/** Тема из памяти браузера. «Лён» прежних версий стал «Бумагой». */
export function resolveTheme(value: string | null): ThemeChoice {
  if (value === 'warm') return 'light'
  return THEMES.find((theme) => theme.value === value)?.value ?? 'system'
}

const TINTS = {
  blue: { label: 'Синий', light: '#2F5D8C', dark: '#9DBFE6' },
  sage: { label: 'Шалфей', light: '#3F6E58', dark: '#93C4AA' },
  terracotta: { label: 'Терракота', light: '#9A4F36', dark: '#E3A188' },
  plum: { label: 'Слива', light: '#6B4C7A', dark: '#C9B0DA' },
  ochre: { label: 'Охра', light: '#7E6118', dark: '#DDBE7A' },
} as const
export type Accent = 'standard' | keyof typeof TINTS
export const ACCENTS: Record<Accent, string> = {
  standard: 'Как тема', blue: TINTS.blue.label, sage: TINTS.sage.label,
  terracotta: TINTS.terracotta.label, plum: TINTS.plum.label, ochre: TINTS.ochre.label,
}
const OLD_ACCENTS: Record<string, Accent> = { clay: 'terracotta', mauve: 'plum', sand: 'ochre' }

/** Акцент из памяти браузера, вместе с названиями прежних версий. */
export function resolveAccent(value: string | null): Accent {
  if (!value) return 'standard'
  if (Object.prototype.hasOwnProperty.call(OLD_ACCENTS, value)) return OLD_ACCENTS[value]
  return Object.prototype.hasOwnProperty.call(ACCENTS, value) ? value as Accent : 'standard'
}

const onLight = { on: '#FFFFFF', ok: '#4F8A63', good: '#3F7552', warn: '#83641C', bad: '#A4433A' }
const onDark = { on: '#141414', ok: '#86BE97', good: '#95C9A5', warn: '#DDBE7A', bad: '#E79A8E' }
const PALETTES = {
  light: { bg: '#F3F2EF', card: '#FFFFFF', field: '#ECEAE6', line: '#E4E2DE', text: '#22211F', muted: '#696763', soft: '#E4E3E0', ring: '#B2B1AF', base: '#2B2A28', ...onLight },
  gray: { bg: '#F0F0F0', card: '#FFFFFF', field: '#E9E9E9', line: '#E1E1E1', text: '#1C1C1C', muted: '#666666', soft: '#E1E1E1', ring: '#B0B0B0', base: '#262626', ...onLight },
  dark: { bg: '#121212', card: '#1F1F1F', field: '#2B2B2B', line: '#383838', text: '#ECECEC', muted: '#A2A2A2', soft: '#333333', ring: '#7B7B7B', base: '#E6E6E6', ...onDark },
  night: { bg: '#101215', card: '#1C1F24', field: '#272B31', line: '#343940', text: '#E8EAED', muted: '#A1A6AD', soft: '#30353C', ring: '#787D85', base: '#E3E6EA', ...onDark },
} satisfies Record<Palette, Record<string, string>>
type ColorName = Exclude<keyof typeof PALETTES.light, 'base'> | 'accent'
export type Appearance = { palette: Palette; colors: Record<ColorName, string> }

export const accentColor = (accent: Accent, palette: Palette) =>
  accent === 'standard' ? PALETTES[palette].base : TINTS[accent][isDark(palette) ? 'dark' : 'light']

export function describeAppearance(palette: Palette, accent: Accent): Appearance {
  return { palette, colors: { ...PALETTES[palette], accent: accentColor(accent, palette) } }
}

// Also runs inside the opaque-origin journal/board/dashboard frames. Keep the
// inputs finite and the vocabulary shared; never interpret a message as CSS.
function applyAppearance(root: HTMLElement, appearance: Appearance) {
  if (!appearance || !['light', 'gray', 'dark', 'night'].includes(appearance.palette)) return
  const colors = appearance.colors
  const names = ['bg', 'card', 'field', 'line', 'text', 'muted', 'soft', 'ring', 'on', 'ok', 'good', 'warn', 'bad', 'accent'] as const
  if (!colors || !names.every(key => /^#[0-9a-f]{6}$/i.test(colors[key]))) return
  root.dataset.theme = appearance.palette === 'dark' || appearance.palette === 'night' ? 'dark' : 'light'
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
