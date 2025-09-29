'use server'
// Supabase
import { createClient } from "@/src/supabase/server"
// Next
import { redirect } from 'next/navigation'
// utils
import { getBaseUrl } from '@/src/utils/getBaseUrl'

export const googleLogin = async () => {

    const baseUrl = getBaseUrl()
    console.log('Google OAuth - Base URL:', baseUrl)
    console.log('Google OAuth - Redirect URL:', `${baseUrl}/auth/callback`)

   const supabase = await createClient()

   const { data, error } = await supabase.auth.signInWithOAuth({
   provider: 'google',
   options: {
      redirectTo: `${baseUrl}/auth/callback`,
   }
   })

   console.log('Google OAuth - Response:', { data: !!data, error: error?.message })

   if(error) {
      console.error('Google OAuth Error:', error)
      return('Failed to login with google')
   }

   if (data.url) {
      console.log('Google OAuth - Redirecting to:', data.url)
      redirect(data.url)
   }
}

export const signUp = async (email: string, password: string) => {

   const supabase = await createClient()

   const { error } = await supabase.auth.signUp({email, password})

   if(error) {
      return('Failed to sign up')
   }
}

export const signIn = async (email: string, password: string) => {

   const supabase = await createClient()

   const { error } = await supabase.auth.signInWithPassword({email, password})

   if(error) {
      return('Failed to log in')
   }
}

export const resetPassword = async (email: string) => {

   const baseUrl = getBaseUrl()

   const supabase = await createClient()

   const { error } = await supabase.auth.resetPasswordForEmail(email, {redirectTo: 
      `${baseUrl}/auth/password-reset`
   })

   if(error) {
      return(error)
   }
}
