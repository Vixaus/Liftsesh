import { NextRequest, NextResponse } from 'next/server'

// If Supabase falls back to the Site URL (redirect URL not allow-listed),
// the auth code lands on / or /login. Forward it to the callback that exchanges it.
export function middleware(request: NextRequest) {
   const code = request.nextUrl.searchParams.get('code')
   if (!code) return NextResponse.next()

   const url = request.nextUrl.clone()
   url.pathname = '/auth/callback'
   return NextResponse.redirect(url)
}

export const config = {
   matcher: ['/', '/login'],
}
