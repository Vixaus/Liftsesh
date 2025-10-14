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

      const { data: { user }} = await supabase.auth.getUser()
      const { data } = await supabase.from('user_setting').select('unit_measure').eq('user_id', user?.id).single()

      console.log(data)

      if(data?.unit_measure){
         return NextResponse.redirect(`${requestUrl.origin}/overview`)
      }
      else{
         return NextResponse.redirect(`${requestUrl.origin}/welcome`)
      }

  }

  return NextResponse.redirect(`${requestUrl.origin}`)
}
