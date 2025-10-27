'use client'
// React
import React, { Suspense } from 'react'
// Next
import { useSearchParams } from 'next/navigation'
// Mui
import { Box, Button, CircularProgress } from '@mui/material'
// Components
import LandingNavbar from '../../../components/Navbar/LandingNavbar'

function ErrorContent() {
  const searchParams = useSearchParams()
  const error = searchParams.get('message')

  return (
   <Box className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-blue-900/20 flex items-center justify-center'>
     <Box className='md:p-10 max-w-md mx-auto p-8 md:bg-gray-800 md:rounded-2xl md:shadow-modern'>
       <h4 className='md:text-[2rem] text-white font-bold mb-4 text-2xl'>
         Authentication Error
       </h4>
       <p className='md:text-xl text-xl text-white/70 mb-6'>
         {error || 'An error occurred during authentication'} <br/>
         <span>Please try again.</span>
       </p>
       <Button 
         href='/login'
         variant='contained'
         className='w-full'
         sx={{
           background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
           fontSize: { xs: '16px', md: '18px' },
           color: 'white',
           borderRadius: '8px',
           fontWeight: '600',
           textTransform: 'none',
           marginTop: '30px',
           padding: '12px',
           '&:hover': {
             background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
           }
         }}
       >
         Back to Login
       </Button>
     </Box>
   </Box>
 )
}

function LoadingFallback() {
 return (
   <Box className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-blue-900/20 flex items-center justify-center'>
     <CircularProgress sx={{ color: '#3b82f6' }} />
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