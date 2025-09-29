'use client'
// React
import React, { Suspense } from 'react'
// Next
import { useSearchParams } from 'next/navigation'
// Mui
import { Box, Typography, Button, CircularProgress } from '@mui/material'
// Components
import LandingNavbar from '../../../components/LandingNavbar'

function ErrorContent() {
  const searchParams = useSearchParams()
  const error = searchParams.get('message')

  return (
    <Box className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-blue-900/20 flex items-center justify-center'>
      <Box className='max-w-md mx-auto p-8 bg-gray-800 rounded-2xl shadow-modern'>
        <Typography variant='h4' className='text-white font-bold mb-4'>
          Authentication Error
        </Typography>
        <Typography variant='body1' className='text-white/70 mb-6'>
          {error || 'An error occurred during authentication'}
        </Typography>
        <Button 
          href='/login'
          variant='contained'
          className='w-full'
          sx={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
            color: 'white',
            borderRadius: '12px',
            fontWeight: '600',
            textTransform: 'none',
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
