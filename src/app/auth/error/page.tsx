'use client'
// React
import React, { Suspense } from 'react'
// Next
import { useSearchParams } from 'next/navigation'
// Mui
import Link from 'next/link'
import { Box, CircularProgress } from '@mui/material'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
// Components
import LandingNavbar from '../../../components/Navbar/LandingNavbar'

function ErrorContent() {
  const searchParams = useSearchParams()
  const error = searchParams.get('message')

  return (
   <main className='min-h-dvh flex items-center justify-center px-4 pt-20 pb-10'>
     <Box className='w-full max-w-[420px] ls-card p-7 md:p-8 shadow-modern'>
       <Box className='size-11 rounded-full grid place-items-center bg-ls-danger/10 text-ls-danger mb-5'>
         <ErrorOutlineIcon />
       </Box>
       <h1 className='text-2xl font-semibold tracking-tight text-ls-ink'>
         Authentication Error
       </h1>
       <p className='mt-2 text-[15px] leading-relaxed text-ls-muted'>
         {error || 'An error occurred during authentication'}. Please try again.
       </p>
       <Link href='/login' className='ls-btn-primary w-full mt-7'>
         Back to Login
       </Link>
     </Box>
   </main>
 )
}

function LoadingFallback() {
 return (
   <Box className='min-h-dvh flex items-center justify-center'>
     <CircularProgress />
   </Box>
 )
}
export default function AuthErrorPage() {
 return (
   <>
     <LandingNavbar />
     <Suspense fallback={<LoadingFallback />}>
       <ErrorContent />
     </Suspense>
   </>
 )
}