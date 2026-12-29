import { useEffect, useRef } from 'react'
import { ChartNoAxesColumn, Film, HeartPulse, House, Package, Palette, ShoppingBasket, SquareKanban, Sun, Target, UserRound, X, type LucideIcon } from 'lucide-react'
import type { PersonalAccess } from '../lib/access'
import { href, type Route } from '../lib/router'

type Item = { path: string; label: string; icon: LucideIcon; active: boolean }
export type MenuGroup = { title: string; items: Item[] }

/** Меню LU: личное, общее, настройки. Одно и то же на телефоне и в боковой панели компьютера. */
export function menuGroups(route: Route, access: PersonalAccess): MenuGroup[] {
  const key = route.name === 'section' ? route.key : ''
  const sub = route.name === 'section' ? route.sub : undefined
  const section = (name: string, label: string, icon: LucideIcon) => ({ path: '/s/' + name, label, icon, active: key === name })
  const personal: Item[] = [
    ...(access.journal ? [{ path: '/', label: 'Мой день', icon: Sun, active: route.name === 'home' || (key === 'dashboard' && sub !== 'stats') }] : []),
    ...(access.deeds ? [
      { ...section('deeds', 'Дела', SquareKanban), active: key === 'deeds' && sub !== 'goals' },
      { path: '/s/deeds/goals', label: 'Цели', icon: Target, active: key === 'deeds' && sub === 'goals' },
    ] : []),
    ...(access.journal ? [
      { path: '/s/dashboard/stats', label: 'Статистика', icon: ChartNoAxesColumn, active: key === 'dashboard' && sub === 'stats' },
      section('health', 'Журнал здоровья', HeartPulse),
    ] : []),
  ]
  const family = access.journal
    ? { path: '/sections', label: 'Семья', icon: House, active: route.name === 'family' }
    : { path: '/', label: 'Главная', icon: House, active: route.name === 'home' || route.name === 'family' }
  return [
    ...(personal.length ? [{ title: 'Личное', items: personal }] : []),
    { title: 'Общее', items: [family, section('products', 'Продукты', ShoppingBasket), section('films', 'Фильмы', Film), section('storage', 'Хранение', Package)] },
    { title: 'Настройки', items: [
      { path: '/profile', label: 'Профиль', icon: UserRound, active: route.name === 'profile' },
      { path: '/appearance', label: 'Оформление', icon: Palette, active: route.name === 'appearance' },
    ] },
  ]
}

export function MenuLinks({ groups, onPick }: { groups: MenuGroup[]; onPick?: () => void }) {
  return <>{groups.map(group => (
    <div className="sh-menu-group" key={group.title}>
      <h2 className="sh-block-label">{group.title}</h2>
      {group.items.map(item => (
        <a key={item.path} className="sh-menu-link" href={href(item.path)} aria-current={item.active ? 'page' : undefined} onClick={onPick}>
          <item.icon aria-hidden="true" size={22} strokeWidth={1.9} /> <span>{item.label}</span>
        </a>
      ))}
    </div>
  ))}</>
}

const OPEN = 'shatrovy:menu'
export const openMenu = () => window.dispatchEvent(new Event(OPEN))
export const initial = (name: string) => name.trim().charAt(0).toUpperCase()

/** Аватар в шапке телефона: открывает меню. На компьютере меню всегда слева. */
export function MenuButton({ name }: { name: string }) {
  return <button type="button" className="sh-avatar sh-menu-open" aria-label="Меню" aria-haspopup="dialog" onClick={openMenu}>{initial(name)}</button>
}

export function PhoneMenu({ name, groups, route }: { name: string; groups: MenuGroup[]; route: Route }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const open = () => { if (!dialog.current?.open) dialog.current?.showModal() }
    window.addEventListener(OPEN, open)
    return () => window.removeEventListener(OPEN, open)
  }, [])
  useEffect(() => { dialog.current?.close() }, [route])
  const close = () => dialog.current?.close()
  return (
    <dialog ref={dialog} className="sh-menu" aria-label="Меню">
      <div className="sh-menu-head">
        <span className="sh-avatar" aria-hidden="true">{initial(name)}</span>
        <strong>{name}</strong>
        <button type="button" className="sh-icon-btn" aria-label="Закрыть меню" onClick={close}><X size={22} aria-hidden="true" /></button>
      </div>
      <nav aria-label="Меню"><MenuLinks groups={groups} onPick={close} /></nav>
    </dialog>
  )
}
