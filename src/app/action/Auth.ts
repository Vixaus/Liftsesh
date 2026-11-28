'use server'
// Supabase
import { createClient } from "@/src/supabase/server"
// Next
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
// utils
import { getBaseUrl } from '@/src/utils/getBaseUrl'

// Use the domain the user is actually on, so the PKCE cookie and callback match
const getOrigin = async () => (await headers()).get('origin') ?? getBaseUrl()

export const googleLogin = async () => {

   const baseUrl = await getOrigin()

   const supabase = await createClient()

   const { data, error } = await supabase.auth.signInWithOAuth({
   provider: 'google',
   options: {
      redirectTo: `${baseUrl}/auth/callback`,
   }
   })

   if(error) {
      console.error('Google OAuth Error:', error)
      return('Failed to login with google')
   }

   if (data.url) {
      redirect(data.url)
   }
}

export const signUp = async (email: string, password: string) => {

   const supabase = await createClient()

   const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${await getOrigin()}/auth/callback` },
   })

   if(error) {
      return('Failed to sign up')
   }

   // Supabase returns a fake user with no identities when the email is already registered
   if(data.user?.identities?.length === 0) {
      return('This email is already registered. Log in instead (or use Google if you signed up with it).')
   }

   // Email confirmation is on: no session until the user clicks the link
   if(!data.session) {
      return('Check your email to confirm your account.')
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
