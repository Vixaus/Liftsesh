// React
import React from 'react'
// Next.js
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientLogin from './ClientLogin'

export const metadata: Metadata = {
   title: "Liftsesh - Login",
   description: "Begin your fitness journey. Login to your account."
 };

export default async function ProtectedRoute() {

   const supabase = await createClient()
   const { data: { session }} = await supabase.auth.getSession()

  return (
    <ClientLogin session={session}/>
  )
}