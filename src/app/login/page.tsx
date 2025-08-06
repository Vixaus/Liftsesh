// React
import React from 'react'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientLogin from './ClientLogin'

export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { session }} = await supabase.auth.getSession()

  return (
    <ClientLogin session={session}/>
  )
}