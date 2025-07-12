'use server'
// Supabase
import { createClient } from "@/supabase/server"
// Next
import { redirect } from 'next/navigation'

export const googleLogin = async () => {

   const getBaseUrl = () => {
      if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
         return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      }
      
      if (process.env.NEXT_PUBLIC_SITE_URL) {
         return process.env.NEXT_PUBLIC_SITE_URL
      }
      
      return 'http://localhost:3000'
   }

   const supabase = await createClient()

   const baseUrl = getBaseUrl()

   const { data, error } = await supabase.auth.signInWithOAuth({
   provider: 'google',
   options: {
      redirectTo: `${baseUrl}/auth/callback`,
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