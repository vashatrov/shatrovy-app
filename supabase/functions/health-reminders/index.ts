import { createClient } from 'npm:@supabase/supabase-js@2.120.0'
import webpush from 'npm:web-push@3.6.7'
import { timingSafeEqual } from 'node:crypto'
import { Buffer } from 'node:buffer'
import { payload, validSubscription, type Category } from './messages.ts'

const key = (n:string) => Deno.env.get(n) ?? ''
const senderSecret = key('HEALTH_REMINDER_DISPATCH_SECRET')
const publicKey = key('HEALTH_REMINDER_VAPID_PUBLIC')
const privateKey = key('HEALTH_REMINDER_VAPID_PRIVATE')
const subject = key('HEALTH_REMINDER_VAPID_SUBJECT')
const url = key('SUPABASE_URL')
const role = key('SUPABASE_SERVICE_ROLE_KEY') || (JSON.parse(key('SUPABASE_SECRET_KEYS') || '{}').default ?? '')
const clientOrigin = 'https://shatrovphoto.ru'
const cors = { 'Access-Control-Allow-Origin':clientOrigin, 'Access-Control-Allow-Methods':'GET, OPTIONS',
  'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type', 'Cache-Control':'no-store' }

const match = (given:string) => {
  const x = Buffer.from(given), y = Buffer.from(senderSecret)
  return y.length >= 32 && x.length === y.length && timingSafeEqual(x,y)
}

Deno.serve(async(req)=>{
  if (req.method==='OPTIONS') return new Response(null,{status:204,headers:cors})
  if (req.method==='GET') return Response.json(publicKey ? {publicKey} : {error:'not_configured'},
    {status:publicKey ? 200 : 503,headers:cors})
  if (req.method!=='POST' || !match(req.headers.get('x-reminder-secret') ?? '')) return new Response(null,{status:403})
  if (!url || !role || !publicKey || !privateKey || !subject) return new Response(null,{status:503})
  const admin = createClient(url,role,{auth:{persistSession:false,autoRefreshToken:false}})
  const {data,error} = await admin.rpc('claim_private_health_pushes',{})
  if (error || !data) return new Response(null,{status:503})
  const work = new Map<string,{subscription:NonNullable<ReturnType<typeof validSubscription>>,categories:Category[]}>()
  for (const row of data) {
    const subscription = validSubscription(row.subscription)
    if (!subscription || !['sleep','weight','food'].includes(row.kind)) continue
    const target = work.get(row.owner_id) ?? {subscription,categories:[]}
    target.categories.push(row.kind as Category)
    work.set(row.owner_id,target)
  }
  let accepted=0, failed=0
  await Promise.allSettled([...work].map(async([owner,{subscription,categories}])=>{
    async function send(group:Category[]) {
      if (!group.length) return
      try {
        await webpush.sendNotification(subscription,JSON.stringify(payload(group)),{
          TTL:900, urgency:'normal', timeout:8000, vapidDetails:{subject,publicKey,privateKey}
        })
        accepted++
      } catch (e) {
        failed++
        const status = (e as {statusCode?:number})?.statusCode
        if (status===404 || status===410) await admin.from('private_health_reminder_settings')
          .update({subscription:null}).eq('owner_id',owner).eq('subscription->>endpoint',subscription.endpoint)
      }
    }
    await send(categories.filter(x=>x!=='food'))
    await send(categories.filter(x=>x==='food'))
  }))
  return Response.json({accepted,failed})
})
