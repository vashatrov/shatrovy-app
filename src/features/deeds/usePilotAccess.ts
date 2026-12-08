import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export function usePilotAccess(userId: string): boolean {
  const [owner,setOwner] = useState('')
  useEffect(() => {
    let active = true
    void supabase.from('private_deeds_pilots').select('owner_id').eq('owner_id',userId).maybeSingle()
      .then(({data})=>{ if(active)setOwner(data?.owner_id||'') })
    return ()=>{active=false}
  },[userId])
  return owner===userId
}
