// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/supabase/server'
// Component
import ClientHome from './ClientHome'
import { userData } from '../lib/userData'

export default async function ProtectedRoute() {

  const supabase = await createClient()
  const { data: { session }} = await supabase.auth.getSession()
  
  if(!session){
    redirect('/login')
  }

  const userId = session.user?.id || ''
  const userEmail = session.user?.email || ''

  const userInfo = await userData({userId, userEmail})

  return (
    <ClientHome  newUser={userInfo?.newUsername} image={userInfo?.imageUrl}
    />
  )
}