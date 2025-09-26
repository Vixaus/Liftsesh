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

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const fetchCache = 'default-no-store'


export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { user }} = await supabase.auth.getUser()

   if(!user){
      redirect('/login')
    }

   const currentUserId = user.id
   const currentUserEmail = user.email
   
   return (
      <ClientRoutine user_id={currentUserId} email={currentUserEmail}/>
   )
}
