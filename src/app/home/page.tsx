// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientHome from './ClientHome'
import { userData } from '../../lib/userData'

export const metadata: Metadata = {
   title: "Liftsesh - Home",
   description: "Summarize your workouts with our home page."
 };

export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { session }} = await supabase.auth.getSession()
  
   if(!session){
      redirect('/login')
   }

   const { data: { user }} = await supabase.auth.getUser()
   const userEmail = user?.email || ''
   const userId = user?.id || ''

   const userInfo = await userData({userId, userEmail})

   return (
      <ClientHome newUser={userInfo?.newUsername} image={userInfo?.imageUrl} user_id={userId} uEmail={userEmail}/>
   )
}