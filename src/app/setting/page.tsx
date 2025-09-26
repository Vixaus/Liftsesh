// React
import React from 'react'
// Next.js
import { redirect } from 'next/navigation'
import { Metadata } from 'next'
// Supabase
import { createClient } from '@/src/supabase/server'
// Component
import ClientSetting from './ClientSetting'

export const metadata: Metadata = {
   title: "Liftsesh - Setting",
   description: "Customize your experience with our setting page."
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
   const createdAt = user.created_at

  return (
      <ClientSetting currentUserId={currentUserId} currentUserEmail={currentUserEmail} createdAt={createdAt}/>
  )
}