import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft } from 'lucide-react'
import type { Family } from '../../app/useFamily'
import { EmptyState } from '../../components/Feedback'
import { Sheet } from '../../components/Sheet'
import { Tabs } from '../../components/Tabs'
import { useToast } from '../../components/Toast'
import { toAppError } from '../../lib/errors'
import { newId } from '../../lib/ids'
import { useLiveReload, useOnline } from '../../lib/realtime'
import { href } from '../../lib/router'
import { loadFilms, safeFilmUrl, saveFilm, setFilmChoice, todayInMoscow, type Film, type FilmStatus } from './api'

type FilmsData = Awaited<ReturnType<typeof loadFilms>>
type Draft = {
  id: string
  version: number
  title: string
  url: string
  note: string
  recommendedBy: string
  rating: string
  review: string
  mode: 'details' | 'watched'
  status: FilmStatus
  archived: boolean
}

const tabs = [
  { key: 'watchlist', label: 'Хотим посмотреть', path: '/s/films' },
  { key: 'watched', label: 'Посмотрели', path: '/s/films/watched' },
  { key: 'archive', label: 'Архив', path: '/s/films/archive' },
]

function editDraft(film?: Film, mode: Draft['mode'] = 'details'): Draft {
  return {
    id: film?.id ?? newId(),
    version: film?.version ?? 0,
    title: film?.title ?? '',
    url: film?.payload.url ?? '',
    note: film?.payload.note ?? '',
    recommendedBy: film?.payload.recommended_by ?? '',
    rating: film?.payload.rating?.toString() ?? '',
    review: film?.payload.review ?? '',
    mode,
    status: mode === 'watched' ? 'watched' : film?.payload.status ?? 'watchlist',
    archived: Boolean(film?.archived_at),
  }
}

export function FilmsPage({ family, sub }: { family: Family; sub?: string }) {
  const tab = sub ?? 'watchlist'
  const { householdId, me, members } = family
  const [data, setData] = useState<FilmsData & { date: string }>()
  const [loadError, setLoadError] = useState(false)
  const [date, setDate] = useState(todayInMoscow)
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)
  const request = useRef(0)
  const online = useOnline()
  const toast = useToast()
  const formId = useId()
  const updatedFilm = draft ? data?.films.find((film) => film.id === draft.id && film.version !== draft.version) : undefined

  const reload = useCallback(async () => {
    const current = ++request.current
    const nextDate = todayInMoscow()
    setDate(nextDate)
    try {
      const result = await loadFilms(householdId, nextDate)
      if (current !== request.current) return
      setData({ ...result, date: nextDate })
      setLoadError(false)
    } catch {
      if (current === request.current) setLoadError(true)
    }
  }, [householdId])

  useEffect(() => {
    void reload()
    return () => { request.current += 1 }
  }, [reload])

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (todayInMoscow() !== date) void reload()
    }, 15_000)
    return () => window.clearInterval(timer)
  }, [date, reload])

  useLiveReload(['entries', 'film_choices'], householdId, () => { void reload() })

  const partner = members.find((member) => member.userId !== me.userId)
  const choices = data?.date === date ? data.choices : []
  const mine = new Set(choices.filter((choice) => choice.user_id === me.userId).map((choice) => choice.entry_id))
  const theirs = new Set(choices.filter((choice) => choice.user_id === partner?.userId).map((choice) => choice.entry_id))
  const isMatch = (id: string) => mine.has(id) && theirs.has(id)
  const query = search.trim().toLocaleLowerCase('ru')
  const films = (data?.films ?? []).filter((film) =>
    (tab === 'archive' ? Boolean(film.archived_at) : !film.archived_at && film.payload.status === tab)
    && [film.title, film.payload.note, film.payload.url, film.payload.recommended_by, film.payload.review].some((value) => value?.toLocaleLowerCase('ru').includes(query)),
  )
  if (tab === 'watchlist') films.sort((a, b) => Number(isMatch(b.id)) - Number(isMatch(a.id)))

  function openEditor(film?: Film, mode: Draft['mode'] = 'details') {
    setFormError('')
    setDraft(editDraft(film, mode))
  }

  async function mutate(action: () => Promise<void>, onError: (message: string) => void, onSaved?: () => void) {
    if (!online || pending) return
    setPending(true)
    try {
      await action()
      await reload()
      onSaved?.()
    } catch (error) {
      const appError = toAppError(error)
      onError(appError.message)
      if (appError.kind === 'conflict') void reload()
    } finally {
      setPending(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft) return
    const title = draft.title.trim()
    const note = draft.note.trim()
    const link = draft.url.trim()
    const url = link && link.toLocaleLowerCase('ru') !== 'нет' ? safeFilmUrl(link) : undefined
    const rating = draft.rating ? Number(draft.rating) : undefined
    const recommended_by = draft.recommendedBy.trim() || undefined
    const review = draft.review.trim() || undefined
    if (!title || url === null || (url && url.length > 2048)) {
      setFormError(!title ? 'Введите название фильма.' : 'Введите ссылку, которая начинается с https:// или http://.')
      return
    }
    setFormError('')
    void mutate(
      () => saveFilm(householdId, {
        ...draft, title, payload: { status: draft.status, note: note || undefined, url, recommended_by, rating, review },
      }),
      setFormError,
      () => {
        setDraft(null)
        const text = draft.mode === 'watched' ? 'Фильм отмечен как просмотренный'
          : draft.version ? 'Изменения сохранены' : 'Фильм добавлен'
        toast({ text })
      },
    )
  }

  function updateCard(film: Film, status: FilmStatus, archived: boolean, text: string) {
    void mutate(
      () => saveFilm(householdId, { ...film, payload: { ...film.payload, status }, archived }),
      (message) => toast({ text: message, tone: 'error' }),
      () => toast({ text }),
    )
  }

  return (
    <div className="sh-page sh-films">
      <a className="sh-back" href={href('/sections')}><ChevronLeft aria-hidden="true" size={20} /> Разделы</a>
      <header className="sh-page-header">
        <h1 className="sh-page-title">Фильмы</h1>
      </header>
      <Tabs label="Фильмы" current={tab} items={tabs} />
      <div className="sh-film-toolbar">
        <input className="sh-input" type="search" aria-label="Поиск по фильмам"
          placeholder="Найти фильм" value={search} onChange={(event) => setSearch(event.target.value)} />
        <button className="sh-btn sh-btn-primary" disabled={!online || pending} onClick={() => openEditor()}>
          Добавить фильм
        </button>
      </div>
      {!online && <p className="sh-offline" role="status">Нет сети. Изменения можно сохранить после подключения.</p>}
      {loadError && (
        <div className="sh-card sh-state" role="status">
          <p>Не удалось обновить список фильмов.</p>
          <button className="sh-btn sh-btn-secondary" onClick={() => void reload()}>Повторить</button>
        </div>
      )}
      {!data && !loadError && <div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка" />}
      {data && films.length === 0 && (
        <EmptyState title={query ? 'Ничего не найдено' : 'Здесь пока пусто'}
          text={query ? 'Попробуйте изменить запрос.' : tab === 'watchlist' ? 'Добавьте фильм, который хотите посмотреть.' : ''} />
      )}
      <ul className="sh-film-list">
        {films.map((film) => {
          const url = film.payload.url ? safeFilmUrl(film.payload.url) : null
          return (
            <li className="sh-card sh-film-card" key={film.id}>
              <h2 className="sh-card-title">{film.title}</h2>
              {tab === 'watchlist' && isMatch(film.id) && <p className="sh-film-match">Оба хотят посмотреть сегодня</p>}
              {tab === 'watchlist' && !mine.has(film.id) && theirs.has(film.id) && partner &&
                <p className="sh-muted">{partner.displayName} хочет посмотреть сегодня</p>}
              {film.payload.recommended_by && <p className="sh-muted">Кто посоветовал · {film.payload.recommended_by}</p>}
              {film.payload.status === 'watched' && film.payload.rating !== undefined &&
                <p className="sh-film-match">Оценка {film.payload.rating} из 10</p>}
              {film.payload.status === 'watched' && film.payload.review &&
                <p className="sh-film-note">{film.payload.review}</p>}
              {film.payload.note && <p className="sh-film-note">{film.payload.note}</p>}
              {url && <a className="sh-film-link" href={url} target="_blank" rel="noopener noreferrer">Открыть ссылку</a>}
              <div className="sh-row">
                {tab === 'watchlist' && (
                  <button className="sh-btn sh-btn-secondary" aria-pressed={mine.has(film.id)}
                    aria-label={'На сегодня: ' + film.title} disabled={!online || pending}
                    onClick={() => void mutate(
                      () => setFilmChoice(householdId, film.id, date, !mine.has(film.id)),
                      (message) => toast({ text: message, tone: 'error' }),
                    )}>На сегодня</button>
                )}
                {tab !== 'archive' && (
                  <button className="sh-btn sh-btn-quiet" disabled={!online || pending}
                    onClick={() => tab === 'watchlist'
                      ? openEditor(film, 'watched')
                      : updateCard(film, 'watchlist', false, 'Фильм возвращён в список')}>
                    {tab === 'watchlist' ? 'Посмотрели' : 'Вернуть в список'}
                  </button>
                )}
                {tab !== 'archive' && (
                  <button className="sh-btn sh-btn-quiet" disabled={!online || pending} onClick={() => openEditor(film)}>
                    Изменить
                  </button>
                )}
                <button className="sh-btn sh-btn-quiet" disabled={!online || pending}
                  onClick={() => updateCard(film, film.payload.status, tab !== 'archive',
                    tab === 'archive' ? 'Фильм восстановлен' : 'Фильм перенесён в архив')}>
                  {tab === 'archive' ? 'Восстановить' : 'В архив'}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      {draft && createPortal(
        <div className="sh-film-dialog">
          <Sheet
            title={draft.mode === 'watched' ? 'Отметить просмотренным' : draft.version ? 'Изменить фильм' : 'Добавить фильм'}
            onClose={() => { if (!pending) setDraft(null) }}
            footer={
              <button type="submit" form={formId} className="sh-btn sh-btn-primary sh-full" disabled={!online || pending}>
                {pending ? 'Сохраняем…' : draft.version ? 'Сохранить' : 'Добавить'}
              </button>
            }
          >
            <form id={formId} className="sh-film-form" onSubmit={submit}>
              {draft.mode === 'details' ? (
                <>
                  <label className="sh-field">Название
                    <input className="sh-input" required maxLength={200} disabled={pending} value={draft.title}
                      onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
                  </label>
                  <label className="sh-field">Кто посоветовал
                    <input className="sh-input" maxLength={120} disabled={pending} value={draft.recommendedBy}
                      placeholder="Необязательно" onChange={(event) => setDraft({ ...draft, recommendedBy: event.target.value })} />
                  </label>
                  <label className="sh-field">Ссылка
                    <input className="sh-input" inputMode="url" maxLength={2048} disabled={pending} value={draft.url}
                      placeholder="Необязательно" onChange={(event) => setDraft({ ...draft, url: event.target.value })} />
                  </label>
                  <label className="sh-field">Почему хотим посмотреть
                    <textarea className="sh-input" rows={3} maxLength={2000} disabled={pending} value={draft.note}
                      onChange={(event) => setDraft({ ...draft, note: event.target.value })} />
                  </label>
                </>
              ) : <p className="sh-card-title">{draft.title}</p>}
              {draft.status === 'watched' && (
                <>
                  <label className="sh-field">Оценка от 1 до 10
                    <select className="sh-input" disabled={pending} value={draft.rating}
                      onChange={(event) => setDraft({ ...draft, rating: event.target.value })}>
                      <option value="">Без оценки</option>
                      {Array.from({ length: 10 }, (_, index) => index + 1).map((value) =>
                        <option key={value} value={value}>{value} из 10</option>,
                      )}
                    </select>
                  </label>
                  <label className="sh-field">Заметка после просмотра
                    <textarea className="sh-input" rows={3} maxLength={2000} disabled={pending} value={draft.review}
                      placeholder="Что запомнилось?" onChange={(event) => setDraft({ ...draft, review: event.target.value })} />
                  </label>
                </>
              )}
              {formError && <p className="sh-error" role="alert">{formError}</p>}
              {updatedFilm && (
                <button type="button" className="sh-btn sh-btn-secondary" disabled={pending}
                  onClick={() => openEditor(updatedFilm, draft.mode)}>
                  Загрузить актуальную версию и сбросить правки
                </button>
              )}
            </form>
          </Sheet>
        </div>,
        document.getElementById('sh-root') ?? document.body,
      )}
    </div>
  )
}
