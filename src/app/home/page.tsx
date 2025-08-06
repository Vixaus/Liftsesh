// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientHome from './ClientHome'
import { userData } from '../../lib/userData'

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

   const { error, data } = await supabase
      .from("routine")
      .select(`
         id,
         routine_name,
            exercise (
            routine_id,
            exercise_log (
               created_at
            )
            )
         `)
      .order("id", {ascending: true})
   
   if(error){
      console.log(error)
      return
   }

   return (
      <ClientHome newUser={userInfo?.newUsername} image={userInfo?.imageUrl} fetchedData={data} uEmail={userEmail}
      />
   )
}