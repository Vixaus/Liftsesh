// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientStreak from './ClientStreak'

export const metadata: Metadata = {
   title: "Liftsesh - Streak",
   description: "Keep the momentum going with our workout streak tracker."
 };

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