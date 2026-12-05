import { newId } from '../../lib/ids'
import { supabase } from '../../lib/supabase'

export type FilmStatus = 'watchlist' | 'watched'

export type FilmKind = 'film' | 'series'
export const standardGenres = ['Боевик', 'Детектив', 'Документальный', 'Драма', 'Исторический', 'Комедия',
  'Мелодрама', 'Мультфильм', 'Приключения', 'Семейный', 'Триллер', 'Ужасы', 'Фантастика', 'Фэнтези']

export interface PersonalReview {
  entry_id: string
  user_id: string
  rating: number | null
  note: string | null
}

export interface FilmPayload {
  kind?: FilmKind
  year?: number
  genres?: string[]
  description?: string
  poster?: string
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
  created_at?: string
  created_by: string
  updated_by?: string
  posterUrl?: string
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
  const [films, choices, genres, reviews] = await Promise.all([
    supabase.from('entries').select('id,title,payload,archived_at,version,created_at,created_by,updated_by')
      .eq('household_id', householdId).eq('section', 'films')
      .order('updated_at', { ascending: false }).order('id').returns<Film[]>(),
    supabase.from('film_choices').select('entry_id,user_id')
      .eq('household_id', householdId).eq('choice_date', date).eq('selected', true)
      .returns<FilmChoice[]>(),
    supabase.from('film_genres').select('name').eq('household_id', householdId).order('name'),
    supabase.from('film_personal_reviews').select('entry_id,user_id,rating,note')
      .eq('household_id', householdId).returns<PersonalReview[]>(),
  ])
  if (films.error) throw films.error
  if (choices.error) throw choices.error
  if (genres.error) throw genres.error
  if (reviews.error) throw reviews.error
  const files = films.data.flatMap(({ payload }) => payload.poster ? [payload.poster] : [])
  const posters = files.length ? await supabase.storage.from('film-posters').createSignedUrls(files, 3600) : null
  const urls = new Map(posters?.data?.map(({ path, signedUrl }) => [path, signedUrl]))
  return {
    films: films.data.map(film => ({ ...film, posterUrl: urls.get(film.payload.poster ?? '') ?? undefined })),
    choices: choices.data,
    genres: genres.data.map(({ name }) => name as string),
    reviews: reviews.data,
  }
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

export async function addFilmGenre(householdId: string, name: string) {
  const { error } = await supabase.from('film_genres').insert({ household_id: householdId, name })
  if (error && error.code !== '23505') throw error
  if (!error) return name
  const { data, error: readError } = await supabase.from('film_genres').select('name').eq('household_id', householdId)
  if (readError) throw readError
  return data.find(row => row.name.toLocaleLowerCase('ru') === name.toLocaleLowerCase('ru'))?.name ?? name
}

export async function uploadFilmPoster(householdId: string, file: File) {
  const path = householdId + '/' + newId()
  const { error } = await supabase.storage.from('film-posters').upload(path, file)
  if (error) throw error
  return path
}

export async function savePersonalReview(householdId: string, film: Film, rating?: number, note?: string) {
  const { error } = await supabase.rpc('film_mark_watched', {
    p_household: householdId, p_id: film.id, p_version: film.version, p_title: film.title,
    p_payload: film.payload, p_rating: rating ?? null, p_note: note ?? null,
  })
  if (error) throw error
}

export async function deleteArchivedFilm(householdId: string, film: Film) {
  const { error } = await supabase.rpc('film_delete_archived', {
    p_household:householdId, p_id:film.id, p_version:film.version,
  })
  if (error) throw error
}
