// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientHome from './ClientHome'

export const metadata: Metadata = {
   title: "Liftsesh - Home",
   description: "Summarize your workouts with our home page."
 };

export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { user }} = await supabase.auth.getUser()

   if(!user){
      redirect('/login')
    }

   const currentUserId = user.id
   const currentUserEmail = user.email

   return (
      <ClientHome currentUserId={currentUserId} currentUserEmail={currentUserEmail}/>
   )
}