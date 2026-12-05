import type { Film } from './api'

export const filmSortOptions = [
  ['default', 'Обычный порядок'],
  ['added-new', 'Недавно добавленные'],
  ['added-old', 'Давно добавленные'],
  ['release-new', 'Новые по году выпуска'],
  ['release-old', 'Старые по году выпуска'],
  ['recommended', 'Кто посоветовал'],
  ['creator', 'Кто добавил'],
  ['genre', 'По жанру'],
  ['title', 'По названию'],
  ['rating', 'По средней оценке'],
] as const

export type FilmSort = typeof filmSortOptions[number][0]
const collator = new Intl.Collator('ru', { sensitivity: 'base', numeric: true })
const moscowYear = new Intl.DateTimeFormat('ru', { timeZone: 'Europe/Moscow', year: 'numeric' })

export function filmGroups(
  films: Film[], sort: FilmSort, author: (film: Film) => string, average: (id: string) => number | null,
) {
  if (sort === 'default') return [{ title: null, rows: films }]
  const descending = sort === 'added-new' || sort === 'release-new' || sort === 'rating'
  const items = films.map(film => {
    switch (sort) {
      case 'added-new':
      case 'added-old': {
        const date = film.created_at ? Date.parse(film.created_at) : NaN
        return Number.isFinite(date)
          ? { film, key: date, title: moscowYear.format(date) }
          : { film, key: null, title: 'Дата добавления неизвестна' }
      }
      case 'release-new':
      case 'release-old':
        return { film, key: film.payload.year ?? null, title: film.payload.year?.toString() ?? 'Год выпуска неизвестен' }
      case 'recommended': {
        const name = film.payload.recommended_by?.trim() || null
        return { film, key: name, title: name ?? 'Без рекомендации' }
      }
      case 'creator': {
        const name = author(film)
        return { film, key: name, title: name }
      }
      case 'genre': {
        const name = film.payload.genres?.[0] ?? null
        return { film, key: name, title: name ?? 'Без жанра' }
      }
      case 'title': {
        const first = film.title.trim().charAt(0).toLocaleUpperCase('ru')
        return { film, key: film.title, title: /^\p{L}$/u.test(first) ? first : 'Цифры и символы' }
      }
      case 'rating': {
        const value = average(film.id)
        return { film, key: value, title: value === null ? 'Без общей оценки' : value.toLocaleString('ru') + ' из 10' }
      }
    }
  })
  items.sort((a, b) => {
    if (a.key === null) return b.key === null ? 0 : 1
    if (b.key === null) return -1
    const order = typeof a.key === 'number' && typeof b.key === 'number'
      ? a.key - b.key : collator.compare(String(a.key), String(b.key))
    return descending ? -order : order
  })
  const groups = new Map<string, { title: string; rows: Film[] }>()
  for (const { film, title } of items) {
    const key = title.toLocaleLowerCase('ru')
    const group = groups.get(key)
    if (group) group.rows.push(film)
    else groups.set(key, { title, rows: [film] })
  }
  return [...groups.values()]
}
