// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientRoutine from './ClientRoutine'

export const metadata: Metadata = {
   title: "Liftsesh - Routine",
   description: "Start tracking your routine with our routine page."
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

   return (
      <ClientRoutine user_id={userId} email={userEmail}/>
   )
}
