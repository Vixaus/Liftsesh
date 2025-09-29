// Next
import { NextRequest, NextResponse } from "next/server"
// Supabase
import { createClient } from "@/src/supabase/server"

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")
  const error = requestUrl.searchParams.get("error")

  console.log('OAuth callback received:', { 
    code: !!code, 
    error, 
    url: request.url,
    searchParams: Object.fromEntries(requestUrl.searchParams)
  })

  // Handle OAuth error
  if (error) {
    console.log('OAuth error:', error)
    return NextResponse.redirect(`${requestUrl.origin}/login?error=${error}`)
  }

  if (code) {
    const supabase = await createClient()
    const { error: sessionError } = await supabase.auth.exchangeCodeForSession(code)

    console.log('Session exchange result:', { error: sessionError?.message })

   if (sessionError) {
      console.log('Redirecting to error page')
      return NextResponse.redirect(`${requestUrl.origin}/auth/error?message=${sessionError.message}`)
   }

   console.log('Redirecting to home page')
   return NextResponse.redirect(`${requestUrl.origin}/home`)
  }

  console.log('No code found, redirecting to login')
  return NextResponse.redirect(`${requestUrl.origin}/login`)
}
