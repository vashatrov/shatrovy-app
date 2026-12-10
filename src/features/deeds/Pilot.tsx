import { useEffect, useRef, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { href } from '../../lib/router'
import { NotFoundPage } from '../section/NotFoundPage'
import { FullLoading, FullError } from '../../components/Feedback'
import { asDocument, changes, mergeDocument, type Conflict, type DocumentState } from './merge'
import { pairedFrame, type Appearance } from '../../lib/appearance'
import rawTemplate from './deeds.html?raw'

const template = pairedFrame(rawTemplate)

type Row = { state: DocumentState; revision: number }
type Mode = 'deeds' | 'dashboard'
const getRow = async (id: string) => {
  const { data,error } = await supabase.from('private_deeds_pilots').select('state,revision').eq('owner_id',id).maybeSingle()
  if (error) throw error
  return data ? { state: asDocument(data.state), revision: data.revision as number } : null
}
const labels: Record<string,string> = { notes:'Заметка',due:'Срок',title:'Название',status:'Статус',steps:'Шаги',completed:'Дата завершения',planned:'План на день',views:'Виды',fields:'Поля',goals:'Цели',template:'Шаблон',tabOrder:'Порядок вкладок' }
const statuses = ['Бэклог','Взять в работу','В процессе','Сделано','Отменено']
function pretty(k: string, value: unknown): string {
  if (k==='status'&&typeof value==='number') return statuses[value]||'—'
  if (typeof value==='string') return value||'Пусто'
  if (typeof value==='boolean') return value?'Да':'Нет'
  return value == null?'Пусто':JSON.stringify(value,null,2)
}
type EmbeddedDashboard = { mount: (html: string, init: object, port: MessagePort) => void; height: (height: number) => void; overlay: (open: boolean) => void; access: (status: 'enabled' | 'off' | 'error') => void }
export function Pilot({userId,appearance,mode,embedded,targetTask}: {userId:string;appearance:Appearance;mode:Mode;embedded?:EmbeddedDashboard;targetTask?:number}) {
  const [row,setRow] = useState<Row|null|undefined>()
  const [attempt,setAttempt] = useState(0)
  const [overlay,setOverlay] = useState(false)
  const [height,setHeight] = useState(630)
  const [error,setError] = useState(false)
  const [resolving,setResolving] = useState(false)
  const [retry,setRetry] = useState<(()=>void)|null>(null)
  const [dialog,setDialog] = useState<{conflicts:Conflict[]; resolve:(choice:Set<number>)=>void}|null>(null)
  const dialogRef=useRef<HTMLDialogElement>(null)
  const frame=useRef<HTMLIFrameElement>(null)
  const port=useRef<MessagePort>(null)
  const pending=useRef<Promise<void>>(Promise.resolve())
  const revision=useRef(-1)
  const active=useRef(false)
  const appearanceRef=useRef(appearance)
  appearanceRef.current=appearance

  const tell=(text:string)=>port.current?.postMessage({type:'deeds:message',text})
  const receive=(doc:Row)=> {
    if(!active.current||doc.revision<=revision.current)return
    revision.current=doc.revision
    port.current?.postMessage({type:'deeds:state',state:doc.state})
  }
  useEffect(()=>{
    active.current=true
    let disposed=false
    const refresh=async(first=false)=>{
      try {
        const data=await getRow(userId)
        if(disposed)return
        if(first){setError(false);setRow(data)}
        if(data)receive(data)
        else if(!first){port.current?.close();port.current=null;setRow(null)}
      }catch{if(first&&!disposed)setError(true)}
    }
    void refresh(true)
    const timer=window.setInterval(()=>{if(document.visibilityState==='visible')void refresh()},10000)
    const focus=()=>void refresh()
    window.addEventListener('focus',focus)
    return ()=>{disposed=true;active.current=false;clearInterval(timer);window.removeEventListener('focus',focus);port.current?.close();port.current=null}
  },[userId,attempt])
  useEffect(()=>{
    if(embedded){
      embedded.overlay(overlay)
      return ()=>embedded.overlay(false)
    }
    const main=frame.current?.closest('.sh-main')
    if(!main||!overlay)return
    main.setAttribute('data-frame-overlay','true')
    return ()=>main.removeAttribute('data-frame-overlay')
  },[overlay,embedded])
  useEffect(()=>{port.current?.postMessage({type:'deeds:theme',appearance})},[appearance])
  useEffect(()=>{if(dialog&&!dialogRef.current?.open)dialogRef.current?.showModal()},[dialog])

  useEffect(()=>{
    let tick=0
    const fit=()=>{
      cancelAnimationFrame(tick)
      tick=requestAnimationFrame(()=>{
        const el=frame.current
        if(!el||!port.current)return
        const rect=el.getBoundingClientRect()
        const main=el.closest('.sh-main')?.getBoundingClientRect()
        const vv=window.visualViewport
        const top=Math.max(rect.top,main?.top??0,vv?.offsetTop??0)
        const bottom=Math.min(rect.bottom,main?.bottom??window.innerHeight,(vv?.offsetTop??0)+(vv?.height??window.innerHeight))
        port.current.postMessage({type:'deeds:viewport',top:Math.max(0,top-rect.top),height:Math.max(0,bottom-top)})
      })
    }
    fit()
    window.addEventListener('scroll',fit,true)
    window.addEventListener('resize',fit)
    window.visualViewport?.addEventListener('resize',fit)
    window.visualViewport?.addEventListener('scroll',fit)
    return ()=>{cancelAnimationFrame(tick);window.removeEventListener('scroll',fit,true);window.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('scroll',fit)}
  },[row,height])

  const save=async(base:DocumentState,next:DocumentState)=>{
    let patch=changes(base,next)
    for(let i=0;i<9&&active.current;i++){
      const latest=await getRow(userId)
      if(!latest){setRow(null);return}
      if(!patch.length){receive(latest);return}
      const {state,conflicts}=mergeDocument(latest.state,patch)
      if(conflicts.length){
        // No part of a conflicted operation is committed before the user chooses.
        setResolving(false)
        const mine=await new Promise<Set<number>>(resolve=>setDialog({conflicts,resolve}))
        if(!active.current)return
        const droppedStepBundles=new Set(conflicts.filter((c,n)=>!mine.has(n)&&c.task!==undefined&&['steps','status','completed'].includes(c.key)).map(c=>c.task))
        patch=patch.flatMap(p=>{
          if(p.task!==undefined&&droppedStepBundles.has(p.task)&&['steps','status','completed'].includes(p.key))return []
          const ix=conflicts.findIndex(c=>c.task===p.task&&c.key===p.key)
          return ix<0?[p]:mine.has(ix)?[{...p,before:conflicts[ix].current}]:[]
        })
        continue
      }
      const {data,error:saveError}=await supabase.rpc('save_private_deeds_pilot',{p_expected:latest.revision,p_state:state})
      if(saveError)throw saveError
      if(typeof data==='number'){receive({revision:data,state});return}
    }
    if(active.current)throw Error('Повторите сохранение')
  }
  const enqueue=(base:DocumentState,next:DocumentState)=>{
    const work=async()=>{if(!active.current)return;try{await save(base,next);setRetry(null)}catch{if(active.current){tell('Не удалось сохранить. Правки пока только в этой вкладке.');setRetry(()=>()=>enqueue(base,next))}}finally{if(active.current){setDialog(null);setResolving(false)}}}
    pending.current=pending.current.then(work,work)
  }
  const initialize=()=>{
    const target=frame.current?.contentWindow
    if((!target&&!embedded)||!row)return
    port.current?.close()
    const channel=new MessageChannel()
    port.current=channel.port1
    channel.port1.onmessage=({data})=>{
      if(!data||typeof data!=='object')return
      if(data.type==='deeds:height'&&Number.isFinite(data.height)){
        const measured=Math.max(280,Math.min(65000,data.height+8))
        if(embedded)embedded.height(measured);else setHeight(measured)
      }
      if(data.type==='deeds:overlay')setOverlay(data.open===true)
      if(data.type==='deeds:save')enqueue(asDocument(data.base),asDocument(data.next))
      if(data.type==='deeds:open-kanban'&&mode==='dashboard'&&Number.isSafeInteger(data.id)&&data.id>0){
        const id=data.id
        // Let any queued edits finish before unmounting this task frame.
        void pending.current.then(()=>{if(active.current)window.location.hash=href('/s/deeds/card_'+id)})
      }
      if(data.type==='deeds:locate'&&mode==='deeds'&&targetTask&&Number.isFinite(data.offset)&&data.offset>=0&&Number.isFinite(data.height)){
        requestAnimationFrame(()=>{
          const el=frame.current,main=el?.closest('.sh-main')
          if(el&&main){
            main.scrollTop+=el.getBoundingClientRect().top+data.offset-main.getBoundingClientRect().top
              -Math.max(14,(main.clientHeight-data.height)/2)
          }
        })
      }
    }
    setOverlay(false)
    const init={type:'shatrovy:deeds:init',state:row.state,mode,appearance:appearanceRef.current,targetTask}
    if(embedded)embedded.mount(template,init,channel.port2)
    else target?.postMessage(init,'*',[channel.port2])
  }

  useEffect(()=>{
    if(!embedded)return
    if(error){embedded.access('error');return}
    if(row===undefined)return
    embedded.access(row?'enabled':'off')
    if(row)initialize()
  },[row,error,embedded])

  if(error)return mode==='deeds'?<FullError message="Не удалось загрузить приватный пилот." onRetry={()=>{setError(false);setRow(undefined);setAttempt(v=>v+1)}}/>:null
  if(row===undefined)return mode==='deeds'?<FullLoading layout="board" />:null
  if(row===null)return mode==='deeds'?<NotFoundPage/>:null
  return <section className={embedded?undefined:"sh-dashboard-page"} aria-label="Приватный пилот задач">
    {!embedded&&(mode==='deeds'
      ? <header className="sh-dashboard-header sh-deeds-header"><a className="sh-dashboard-back" href={href('/')}>← Разделы</a><a href={href('/s/dashboard')}>Мой дашборд →</a></header>
      : <header className="sh-dashboard-header"><p className="sh-muted">Приватный пилот · тестовые задачи</p><a href={href('/s/deeds')}>Открыть доску →</a></header>)}
    {retry&&<p role="alert">Изменения ещё не сохранены. <button type="button" onClick={retry}>Повторить сохранение</button></p>}
    {!embedded&&<iframe ref={frame} className="sh-dashboard-frame" width="100%" height={height} sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" srcDoc={template} title={mode==='deeds'?'Дела':'Сделать сегодня · пилот'} onLoad={initialize}/>}
    {dialog&&<dialog ref={dialogRef} onCancel={e=>{e.preventDefault();if(!resolving){setResolving(true);dialog.resolve(new Set())}}} style={{maxWidth:'min(94vw,560px)',maxHeight:'85dvh',overflow:'auto'}}>
      <form onSubmit={e=>{e.preventDefault();if(resolving)return;const d=new FormData(e.currentTarget);setResolving(true);dialog.resolve(new Set(dialog.conflicts.flatMap((_,i)=>d.get('keep_'+i)==='mine'?[i]:[])))}}>
        <h2>Есть две версии</h2><p>Пока карточка была открыта, эти поля изменились. Выбери, что сохранить.</p>
        {dialog.conflicts.map((c,i)=><fieldset key={i}><legend>{labels[c.key]||c.key}</legend>
          <label><input defaultChecked name={'keep_'+i} value="live" type="radio"/> Сохранённая версия</label><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{pretty(c.key,c.current)}</pre>
          <label><input name={'keep_'+i} value="mine" type="radio"/> Моя правка</label><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{pretty(c.key,c.after)}</pre>
        </fieldset>)}
        <button type="submit" disabled={resolving}>{resolving?'Сохраняю…':'Сохранить выбор'}</button>
      </form>
    </dialog>}
  </section>
}
