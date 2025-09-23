// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientSetting from './ClientSetting'
import { userData } from '../../lib/userData'

export const metadata: Metadata = {
   title: "Liftsesh - Setting",
   description: "Customize your experience with our setting page."
 };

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
    <ClientSetting uId={userId} uEmail={userEmail} joinD={userInfo?.joinDate} newUser={userInfo?.newUsername} oldUser={userInfo?.oldUsername}
                    image={userInfo?.imageUrl}
    />
  )
}