// Next
import { NextRequest, NextResponse } from "next/server"
// Supabase
import { createClient } from "@/supabase/server"

export async function GET(request: NextRequest) {

   const requestUrl = new URL(request.url)
   const code = request.nextUrl.searchParams.get('code')

   try{
      if (code) {
         const supabase = await createClient()
         const { error } = await supabase.auth.exchangeCodeForSession(code)

         if(error) { 
            return NextResponse.redirect(`${requestUrl}/auth/error?message=${error.message}`) 
         }

         return NextResponse.redirect(`${requestUrl.origin}/home`)

      }
   }
   catch (error) {
      return NextResponse.redirect(`${requestUrl}/auth/callback/error?message=callback-failed`)
   }

}
