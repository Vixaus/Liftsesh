// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/supabase/server'
// Component
import ClientLogin from './ClientLogin'

export default async function ProtectedRoute() {

  const supabase = await createClient()
  const { data: { session }} = await supabase.auth.getSession()
  
  if(session){
    redirect('/home')
  }

  return (
    <ClientLogin/>
  )
}