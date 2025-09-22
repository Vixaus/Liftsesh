// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientRoutine from './ClientRoutine'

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
