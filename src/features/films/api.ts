import { supabase } from '../../lib/supabase'

export type FilmStatus = 'watchlist' | 'watched'

export interface FilmPayload {
  status: FilmStatus
  note?: string
  url?: string
  recommended_by?: string
  rating?: number
  review?: string
}

export interface Film {
  id: string
  title: string
  payload: FilmPayload
  archived_at: string | null
  version: number
  created_by: string
}

export interface FilmChoice {
  entry_id: string
  user_id: string
}

export function todayInMoscow() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts()
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return [date.year, date.month, date.day].join('-')
}

export async function loadFilms(householdId: string, date: string) {
  const [films, choices] = await Promise.all([
    supabase.from('entries').select('id,title,payload,archived_at,version,created_by')
      .eq('household_id', householdId).eq('section', 'films')
      .order('updated_at', { ascending: false }).order('id').returns<Film[]>(),
    supabase.from('film_choices').select('entry_id,user_id')
      .eq('household_id', householdId).eq('choice_date', date).eq('selected', true)
      .returns<FilmChoice[]>(),
  ])
  if (films.error) throw films.error
  if (choices.error) throw choices.error
  return { films: films.data, choices: choices.data }
}

export async function saveFilm(householdId: string, film: {
  id: string
  version: number
  title: string
  payload: FilmPayload
  archived: boolean
}) {
  const { error } = await supabase.rpc('film_save', {
    p_household: householdId,
    p_id: film.id,
    p_version: film.version,
    p_title: film.title,
    p_payload: film.payload,
    p_archived: film.archived,
  })
  if (error) throw error
}

export async function setFilmChoice(householdId: string, filmId: string, date: string, selected: boolean) {
  const { error } = await supabase.rpc('film_set_choice', {
    p_household: householdId, p_id: filmId, p_date: date, p_selected: selected,
  })
  if (error) throw error
}

export function safeFilmUrl(value: string) {
  try {
    const url = new URL(value)
    return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password
      ? url.href : null
  } catch {
    return null
  }
}
