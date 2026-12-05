import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import {
  Archive, ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, Ellipsis, Film as FilmIcon,
  Pencil, Plus, Search, Star, Trash2, Tv, Undo2,
} from 'lucide-react'
import { filmGroups, filmSortOptions, type FilmSort } from './filmGroups'
import { RecommenderPicker } from './RecommenderPicker'
import type { Family } from '../../app/useFamily'
import { InlineField } from '../../components/InlineField'
import { EmptyState } from '../../components/Feedback'
import { SwipeArchive } from '../../components/SwipeArchive'
import { Sheet } from '../../components/Sheet'
import { Tabs } from '../../components/Tabs'
import { useToast } from '../../components/Toast'
import { toAppError } from '../../lib/errors'
import { newId } from '../../lib/ids'
import { useLiveReload, useOnline } from '../../lib/realtime'
import { href } from '../../lib/router'
import { addFilmGenre, deleteArchivedFilm, savePersonalReview, standardGenres, uploadFilmPoster, type FilmKind, loadFilms, safeFilmUrl, saveFilm, setFilmChoice, todayInMoscow, type Film, type FilmStatus } from './api'

type FilmsData = Awaited<ReturnType<typeof loadFilms>>
type Draft = {
  id: string
  version: number
  title: string
  kind: FilmKind
  year: string
  genres: string[]
  description: string
  poster?: string
  posterFile?: File
  url: string
  note: string
  recommendedBy: string
  rating: string
  review: string
  mode: 'details' | 'watched' | 'review'
  status: FilmStatus
  archived: boolean
}

const tabs = [
  { key: 'watchlist', label: 'Посмотреть', path: '/s/films' },
  { key: 'watched', label: 'Посмотрели', path: '/s/films/watched' },
]

function editDraft(film?: Film, mode: Draft['mode'] = 'details'): Draft {
  return {
    id: film?.id ?? newId(),
    version: film?.version ?? 0,
    title: film?.title ?? '',
    kind: film?.payload.kind ?? 'film',
    year: film?.payload.year?.toString() ?? '',
    genres: film?.payload.genres ?? [],
    description: film?.payload.description ?? '',
    poster: film?.payload.poster,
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
  const [draft, setDraft] = useState<Draft | null>(null)
  const [sort, setSort] = useState<FilmSort>('default')
  const [search, setSearch] = useState('')
  const [kind, setKind] = useState<FilmKind | 'all'>('all')
  const [newGenre, setNewGenre] = useState('')
  const [posterPreview, setPosterPreview] = useState('')
  const genreOptions = [...new Set([...standardGenres, ...(data?.genres ?? []), ...(draft?.genres ?? [])])]
  const personalReviews = (id: string) => data?.reviews.filter(review => review.entry_id === id) ?? []

  useEffect(() => {
    if (!draft?.posterFile) {
      setPosterPreview('')
      return
    }
    const url = URL.createObjectURL(draft.posterFile)
    setPosterPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [draft?.posterFile])
  const [formError, setFormError] = useState('')
  const [menuId, setMenuId] = useState<string | null>(null)
  const archiveReturn = useRef({ path:'/s/films', query:'' })
  const [inlineGenres, setInlineGenres] = useState<string[] | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [detailId, setDetailId] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const request = useRef(0)
  const online = useOnline()
  const toast = useToast()
  const formId = useId()
  const menuFilm = menuId ? data?.films.find((film) => film.id === menuId) : undefined
  const menuUrl = menuFilm?.payload.url ? safeFilmUrl(menuFilm.payload.url) : null
  const detailFilm = detailId ? data?.films.find((film) => film.id === detailId) : undefined
  const detailUrl = detailFilm?.payload.url ? safeFilmUrl(detailFilm.payload.url) : null
  const authorOf = (film: Film) =>
    members.find((member) => member.userId === film.created_by)?.displayName ?? 'Участник семьи'
  const dialogRoot = document.getElementById('sh-root') ?? document.body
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
    && (kind === 'all' || (film.payload.kind ?? 'film') === kind)
    && [film.title, film.payload.description, film.payload.genres?.join(' '), film.payload.note, film.payload.url, film.payload.recommended_by, film.payload.review].some((value) => value?.toLocaleLowerCase('ru').includes(query)),
  )
  if (sort === 'default' && tab === 'watchlist') films.sort((a, b) => Number(isMatch(b.id)) - Number(isMatch(a.id)))

  const vladimir = members.find(member => /владимир|володя|vladimir/i.test(member.displayName))
  const alena = members.find(member => /ал[её]на|al[ey]ona/i.test(member.displayName))
  const scores = (id: string) => {
    const reviews = personalReviews(id)
    return [
      reviews.find(review => review.user_id === vladimir?.userId)?.rating,
      reviews.find(review => review.user_id === alena?.userId)?.rating,
    ] as const
  }
  const groups = filmGroups(films, sort, authorOf, id => {
    const [first, second] = scores(id)
    return first && second ? (first + second) / 2 : null
  })
  const knownRecommenders = (data?.films ?? []).flatMap(film => film.payload.recommended_by ? [film.payload.recommended_by] : [])

  function openEditor(film?: Film, mode: Draft['mode'] = 'details') {
    setFormError('')
    setNewGenre('')
    const next = editDraft(film, mode)
    if (film && mode !== 'details') {
      const review = personalReviews(film.id).find(item => item.user_id === me.userId)
      next.rating = review?.rating?.toString() ?? ''
      next.review = review?.note ?? ''
    }
    setDraft(next)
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
      async () => {
        const original = data?.films.find(film => film.id === draft.id)
        if (draft.mode !== 'details' && original) {
          await savePersonalReview(householdId, { ...original, version: draft.version }, rating, review)
          return
        }
        let poster = draft.poster
        if (draft.posterFile) {
          poster = await uploadFilmPoster(householdId, draft.posterFile)
          const uploaded = poster
          setDraft(current => current ? { ...current, poster: uploaded, posterFile: undefined } : current)
        }
        await saveFilm(householdId, {
          ...draft, title, payload: {
            ...original?.payload, status: draft.status, note: note || undefined, url, recommended_by,
            kind: draft.kind, year: draft.year ? Number(draft.year) : undefined, genres: draft.genres,
            description: draft.description.trim() || undefined, poster,
          },
        })
      },
      setFormError,
      () => {
        setDraft(null)
        if (draft.mode === 'watched') {
          setSearch('')
          setKind('all')
          window.location.hash = href('/s/films/watched')
        }
        const text = draft.mode === 'watched' ? 'Фильм отмечен как просмотренный'
          : draft.version ? 'Изменения сохранены' : 'Фильм добавлен'
        toast({ text })
      },
    )
  }

  async function editInline(film: Film, field: 'title' | 'kind' | 'year' | 'description' | 'recommended_by' | 'note' | 'url', value: string) {
    if (!online || pending) return false
    const payload = { ...film.payload }
    if (field === 'kind') payload.kind = value === 'series' ? 'series' : 'film'
    else if (field === 'year') {
      const year = Number(value)
      if (value && (!Number.isInteger(year) || year < 1 || year > 9999)) {
        toast({ text:'Введите год от 1 до 9999', tone:'error' })
        return false
      }
      payload.year = value ? year : undefined
    } else if (field === 'url') {
      const url = value ? safeFilmUrl(value) : undefined
      if (value && !url) {
        toast({ text:'Введите ссылку с http:// или https://', tone:'error' })
        return false
      }
      payload.url = url ?? undefined
    } else if (field !== 'title') payload[field] = value || undefined
    let saved = false
    await mutate(
      () => saveFilm(householdId, { ...film, title: field === 'title' ? value : film.title, payload, archived:false }),
      message => toast({ text:message, tone:'error' }),
      () => { saved = true },
    )
    return saved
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
      <header className="sh-page-header">
        <a className={tab === 'archive' ? 'sh-back' : 'sh-film-eyebrow'} href={href(tab === 'archive' ? archiveReturn.current.path : '/sections')}
          onClick={() => { if (tab === 'archive') setSearch(archiveReturn.current.query) }}>
          {tab === 'archive' && <ChevronLeft aria-hidden="true" size={18} />}
          {tab === 'archive' ? 'Назад' : family.householdName}
        </a>
        <h1 className="sh-page-title">{tab === 'archive' ? 'Архив' : 'Фильмы'}</h1>
      </header>
      {tab !== 'archive' && <Tabs label="Фильмы" current={tab} items={tabs} />}
      <div className="sh-film-toolbar">
        <label className="sh-film-search">
          <Search size={19} aria-hidden="true" />
          <input className="sh-input" type="search" aria-label="Поиск по фильмам"
            placeholder={tab === 'archive' ? 'Поиск в архиве' : 'Поиск по фильмам'} value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        {tab !== 'archive' && <button className="sh-btn sh-btn-primary sh-film-add" aria-label="Добавить фильм" title="Добавить фильм"
          disabled={!online || pending} onClick={() => openEditor()}>
          <Plus size={23} aria-hidden="true" />
        </button>}
      </div>
      <div className="sh-tabs sh-film-kind-tabs" role="group" aria-label="Тип записи">
        {([['all', 'Все'], ['film', 'Фильмы'], ['series', 'Сериалы']] as const).map(([value, label]) => (
          <button key={value} className="sh-tabs-item" aria-pressed={kind === value} onClick={() => setKind(value)}>{label}</button>
        ))}
      </div>
      <label className="sh-film-sort">Сортировка
        <select value={sort} onChange={event => setSort(event.target.value as FilmSort)}>
          {filmSortOptions.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </label>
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
      {groups.map(({ title, rows }) => <section className="sh-film-group" key={title ?? 'default'}>
        {title && <h2>{title}</h2>}
        <ul className="sh-film-list">
        {rows.map(film => {
          const series = film.payload.kind === 'series'
          const match = tab === 'watchlist' && isMatch(film.id)
          const meta = [series ? 'Сериал' : 'Фильм', film.payload.year, film.payload.genres?.join(', ')].filter(Boolean).join(' · ')
          const [vladimirScore, alenaScore] = scores(film.id)
          return <li className="sh-film-list-item" key={film.id}>
            <SwipeArchive disabled={Boolean(film.archived_at) || !online || pending}
              onArchive={() => updateCard(film, film.payload.status, true, 'Фильм перенесён в архив')}>
              <button type="button" className={'sh-film-list-row' + (match ? ' sh-film-list-match' : '')} aria-haspopup="dialog"
                aria-label={vladimirScore && alenaScore
                  ? `${film.title}. Оценки: Володя ${vladimirScore} из 10, Алёна ${alenaScore} из 10`
                  : film.title} onClick={() => { setConfirmDelete(false); setInlineGenres(null); setDetailId(film.id) }}>
                <span className="sh-film-list-thumb" aria-hidden="true">
                  {film.posterUrl ? <img src={film.posterUrl} alt="" /> : series ? <Tv size={18} /> : <FilmIcon size={18} />}
                </span>
                <span className="sh-film-list-copy">
                  <strong>{highlightTitle(film.title, query)}</strong>
                  <small className="sh-film-row-meta">{meta}
                    {vladimirScore && alenaScore ? <span className="sh-film-row-ratings" role="img"
                      aria-label={`Оценки: Володя ${vladimirScore} из 10, Алёна ${alenaScore} из 10`}>
                      <Star size={12} aria-hidden="true" />
                      <span className="sh-film-vladimir-score">{vladimirScore}</span>
                      <span className="sh-film-alena-score">{alenaScore}</span>
                    </span> : null}
                  </small>
                  {match && <small className="sh-film-match">Оба хотят посмотреть сегодня</small>}
                </span>
                <ChevronRight className="sh-film-list-chevron" size={18} aria-hidden="true" />
              </button>
            </SwipeArchive>
          </li>
        })}
        </ul>
      </section>)}
      {tab !== 'archive' && <a className="sh-btn sh-btn-secondary sh-film-archive-link" href={href('/s/films/archive')}
        onClick={() => { archiveReturn.current = { path:tab === 'watched' ? '/s/films/watched' : '/s/films', query:search }; setSearch('') }}>
        <Trash2 size={17} aria-hidden="true" /> Архив <span className="sh-badge">{data?.films.filter(film => film.archived_at).length ?? 0}</span>
      </a>}
      {menuFilm && createPortal(
        <div className="sh-film-dialog">
          <Sheet title={menuFilm.title} onClose={() => setMenuId(null)}>
            <div className="sh-film-menu">
              {menuUrl && (
                <a className="sh-btn sh-btn-secondary" href={menuUrl} target="_blank" rel="noopener noreferrer"
                  onClick={() => setMenuId(null)}><ArrowUpRight size={18} aria-hidden="true" /> Открыть ссылку</a>
              )}
              {tab !== 'archive' && (
                <button className="sh-btn sh-btn-secondary" disabled={!online || pending}
                  onClick={() => { setMenuId(null); openEditor(menuFilm) }}>
                  <Pencil size={18} aria-hidden="true" /> Дополнить карточку
                </button>
              )}
              {tab === 'watched' && (
                <>
                  <button className="sh-btn sh-btn-secondary" disabled={!online || pending}
                    onClick={() => { setMenuId(null); openEditor(menuFilm, 'review') }}>
                    <Pencil size={18} aria-hidden="true" /> Изменить оценку и заметку
                  </button>
                  <button className="sh-btn sh-btn-secondary" disabled={!online || pending}
                    onClick={() => { setMenuId(null); updateCard(menuFilm, 'watchlist', false, 'Фильм возвращён в список') }}>
                    <Undo2 size={18} aria-hidden="true" /> Вернуть к просмотру
                  </button>
                </>
              )}
              <button className="sh-btn sh-btn-secondary" disabled={!online || pending}
                onClick={() => {
                  setMenuId(null)
                  updateCard(menuFilm, menuFilm.payload.status, tab !== 'archive',
                    tab === 'archive' ? 'Фильм восстановлен' : 'Фильм перенесён в архив')
                }}>
                {tab === 'archive' ? <Undo2 size={18} aria-hidden="true" /> : <Archive size={18} aria-hidden="true" />}
                {tab === 'archive' ? 'Восстановить' : 'В архив'}
              </button>
            </div>
          </Sheet>
        </div>,
        dialogRoot,
      )}
      {detailFilm && !draft && createPortal(
        <div className="sh-film-dialog">
          <Sheet title={confirmDelete ? 'Удалить фильм навсегда?' : detailFilm.title} onClose={() => { setDetailId(null); setConfirmDelete(false); setInlineGenres(null) }}
            footer={confirmDelete ? <>
              <button className="sh-btn sh-btn-secondary" disabled={pending} onClick={() => setConfirmDelete(false)}>Отмена</button>
              <button className="sh-btn sh-btn-primary" disabled={!online || pending} onClick={() => void mutate(
                () => deleteArchivedFilm(householdId, detailFilm),
                message => toast({ text:message, tone:'error' }),
                () => { setDetailId(null); setConfirmDelete(false); toast({ text:'Фильм удалён из архива' }) },
              )}>Удалить навсегда</button>
            </> : detailFilm.archived_at ? <>
              <button className="sh-btn sh-btn-secondary" disabled={!online || pending} onClick={() => { setDetailId(null); updateCard(detailFilm, detailFilm.payload.status, false, 'Фильм восстановлен') }}>Восстановить</button>
              <button className="sh-btn sh-btn-secondary" disabled={!online || pending} onClick={() => setConfirmDelete(true)}>Удалить навсегда</button>
            </> : <>
              <button className="sh-btn sh-btn-secondary" disabled={!online || pending} onClick={() => openEditor(detailFilm)}>
                <Pencil size={18} aria-hidden="true" /> Дополнить карточку
              </button>
              <button className="sh-btn sh-btn-secondary" aria-label={'Действия: ' + detailFilm.title}
                onClick={() => { setDetailId(null); setMenuId(detailFilm.id) }}><Ellipsis size={18} aria-hidden="true" /> Действия</button>
            </>}>
            {confirmDelete ? <p>«{detailFilm.title}» и оценки этой карточки будут удалены из архива.</p> : <>
            {detailFilm.posterUrl && <img className="sh-film-poster" src={detailFilm.posterUrl} alt="Постер" />}
            {detailFilm.payload.status === 'watchlist' && !detailFilm.archived_at && <div className="sh-film-actions sh-film-detail-actions">
              <button className="sh-btn sh-btn-secondary" aria-pressed={mine.has(detailFilm.id)}
                aria-label={'На сегодня: ' + detailFilm.title} disabled={!online || pending}
                onClick={() => void mutate(
                  () => setFilmChoice(householdId, detailFilm.id, date, !mine.has(detailFilm.id)),
                  message => toast({ text:message, tone:'error' }),
                )}><CalendarDays size={18} aria-hidden="true" /> На сегодня</button>
              <button className="sh-btn sh-btn-primary" disabled={!online || pending} onClick={() => openEditor(detailFilm, 'watched')}>
                <Check size={18} aria-hidden="true" /> Посмотрели
              </button>
            </div>}
            {isMatch(detailFilm.id) && !detailFilm.archived_at && detailFilm.payload.status === 'watchlist' &&
              <p className="sh-film-match">Оба хотят посмотреть сегодня</p>}
            {!mine.has(detailFilm.id) && theirs.has(detailFilm.id) && partner &&
              <p className="sh-muted">{partner.displayName} хочет посмотреть сегодня</p>}
            <dl className="sh-film-details">
              {([
                ['title', 'Название', detailFilm.title],
                ['kind', 'Тип', detailFilm.payload.kind ?? 'film'],
                ['year', 'Год', String(detailFilm.payload.year ?? '')],
                ['description', 'Описание', detailFilm.payload.description ?? ''],
                ['recommended_by', 'Кто посоветовал', detailFilm.payload.recommended_by ?? ''],
                ['note', 'Почему хотим посмотреть', detailFilm.payload.note ?? ''],
                ['url', 'Ссылка', detailFilm.payload.url ?? ''],
              ] as const).map(([field,label,value]) => <div key={field}><dt>{label}</dt><dd>
                {detailFilm.archived_at ? (field === 'kind' ? (value === 'series' ? 'Сериал' : 'Фильм') : value || 'Не указано') :
                  field === 'recommended_by' ? <RecommenderPicker householdId={householdId} known={knownRecommenders}
                    value={value} disabled={!online || pending}
                    onChange={next => { void editInline(detailFilm, field, next) }} /> :
                  <InlineField label={label} value={value} pending={!online || pending} required={field === 'title'}
                    number={field === 'year'} multiline={field === 'description' || field === 'note'}
                    maxLength={field === 'title' ? 200 : 2000}
                    options={field === 'kind' ? [{ value:'film', label:'Фильм' }, { value:'series', label:'Сериал' }] : undefined}
                    onSave={next => editInline(detailFilm, field, next)} />}
              </dd></div>)}
              <div><dt>Жанры</dt><dd>
                {detailFilm.archived_at ? detailFilm.payload.genres?.join(', ') || 'Не указано' :
                  <button type="button" className="sh-inline-trigger" aria-expanded={inlineGenres !== null}
                    onClick={() => setInlineGenres(inlineGenres === null ? detailFilm.payload.genres ?? [] : null)}>
                    {detailFilm.payload.genres?.join(', ') || 'Не указано'}
                  </button>}
                {inlineGenres !== null && !detailFilm.archived_at && <div className="sh-inline-options">
                  <div className="sh-film-pills" role="group" aria-label="Выбрать жанры">
                    {[...new Set([...genreOptions, ...(detailFilm.payload.genres ?? [])])].map(genre =>
                      <button key={genre} type="button" className="sh-btn sh-btn-secondary" aria-pressed={inlineGenres.includes(genre)}
                        disabled={pending} onClick={() => setInlineGenres(inlineGenres.includes(genre) ? inlineGenres.filter(value => value !== genre) : [...inlineGenres, genre])}>{genre}</button>)}
                  </div>
                  <div className="sh-inline-actions">
                    <button className="sh-btn sh-btn-primary" disabled={!online || pending}
                      onClick={() => void mutate(
                        () => saveFilm(householdId, { ...detailFilm, payload:{...detailFilm.payload, genres:inlineGenres}, archived:false }),
                        message => toast({ text:message, tone:'error' }),
                        () => setInlineGenres(null),
                      )}>Сохранить жанры</button>
                    <button className="sh-btn sh-btn-secondary" disabled={pending} onClick={() => setInlineGenres(null)}>Отмена</button>
                  </div>
                </div>}
              </dd></div>
              {detailFilm.payload.status === 'watched' && members.map(member => {
                const review = personalReviews(detailFilm.id).find(item => item.user_id === member.userId)
                return <div key={member.userId}><dt>{member.displayName}</dt>
                  <dd>{[review?.rating ? review.rating + '/10' : '', review?.note].filter(Boolean).join(' · ') || 'Пока без оценки и заметки'}</dd>
                </div>
              })}
              <div><dt>Статус</dt><dd>{detailFilm.archived_at ? 'В архиве'
                : detailFilm.payload.status === 'watched' ? 'Посмотрели' : 'Посмотреть'}</dd></div>
              <div><dt>Последняя правка</dt><dd>{members.find(member => member.userId === detailFilm.updated_by)?.displayName ?? authorOf(detailFilm)}</dd></div>
              {detailFilm.payload.rating !== undefined && (
                <div><dt>Оценка</dt><dd>{detailFilm.payload.rating} из 10</dd></div>
              )}
              {detailFilm.payload.review && (
                <div><dt>Заметка после просмотра</dt><dd>{detailFilm.payload.review}</dd></div>
              )}
              {detailUrl && (
                <div><dt>Смотреть</dt><dd>
                  <a className="sh-btn sh-btn-secondary" href={detailUrl} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight size={18} aria-hidden="true" /> Открыть ссылку
                  </a>
                </dd></div>
              )}
            </dl>
            </>}
          </Sheet>
        </div>,
        dialogRoot,
      )}
      {draft && createPortal(
        <div className="sh-film-dialog">
          <Sheet
            title={draft.mode === 'watched' ? 'Отметить просмотренным'
              : draft.mode === 'review' ? 'Изменить оценку и заметку'
                : draft.version ? 'Дополнить карточку' : 'Добавить фильм'}
            onClose={() => { if (!pending) setDraft(null) }}
            focusPanel
            headerAction={
              <button type="submit" form={formId} className="sh-btn sh-btn-primary sh-film-submit" disabled={!online || pending || !draft.title.trim()}>
                {pending ? 'Сохраняем…' : draft.version ? 'Сохранить' : 'Добавить'}
              </button>
            }
          >
            <form id={formId} autoComplete="off" className="sh-film-form" onSubmit={submit}>
              {draft.mode === 'details' ? (
                <>
                  <label className="sh-field">Название
                    <input className="sh-input" required placeholder="Дюна" maxLength={200} disabled={pending} value={draft.title}
                      onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
                  </label>
                  <fieldset className="sh-film-pills">
                    <legend>Тип</legend>
                    {([['film', 'Фильм'], ['series', 'Сериал']] as const).map(([value, label]) => (
                      <button key={value} type="button" className="sh-btn sh-btn-secondary" aria-pressed={draft.kind === value}
                        disabled={pending} onClick={() => setDraft({ ...draft, kind: value })}>{label}</button>
                    ))}
                  </fieldset>
                  <details className="sh-film-genres">
                    <summary>Жанры <span className={draft.genres.length ? '' : 'sh-film-example'}>
                      {draft.genres.join(', ') || 'фантастика, приключения'}</span></summary>
                    <div className="sh-film-pills">
                      {genreOptions.map(genre => (
                        <button key={genre} type="button" className="sh-btn sh-btn-secondary" aria-pressed={draft.genres.includes(genre)}
                          disabled={pending} onClick={() => setDraft({ ...draft, genres: draft.genres.includes(genre)
                            ? draft.genres.filter(value => value !== genre) : [...draft.genres, genre] })}>
                          {genre}
                        </button>
                      ))}
                    </div>
                    <label className="sh-field">Новый жанр
                      <input className="sh-input" maxLength={40} placeholder="нуар" value={newGenre} disabled={pending}
                        onChange={event => setNewGenre(event.target.value)} />
                    </label>
                    <button className="sh-btn sh-btn-secondary" type="button" disabled={pending || !online || !newGenre.trim()}
                      onClick={() => void mutate(async () => {
                        const name = newGenre.trim().replace(/\s+/g, ' ')
                        const genre = genreOptions.find(value => value.toLocaleLowerCase('ru') === name.toLocaleLowerCase('ru'))
                          ?? await addFilmGenre(householdId, name)
                        setDraft(current => current ? { ...current, genres: [...new Set([...current.genres, genre])] } : current)
                        setNewGenre('')
                      }, setFormError)}>Добавить жанр</button>
                  </details>
                  <label className="sh-field">Год
                    <input className="sh-input" type="number" min={1} max={9999} placeholder="2021" disabled={pending}
                      value={draft.year} onChange={event => setDraft({ ...draft, year: event.target.value })} />
                  </label>
                  <label className="sh-field">Описание
                    <textarea className="sh-input" rows={2} maxLength={2000} placeholder="история о пустынной планете Арракис"
                      disabled={pending} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} />
                  </label>
                  <RecommenderPicker householdId={householdId} known={knownRecommenders}
                    value={draft.recommendedBy} disabled={pending}
                    onChange={recommendedBy => setDraft({ ...draft, recommendedBy })} />
                  <label className="sh-field">Ссылка
                    <input className="sh-input" inputMode="url" maxLength={2048} disabled={pending} value={draft.url}
                      placeholder="Необязательно" onChange={(event) => setDraft({ ...draft, url: event.target.value })} />
                  </label>
                  <label className="sh-field">Почему хотим посмотреть
                    <textarea className="sh-input" rows={3} maxLength={2000} disabled={pending} value={draft.note}
                      onChange={(event) => setDraft({ ...draft, note: event.target.value })} />
                  </label>
                  <div className="sh-field">
                    <span>Постер или афиша</span>
                    <label className="sh-btn sh-btn-secondary sh-film-picker">
                      Выбрать изображение
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={pending}
                        onChange={event => {
                          const file = event.target.files?.[0]
                          if (!file) return
                          if (file.size > 5 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
                            setFormError('Выберите JPG, PNG, WebP или AVIF размером до 5 МБ.')
                            return
                          }
                          setFormError('')
                          setDraft({ ...draft, posterFile: file })
                        }} />
                    </label>
                    {(posterPreview || detailFilm?.posterUrl) &&
                      <img className="sh-film-poster" src={posterPreview || detailFilm?.posterUrl} alt="Предпросмотр постера" />}
                  </div>
                </>
              ) : <p className="sh-card-title">{draft.title}</p>}
              {draft.mode !== 'details' && (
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
        dialogRoot,
      )}
    </div>
  )
}

function highlightTitle(title: string, query: string) {
  const match = title.toLocaleLowerCase('ru').indexOf(query)
  if (!query || match < 0) return title
  return <>{title.slice(0, match)}<mark>{title.slice(match, match + query.length)}</mark>{title.slice(match + query.length)}</>
}
