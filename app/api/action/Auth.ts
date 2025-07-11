'use server'

import { createClient } from "@/supabase/server"
import { redirect } from 'next/navigation'

export const googleLogin = async () => {

   const supabase = await createClient()

   const { data, error } = await supabase.auth.signInWithOAuth({
   provider: 'google',
   options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/login`,
   }
   })

   if(error) return('Failed to login with google')

   if (data.url) {
      redirect(data.url)
   }
}

export const signUp = async (email: string, password: string) => {

   const supabase = await createClient()

   const { error } = await supabase.auth.signUp({email, password})

   if(error) return('Failed to sign up')
   
}

export const signIn = async (email: string, password: string) => {

   const supabase = await createClient()

   const { error } = await supabase.auth.signInWithPassword({email, password})

   if(error) return('Failed to log in')
   
}