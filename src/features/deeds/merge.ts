export type DocumentState = Record<string, unknown>
type Patch = { task?: number; key: string; before: unknown; after: unknown }
export type Conflict = Patch & { current: unknown }
const equal = (a: unknown, b: unknown): boolean => {
  if (Object.is(a, b)) return true
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => equal(v, b[i]))
  const x = a as DocumentState, y = b as DocumentState
  return Object.keys(x).length === Object.keys(y).length && Object.keys(x).every(k => Object.prototype.hasOwnProperty.call(y, k) && equal(x[k], y[k]))
}
export const asDocument = (v: unknown): DocumentState => v && typeof v === 'object' && !Array.isArray(v) ? v as DocumentState : {}
type Task = DocumentState & { id: number }
const taskList = (d: DocumentState) => Array.isArray(d.tasks) ? d.tasks.filter((v): v is Task => Number.isSafeInteger(asDocument(v).id)) : []
const own = (o: DocumentState, k: string) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined
export function changes(base: DocumentState, next: DocumentState): Patch[] {
  const ops: Patch[] = []
  for (const key of ['views','fields','goals','template','tabOrder','navOptions','goalStepsClosed','dashVisible','dashCompact','dashTodayMode','dashStepsClosed','dashFinishedOpen','kanbanHistory']) {
    if (!equal(base[key], next[key])) ops.push({ key, before: base[key], after: next[key] })
  }
  const prev = new Map(taskList(base).map(t => [t.id, t]))
  for (const t of taskList(next)) {
    const prior = prev.get(t.id)
    if (!prior) { ops.push({ task: t.id, key: 'new task', before: undefined, after: t }); continue }
    for (const key of new Set([...Object.keys(prior), ...Object.keys(t)])) {
      if (key === 'id' || key === 'today' || !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(key) || key === 'constructor' || key === 'prototype') continue
      const before = own(prior, key), after = own(t, key)
      if (!equal(before, after)) ops.push({ task: t.id, key, before, after })
    }
  }
  return ops
}
export function mergeDocument(latest: DocumentState, ops: Patch[]): { state: DocumentState; conflicts: Conflict[] } {
  const taskMap = new Map(taskList(latest).map(t => [t.id, { ...t }]))
  const state = { ...latest }
  const conflicts: Conflict[] = []
  for (const p of ops) {
    const task = p.task === undefined ? undefined : taskMap.get(p.task)
    const target = p.task === undefined ? state : task
    const current = p.key === 'new task' ? task : target && own(target, p.key)
    if (equal(current, p.after)) continue
    if (!equal(current, p.before) || (!target && p.key !== 'new task')) { conflicts.push({ ...p, current }); continue }
    if (p.key === 'new task' && p.task !== undefined) taskMap.set(p.task, p.after as Task)
    else if (target) { if (p.after === undefined) delete target[p.key]; else target[p.key] = p.after }
  }
  // Step changes and their derived completion/status belong to the same write.
  // Never publish the partial merge when any touched field conflicts.
  state.tasks = [...taskMap.values()]
  return { state, conflicts }
}
