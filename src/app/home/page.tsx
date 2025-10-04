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

   const { data: profile } = await supabase
      .from('user_profile')
      .select('*')
      .eq('user_id', user.id)
      .single();
  
    let src: string

    if(profile?.image_url){
      src = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/the-system-storage/profile/${user.id}?v=${profile.image_version}`
    }
    else{
      src = 'https://static.vecteezy.com/system/resources/thumbnails/035/857/753/small_2x/people-face-avatar-icon-cartoon-character-png.png'
    }

   return (
      <ClientHome imageUrl={src} currentUserId={user.id} currentUserEmail={user.email}/>
   )
}