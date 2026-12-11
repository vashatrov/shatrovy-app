import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowLeftRight, Box, CalendarDays, ChevronRight, MapPin, Plus, Search, Settings, Trash2, UserRound } from 'lucide-react'
import type { Family } from '../../app/useFamily'
import { EmptyState } from '../../components/Feedback'
import { InlineField, type InlineOption } from '../../components/InlineField'
import { RoundedChoice } from '../../components/RoundedChoice'
import { SwipeArchive } from '../../components/SwipeArchive'
import { Sheet } from '../../components/Sheet'
import { Tabs } from '../../components/Tabs'
import { useToast } from '../../components/Toast'
import { href } from '../../lib/router'
import { useLiveReload, useOnline } from '../../lib/realtime'
import { deleteStorage, loadStorage, saveStorage, type CatalogTable, type Item, type Place } from './api'

const tabs = [
  { key: 'items', label: 'Вещи', path: '/s/storage' },
  { key: 'places', label: 'Места', path: '/s/storage/places' },
]
const views = [
  { key: 'date', label: 'Дата', icon: CalendarDays },
  { key: 'place', label: 'Место', icon: MapPin },
  { key: 'owner', label: 'Чья вещь', icon: UserRound },
  { key: 'moves', label: 'Переносы', icon: ArrowLeftRight },
] as const
const tables = ['storage_items', 'storage_places', 'storage_place_types', 'storage_rooms']
type Choice = { kind: 'item' | 'place'; id: string }
type Editor = 'item' | 'place' | CatalogTable
const normalize = (value: string) => value.trim().toLocaleLowerCase('ru')
const collate = (a: string, b: string) => a.localeCompare(b, 'ru')

function Definition({ label, children }: { label: string; children: ReactNode }) {
  return <div><dt>{label}</dt><dd>{children}</dd></div>
}

export function StoragePage({ family, sub }: { family: Family; sub?: string }) {
  const tab = sub ?? 'items'
  const { householdId, me, members } = family
  const [data, setData] = useState<Awaited<ReturnType<typeof loadStorage>>>()
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const [view, setView] = useState<(typeof views)[number]['key']>('date')
  const [chosen, setChosen] = useState<Choice | null>(null)
  const [editor, setEditor] = useState<Editor | null>(null)
  const [catalogMode, setCatalogMode] = useState('')
  const [placeDraft, setPlaceDraft] = useState<{ name:string; type_id:string; room_id:string; size:string; note:string }>()
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const request = useRef(0)
  const previous = useRef({ path:'/s/storage', query:'' })
  const online = useOnline()
  const toast = useToast()
  const pending = busy || !online
  const reload = useCallback(async () => {
    const current = ++request.current
    try {
      const next = await loadStorage(householdId)
      if (current === request.current) { setData(next); setError(false) }
    } catch {
      if (current === request.current) setError(true)
    }
  }, [householdId])
  useEffect(() => { void reload(); return () => { request.current += 1 } }, [reload])
  useLiveReload(tables, householdId, () => { void reload() })

  async function run(work: () => Promise<unknown>, message?: string) {
    if (!online || lock.current) return false
    lock.current = true
    setBusy(true)
    try {
      await work()
      await reload()
      if (message) toast({ text:message })
      return true
    } catch (reason) {
      const text = reason instanceof Error ? reason.message :
        typeof reason === 'object' && reason && 'message' in reason ? String(reason.message) : 'Не удалось сохранить изменение'
      toast({ text, tone:'error' })
      await reload()
      return false
    } finally { lock.current = false; setBusy(false) }
  }

  const items = data?.items ?? []
  const places = data?.places ?? []
  const activePlaces = places.filter(place => !place.archived_at).sort((a,b) => collate(a.name,b.name))
  const placeName = (id: string | null) => {
    const place = places.find(value => value.id === id)
    return place ? place.name + (place.archived_at ? ' (в архиве)' : '') : ''
  }
  const ownerName = (id: string | null) => id ? (id === me.userId
    ? (me.displayName.toLocaleLowerCase('ru').startsWith('ал') ? 'Алёнина' : 'Вовина')
    : (me.displayName.toLocaleLowerCase('ru').startsWith('ал') ? 'Вовина' : 'Алёнина')) : 'Общая'
  const ownerOptions = [{ value:'', label:'Общая' }, ...members.map(member => ({ value:member.userId, label:ownerName(member.userId) }))]
  const placeOptions = (current?: string | null, excluded?: string | null, empty = 'Не указано'): InlineOption[] =>
    [{ value:'', label:empty }, ...places.filter(place => place.id !== excluded && (!place.archived_at || place.id === current))
      .sort((a,b) => collate(a.name,b.name)).map(place => ({ value:place.id, label:placeName(place.id) }))]
  const catalogOptions = (entries: { id:string; name:string }[] = []) => entries.map(entry => ({ value:entry.id, label:entry.name }))
  const typeOptions = catalogOptions(data?.types)
  const roomOptions = [{ value:'', label:'Не указано' }, ...catalogOptions(data?.rooms)]
  const lookup = (options: InlineOption[], key: string | null) => options.find(option => option.value === key)?.label ?? ''
  const matchingItems = items.filter(item => Boolean(item.archived_at) === (tab === 'archive')
    && (tab !== 'items' || view !== 'moves' || !!item.destination_place_id)
    && [item.title,item.contents,placeName(item.current_place_id),placeName(item.destination_place_id)].some(value => normalize(value).includes(normalize(query))))
  const matchingPlaces = (tab === 'archive' ? places.filter(place => place.archived_at) : activePlaces)
    .filter(place => [place.name, lookup(typeOptions,place.type_id), lookup(roomOptions,place.room_id)].some(value => normalize(value).includes(normalize(query))))
  const activeView = tab === 'archive' ? 'place' : view
  matchingItems.sort((a,b) => {
    if (activeView === 'date') return b.placed_on.localeCompare(a.placed_on) || collate(a.title,b.title)
    const group = (item: Item) => activeView === 'owner' ? ownerName(item.owner_user_id)
      : placeName(activeView === 'moves' ? item.destination_place_id : item.current_place_id) || 'яяя'
    return collate(group(a),group(b)) || collate(a.title,b.title)
  })
  const groups = new Map<string, Item[]>()
  for (const item of matchingItems) {
    const caption = activeView === 'owner' ? ownerName(item.owner_user_id)
      : activeView === 'moves' ? 'Куда: ' + placeName(item.destination_place_id)
      : activeView === 'place' ? placeName(item.current_place_id) || 'Место не указано'
      : 'Отнесено ' + new Date(item.placed_on + 'T12:00:00').toLocaleDateString('ru', { day:'numeric', month:'long', year:'numeric' })
    const group = groups.get(caption) ?? []
    group.push(item)
    groups.set(caption, group)
  }

  const selection = chosen?.kind === 'item' ? items.find(item => item.id === chosen.id) : places.find(place => place.id === chosen?.id)
  const selectedItem = selection && 'title' in selection ? selection : undefined
  const selectedPlace = selection && 'name' in selection ? selection : undefined
  const selectionTable = chosen?.kind === 'item' ? 'storage_items' : 'storage_places'
  const countAt = (id: string) => items.filter(item => !item.archived_at && item.current_place_id === id)
  const patchItem = (item: Item, patch: Record<string, unknown>, message?: string) =>
    run(() => saveStorage(householdId, 'storage_items', patch, item.id, item.version), message)
  const patchPlace = (place: Place, key: string, value: string | null) =>
    run(() => saveStorage(householdId, 'storage_places', { [key]:value }, place.id, place.version))
  async function archiveItem(item: Item) {
    const nextVersion = item.version + 1
    const saved = await run(async () => {
      await saveStorage(householdId, 'storage_items', { archived_at:new Date().toISOString() }, item.id, item.version)
    })
    if (saved) {
      setChosen(null)
      toast({ text:'Вещь в архиве', actionLabel:'Отменить', onAction:() => {
        void run(() => saveStorage(householdId,'storage_items',{ archived_at:null },item.id,nextVersion),'Вещь восстановлена')
      } })
    }
  }

  function open(choice: Choice) { setConfirm(false); setChosen(choice) }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = Object.fromEntries([...new FormData(event.currentTarget)].map(([key,value]) => [key, String(value).trim()]))
    if (editor === 'item' && values.title && await run(() => saveStorage(householdId,'storage_items',{
      ...values, owner_user_id:values.owner_user_id || null, current_place_id:values.current_place_id || null,
      destination_place_id:values.destination_place_id && values.destination_place_id !== values.current_place_id ? values.destination_place_id : null,
      quantity:values.quantity ? Number(values.quantity) : null,
    }), 'Вещь добавлена')) setEditor(null)
    if (editor === 'place' && values.name && values.type_id && await run(() => saveStorage(householdId,'storage_places',{
      ...values, room_id:values.room_id || null,
    }), 'Место добавлено')) { setEditor(null); setPlaceDraft(undefined) }
    if ((editor === 'storage_place_types' || editor === 'storage_rooms') && values.name) {
      const catalog = editor
      let id = ''
      if (await run(async () => { id = await saveStorage(householdId,catalog,{name:values.name}, catalogMode || undefined) }, 'Справочник обновлён')) {
        if (placeDraft && !catalogMode) setPlaceDraft({ ...placeDraft, [catalog === 'storage_rooms' ? 'room_id' : 'type_id']:id })
        setEditor(placeDraft ? 'place' : null)
      }
    }
  }

  function manage(table: CatalogTable, event?: HTMLButtonElement) {
    if (event?.form) {
      const values = Object.fromEntries(new FormData(event.form)) as NonNullable<typeof placeDraft>
      setPlaceDraft(values)
    }
    setCatalogMode('')
    setEditor(table)
  }

  function selectField(name: string, label: string, options: InlineOption[], value = '') {
    return <RoundedChoice key={name + value} label={label} name={name} options={options} initial={value} />
  }

  async function archive(restore = false) {
    if (!selection) return
    if (selectedItem && !restore) { await archiveItem(selectedItem); return }
    const saved = await run(() => saveStorage(householdId, selectionTable, { archived_at:restore ? null : new Date().toISOString() }, selection.id, selection.version), restore ? 'Восстановлено из архива' : 'Отправлено в архив')
    if (saved) setChosen(null)
  }

  return <div className="sh-page sh-storage">
    <a className="sh-back" href={href(tab === 'archive' ? previous.current.path : '/sections')}
      onClick={() => { if (tab === 'archive') setQuery(previous.current.query) }}><ArrowLeft size={18} aria-hidden="true" />{tab === 'archive' ? 'Назад' : 'Разделы'}</a>
    <header className="sh-page-header"><h1 className="sh-page-title">{tab === 'archive' ? 'Архив' : 'Хранение'}</h1></header>
    {tab !== 'archive' && <Tabs label="Хранение" items={tabs} current={tab} />}
    <div className="sh-film-toolbar">
      <label className="sh-film-search"><Search size={19} aria-hidden="true" />
        <input className="sh-input" type="search" aria-label="Поиск" placeholder={tab === 'archive' ? 'Поиск в архиве' : tab === 'places' ? 'Поиск по местам' : 'Поиск по вещам'} value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      {tab !== 'archive' && <button className="sh-btn sh-btn-primary sh-film-add" aria-label={tab === 'places' ? 'Добавить место' : 'Добавить вещь'} disabled={pending || !data} onClick={() => { setPlaceDraft(undefined); setEditor(tab === 'places' ? 'place' : 'item') }}><Plus size={23} aria-hidden="true" /></button>}
    </div>
    {tab === 'items' && <><p className="sh-muted">Вид</p><div className="sh-tabs sh-storage-views" role="group" aria-label="Вид">
      {views.map(({ key,label,icon:Icon }) => <button type="button" className="sh-tabs-item" key={key} aria-pressed={view === key} onClick={() => setView(key)}><Icon size={16} aria-hidden="true" />{label}</button>)}
    </div></>}
    {!online && <p className="sh-offline" role="status">Нет сети. Изменения можно сохранить после подключения.</p>}
    {error && <div className="sh-card sh-state"><p>Не удалось загрузить «Хранение».</p><button className="sh-btn sh-btn-secondary" onClick={() => void reload()}>Повторить</button></div>}
    {!data && !error && <div className="sh-spinner sh-spinner-inline" role="status" aria-label="Загрузка" />}
    {data && (tab === 'places' ? !matchingPlaces.length : !matchingItems.length && (tab !== 'archive' || !matchingPlaces.length)) &&
      <EmptyState title={query ? 'Ничего не найдено' : tab === 'archive' ? 'Архив пуст' : view === 'moves' && tab === 'items' ? 'Нет запланированных переносов' : 'Здесь пока пусто'} text="" />}
    <div className="sh-storage-layout">
    {tab !== 'items' && matchingPlaces.length > 0 && <section className="sh-storage-group">
      {tab === 'archive' && <h2 className="sh-card-title">Места</h2>}
      <div className="sh-card">{matchingPlaces.map(place => <button type="button" className="sh-storage-row" key={place.id} onClick={() => open({kind:'place',id:place.id})}>
        <span><strong>{place.name}</strong><small>{[lookup(typeOptions,place.type_id),lookup(roomOptions,place.room_id)].filter(Boolean).join(' · ')}</small></span>
        <span className="sh-storage-count"><Box size={16} aria-hidden="true" /><span aria-label={'Вещей: ' + countAt(place.id).length}>{countAt(place.id).length}</span><ChevronRight size={16} aria-hidden="true" /></span>
      </button>)}</div>
    </section>}
    {tab !== 'places' && [...groups].map(([label,group]) => <section key={label} className="sh-storage-group"><h2 className="sh-card-title">{label}</h2><div className="sh-card">
      {group.map(item => <SwipeArchive key={item.id} disabled={Boolean(item.archived_at) || pending} onArchive={() => void archiveItem(item)}><button type="button" className="sh-storage-row" onClick={() => open({kind:'item',id:item.id})}>
        <span><strong>{item.title}</strong>
          {activeView !== 'place' && item.current_place_id && <small><MapPin size={15} aria-hidden="true" />{placeName(item.current_place_id)}</small>}
          {item.contents && <small><Box size={15} aria-hidden="true" />{item.contents}</small>}
          {activeView !== 'moves' && item.destination_place_id && <small>Надо перенести → {placeName(item.destination_place_id)}</small>}
        </span><ChevronRight size={16} aria-hidden="true" />
      </button></SwipeArchive>)}
    </div></section>)}
    </div>
    {tab !== 'archive' && <a className="sh-btn sh-btn-secondary sh-film-archive-link" href={href('/s/storage/archive')}
      onClick={() => { previous.current = { path:tab === 'places' ? '/s/storage/places' : '/s/storage', query }; setQuery('') }}>
      <Trash2 size={17} aria-hidden="true" /> Архив <span className="sh-badge">{items.filter(item => item.archived_at).length + places.filter(place => place.archived_at).length}</span>
    </a>}
    {selection && !editor && <Sheet title={confirm ? 'Удалить навсегда?' : selectedItem?.title ?? selectedPlace?.name ?? ''} onClose={() => setChosen(null)} focusPanel>
      {confirm ? <>
        <p>Запись будет удалена из архива.</p>
        {selectedPlace && <p>Вещей в этом месте: {items.filter(item => item.current_place_id === selectedPlace.id).length}. Переносов сюда: {items.filter(item => item.destination_place_id === selectedPlace.id).length}. Вещи сохранятся, связи с местом будут очищены.</p>}
        <div className="sh-inline-actions"><button className="sh-btn sh-btn-secondary" onClick={() => setConfirm(false)}>Отмена</button>
          <button className="sh-btn sh-btn-primary" disabled={pending} onClick={() => { void run(() => deleteStorage(householdId,selectionTable,selection.id,selection.version),'Удалено навсегда').then(saved => { if (saved) setChosen(null) }) }}>Удалить навсегда</button></div>
      </> : <>
        {selectedItem && <dl className="sh-film-details">
          {([
            ['title','Название',selectedItem.title,undefined],
            ['owner_user_id','Чья вещь',selectedItem.owner_user_id ?? '',ownerOptions],
            ['current_place_id','Место хранения',selectedItem.current_place_id ?? '',placeOptions(selectedItem.current_place_id)],
            ['destination_place_id','Куда перенести',selectedItem.destination_place_id ?? '',placeOptions(selectedItem.destination_place_id, selectedItem.current_place_id, 'Перенос не запланирован')],
            ['contents','Содержимое',selectedItem.contents,undefined],
            ['quantity','Количество',String(selectedItem.quantity ?? ''),undefined],
            ['note','Примечание',selectedItem.note,undefined],
          ] as const).map(([field,label,value,options]) => <Definition key={field} label={label}>
            {selectedItem.archived_at ? (options ? lookup(options,value) : value) || 'Не указано' :
              <InlineField label={label} value={value} options={options} pending={pending} required={field === 'title'} number={field === 'quantity'} multiline={field === 'contents' || field === 'note'}
                maxLength={field === 'title' ? 120 : 2000} onSave={next => patchItem(selectedItem,{[field]:field === 'quantity' ? (next ? Number(next) : null) : options ? next || null : next})} />}
          </Definition>)}
          <Definition label="Дата размещения">{new Date(selectedItem.placed_on + 'T12:00:00').toLocaleDateString('ru')}</Definition>
          <Definition label="Последняя правка">{members.find(member => member.userId === selectedItem.updated_by)?.displayName ?? 'Участник семьи'}</Definition>
        </dl>}
        {selectedPlace && <><dl className="sh-film-details">{([
          ['name','Название',selectedPlace.name,undefined],
          ['type_id','Тип',selectedPlace.type_id,typeOptions],
          ['room_id','Где находится',selectedPlace.room_id ?? '',roomOptions],
          ['size','Размеры',selectedPlace.size,undefined],
          ['note','Примечание',selectedPlace.note,undefined],
        ] as const).map(([field,label,value,options]) => <Definition key={field} label={label}>{selectedPlace.archived_at ? (options ? lookup(options,value) : value) || 'Не указано'
          : <InlineField label={label} value={value} options={options} pending={pending} required={field === 'name'} multiline={field === 'note'} maxLength={field === 'note' ? 2000 : 120}
            onSave={next => patchPlace(selectedPlace,field,field === 'room_id' ? next || null : next)} />}</Definition>)}</dl>
          <h3>Вещи в этом месте</h3>
          {countAt(selectedPlace.id).length === 0 && <p>Здесь пока нет вещей.</p>}
          {countAt(selectedPlace.id).map(item => <button type="button" className="sh-storage-row" key={item.id} onClick={() => open({kind:'item',id:item.id})}>{item.title}<ChevronRight size={16} aria-hidden="true" /></button>)}
          {!selectedPlace.archived_at && <div className="sh-inline-actions">
            <button type="button" className="sh-btn sh-btn-secondary" onClick={() => manage('storage_place_types')}><Settings size={16} aria-hidden="true" />Типы</button>
            <button type="button" className="sh-btn sh-btn-secondary" onClick={() => manage('storage_rooms')}><Settings size={16} aria-hidden="true" />Помещения</button>
          </div>}
        </>}
        <div className="sh-inline-actions">
          {selectedItem?.destination_place_id && !selectedItem.archived_at && <button className="sh-btn sh-btn-primary" disabled={pending || !activePlaces.some(place => place.id === selectedItem.destination_place_id)}
            onClick={() => void patchItem(selectedItem,{ current_place_id:selectedItem.destination_place_id,destination_place_id:null },'Перенос отмечен')}>Отметить перенос</button>}
          <button className="sh-btn sh-btn-secondary" disabled={pending} onClick={() => void archive(Boolean(selection.archived_at))}>{selection.archived_at ? 'Вернуть из архива' : 'В архив'}</button>
          {selection.archived_at && <button className="sh-btn sh-btn-secondary" disabled={pending} onClick={() => setConfirm(true)}>Удалить навсегда</button>}
        </div>
      </>}
    </Sheet>}
    {editor && <Sheet title={editor === 'item' ? 'Добавить вещь' : editor === 'place' ? 'Добавить место' : editor === 'storage_rooms' ? 'Помещения' : 'Типы мест'}
      onClose={() => { if (!busy) { setEditor(placeDraft && editor !== 'place' ? 'place' : null); if (editor === 'place') setPlaceDraft(undefined) } }} focusPanel
      headerAction={<button form="storage-form" className="sh-btn sh-btn-primary" disabled={pending}>Сохранить</button>}>
      <form className="sh-form" id="storage-form" key={editor} onSubmit={submit}>
        {editor === 'item' ? <>
          <label className="sh-label">Название<input className="sh-input" name="title" required maxLength={120} /></label>
          {selectField('owner_user_id','Чья вещь',ownerOptions)}
          {selectField('current_place_id','Место хранения',placeOptions())}
          {selectField('destination_place_id','Куда перенести',placeOptions(null,null,'Перенос не запланирован'))}
          <label className="sh-label">Содержимое<textarea className="sh-input" name="contents" maxLength={2000} /></label>
          <label className="sh-label">Количество<input className="sh-input" type="number" min={1} name="quantity" /></label>
          <label className="sh-label">Примечание<textarea className="sh-input" name="note" maxLength={2000} /></label>
        </> : editor === 'place' ? <>
          <label className="sh-label">Название<input className="sh-input" name="name" required maxLength={120} defaultValue={placeDraft?.name} /></label>
          <div className="sh-storage-picker">{selectField('type_id','Тип',typeOptions,placeDraft?.type_id || typeOptions[0]?.value)}
            <button type="button" className="sh-btn sh-btn-secondary" aria-label="Управление типами" onClick={event => manage('storage_place_types',event.currentTarget)}><Settings size={18} aria-hidden="true" /></button></div>
          <div className="sh-storage-picker">{selectField('room_id','Где находится',roomOptions,placeDraft?.room_id)}
            <button type="button" className="sh-btn sh-btn-secondary" aria-label="Управление помещениями" onClick={event => manage('storage_rooms',event.currentTarget)}><Settings size={18} aria-hidden="true" /></button></div>
          <label className="sh-label">Размеры<input className="sh-input" name="size" maxLength={120} defaultValue={placeDraft?.size} /></label>
          <label className="sh-label">Примечание<textarea className="sh-input" name="note" maxLength={2000} defaultValue={placeDraft?.note} /></label>
        </> : <>
          <label className="sh-label">Запись<select className="sh-input" value={catalogMode} onChange={event => setCatalogMode(event.target.value)}>
            <option value="">＋ Создать</option>{(editor === 'storage_rooms' ? roomOptions.slice(1) : typeOptions).map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select></label>
          <label className="sh-label">Название<input key={catalogMode} className="sh-input" name="name" required maxLength={120} defaultValue={lookup(editor === 'storage_rooms' ? roomOptions : typeOptions,catalogMode)} /></label>
        </>}
      </form>
    </Sheet>}
  </div>
}
