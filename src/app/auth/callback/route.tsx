// Next
import { NextRequest, NextResponse } from "next/server"
// Supabase
import { createClient } from "@/src/supabase/server"

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

   if (error) {
      return NextResponse.redirect(`${requestUrl.origin}/auth/error?message=${error.message}`)
   }

   return NextResponse.redirect(`${requestUrl.origin}/home`)
  }

  return NextResponse.redirect(`${requestUrl.origin}/login`)
}
