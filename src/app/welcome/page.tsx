// React
import React from 'react'
// Next.js
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientWelcome from './ClientWelcome'

export const metadata: Metadata = {
   title: "Liftsesh - Login",
   description: "Begin your fitness journey. Login to your account."
 };

export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { user }} = await supabase.auth.getUser()
   const { data } = await supabase.from('user_setting').select('unit_measure').eq('user_id', user?.id).single()

   if(!user){
      redirect('/login')
   }

   if(data?.unit_measure){
      redirect('/overview')
   }

  return (
    <ClientWelcome user_id={user?.id} email={user?.email}/>
  )
}