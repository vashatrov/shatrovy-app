import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, ChevronRight, Film as FilmIcon } from 'lucide-react'
import type { Family } from '../../app/useFamily'
import { href } from '../../lib/router'
import { useLiveReload } from '../../lib/realtime'
import { loadFilms, todayInMoscow, type Film } from '../films/api'
import { formatQty } from '../products/model'
import { useProductActions } from '../products/useActions'
import { useProducts } from '../products/useProducts'

const SHOWN = 5

export function FamilyCards({ family }: { family: Family }) {
  return <><ShoppingCard householdId={family.householdId} /><FilmCard family={family} /></>
}

function ShoppingCard({ householdId }: { householdId: string }) {
  const data = useProducts(householdId)
  const actions = useProductActions(householdId, data)
  const rest = data.active.length - SHOWN
  return (
    <section className="sh-card sh-home-card" aria-labelledby="sh-home-shopping">
      <div className="sh-home-card-head">
        <h2 id="sh-home-shopping" className="sh-card-title">Купить {data.active.length > 0 && <span className="sh-muted">{data.active.length}</span>}</h2>
        <a className="sh-home-more" href={href('/s/products')}>Весь список <ChevronRight size={16} aria-hidden="true" /></a>
      </div>
      {data.status === 'loading' && <div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка покупок" />}
      {data.status === 'error' && <p className="sh-home-note">Не удалось загрузить покупки. <button type="button" className="sh-link" onClick={() => void data.reload()}>Повторить</button></p>}
      {data.status === 'ready' && data.active.length === 0 && <p className="sh-home-note sh-muted">Всё куплено.</p>}
      {data.active.length > 0 && <ul role="list">
        {data.active.slice(0, SHOWN).map((item) => {
          const pending = actions.pending.has(item.id)
          return <li key={item.id}>
            <button type="button" className="sh-home-buy" disabled={pending} onClick={() => void actions.purchase(item)}
              aria-label={`Отметить ${item.name_snapshot} купленным`}>
              <span className="sh-check-ring">{pending && <Check size={18} aria-hidden="true" />}</span>
              <span className="sh-home-buy-name">{item.name_snapshot}</span>
              <span className="sh-muted sh-small">{formatQty(item.quantity, item.unit)}</span>
            </button>
          </li>
        })}
      </ul>}
      {rest > 0 && <a className="sh-home-more" href={href('/s/products')}>Ещё {rest}</a>}
      {actions.dupDialog}
    </section>
  )
}

function FilmCard({ family }: { family: Family }) {
  const [state, setState] = useState<{ film?: Film; label: string; title: string } | 'error'>()
  const request = useRef(0)
  const { householdId, me } = family
  const partner = family.members.find((member) => member.userId !== me.userId)

  const reload = useCallback(async () => {
    const mine = ++request.current
    try {
      const { films, choices } = await loadFilms(householdId, todayInMoscow())
      if (mine !== request.current) return
      const list = films.filter((film) => !film.archived_at && film.payload.status === 'watchlist')
      const chosen = (film: Film, userId?: string) => choices.some((c) => c.entry_id === film.id && c.user_id === userId)
      const both = list.find((film) => chosen(film, me.userId) && chosen(film, partner?.userId))
      const theirs = list.find((film) => chosen(film, partner?.userId))
      const own = list.find((film) => chosen(film, me.userId))
      const film = both ?? theirs ?? own
      setState(film
        ? { film, title: film.title, label: both ? 'Оба хотите посмотреть сегодня' : theirs ? `На сегодня предлагает ${partner?.displayName}` : 'Твой выбор на сегодня' }
        : { title: 'Что посмотреть сегодня?', label: list.length ? `В списке: ${list.length}` : 'Список пока пуст' })
    } catch {
      if (mine === request.current) setState((old) => old && old !== 'error' ? old : 'error')
    }
  }, [householdId, me.userId, partner?.userId, partner?.displayName])

  useEffect(() => { void reload() }, [reload])
  useLiveReload(['entries', 'film_choices'], householdId, () => { void reload() })

  const film = state && state !== 'error' ? state.film : undefined
  const meta = film && [film.payload.year, film.payload.genres?.slice(0, 2).join(', ')].filter(Boolean).join(' · ')
  return (
    <a className="sh-card sh-home-film" href={href('/s/films')}>
      <span className="sh-home-poster">{film?.posterUrl ? <img src={film.posterUrl} alt="" /> : <FilmIcon size={24} aria-hidden="true" />}</span>
      <span className="sh-home-film-text">
        <span className="sh-muted sh-small">{state === 'error' ? 'Не удалось загрузить список' : state?.label ?? 'Загружаю…'}</span>
        <strong className="sh-card-title">{state && state !== 'error' ? state.title : 'Фильмы'}</strong>
        {meta && <span className="sh-muted sh-small">{meta}</span>}
      </span>
      <ChevronRight size={20} aria-hidden="true" />
    </a>
  )
}
