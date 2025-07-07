// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/supabase/server'
// Component
import RoutineClient from './RoutineClient'

export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { session }} = await supabase.auth.getSession()
      
   if(!session){
      redirect('/login')
   }

   const { data: { user }} = await supabase.auth.getUser()
   const userEmail = user?.email || ''
   const userId = user?.id || ''


   const { error, data } = await supabase
         .from('routine')
         .select('*')
         .order("id", {ascending: true})

   if(error){
      console.log(error)
      return
   }

   return (
      <RoutineClient FetchedList={data} user_id={userId} email={userEmail}/>
   )
}
