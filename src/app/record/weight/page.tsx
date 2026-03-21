// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientWeight from './ClientWeight'

export const metadata: Metadata = {
   title: "Liftsesh - Weight",
   description: "Start tracking your weight with our weight page."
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

   return (
      <ClientWeight user_id={user?.id} email={user?.email}/>
   )
}