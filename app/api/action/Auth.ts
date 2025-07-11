'use server'

import { createClient } from "@/supabase/server"
import { redirect } from 'next/navigation'

export const googleLogin = async () => {

   const getBaseUrl = () => {
      if (process.env.VERCEL_URL) {
         console.log('vercel')
         return `https://${process.env.VERCEL_URL}`
      }
      
      if (process.env.NEXT_PUBLIC_SITE_URL) {
         console.log('local')
         return process.env.NEXT_PUBLIC_SITE_URL
      }
      
      return 'http://localhost:3000'
   }

   const supabase = await createClient()

   const baseUrl = getBaseUrl()

   const { data, error } = await supabase.auth.signInWithOAuth({
   provider: 'google',
   options: {
      redirectTo: `${baseUrl}/login`,
   }
   })

   if(error) return('Failed to login with google')

   if (data.url) {
      console.log('Redirecting to:', data.url)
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