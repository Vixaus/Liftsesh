// Next
import { NextRequest, NextResponse } from "next/server"
// Supabase
import { createClient } from "@/src/supabase/server"

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")
  const error = requestUrl.searchParams.get("error")


  // Handle OAuth error
  if (error) {
    return NextResponse.redirect(`${requestUrl.origin}/login?error=${error}`)
  }

  if (code) {
      const supabase = await createClient()
      const { error: sessionError } = await supabase.auth.exchangeCodeForSession(code)


   if (sessionError) {
      return NextResponse.redirect(`${requestUrl.origin}/auth/error?message=${sessionError.message}`)
   }

   return NextResponse.redirect(`${requestUrl.origin}/home`)
  }

  return NextResponse.redirect(`${requestUrl.origin}/login`)
}
