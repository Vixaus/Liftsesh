// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientStreak from './ClientStreak'

export default async function ProtectedRoute() {

  const supabase = await createClient()
  const { data: { session }} = await supabase.auth.getSession()
  
  if(!session){
    redirect('/login')
  }

  return (
    <ClientStreak/>
  )
}