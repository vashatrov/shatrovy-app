export type Category = 'food'|'sleep'|'weight'

export function validSubscription(value: unknown) {
  if (!value || typeof value!=='object') return null
  const x = value as {endpoint?:unknown;keys?:{p256dh?:unknown;auth?:unknown}}
  if (typeof x.endpoint!=='string' || x.endpoint.length>2200 ||
      typeof x.keys?.p256dh!=='string' || !/^[A-Za-z0-9_-]{87}$/.test(x.keys.p256dh) ||
      typeof x.keys?.auth!=='string' || !/^[A-Za-z0-9_-]{22}$/.test(x.keys.auth)) return null
  try {
    const url = new URL(x.endpoint)
    if (url.protocol!=='https:' || !/^(?:[a-z0-9-]+[.])*push[.]apple[.]com$/.test(url.hostname)
      || url.username || url.password || url.port || url.hash) return null
    return {endpoint:url.href,keys:{p256dh:x.keys.p256dh,auth:x.keys.auth}}
  } catch { return null }
}

export function payload(categories:Category[]) {
  const sleep=categories.includes('sleep'), weight=categories.includes('weight')
  const [body,path,tag] = categories.includes('food')
    ? ['Прошло 4 часа с последнего приёма пищи. Проголодался?', 'food','health-food']
    : sleep && weight ? ['Запиши сон и вес за сегодня.', '', 'health-check-in']
    : sleep ? ['Запиши сон за сегодня.', 'sleep','health-sleep']
    : ['Запиши вес за сегодня.', 'weight','health-weight']
  return {web_push:8030,notification:{title:'Shatrovs',body,lang:'ru',
    navigate:'https://shatrovphoto.ru/shatrovy#/s/health'+(path?'/'+path:''),tag}}
}
