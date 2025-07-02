// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/supabase/server'
// Component
import ClientRank from './ClientRank'

export default async function ProtectedRoute() {

  const supabase = await createClient()
  const { data: { session }} = await supabase.auth.getSession()
  
  if(!session){
    redirect('/login')
  }

  return (
    <ClientRank/>
  )
}