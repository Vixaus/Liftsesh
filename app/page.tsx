// React
import React from 'react'
// Mui
import { Box } from '@mui/material'
// Components
import LandingNavbar from './components/LandingNavbar'

const Page = () => {
  return (
    <>
        <Box className='w-screen h-screen bg-gray-900'>
            <LandingNavbar/>
        </Box>
    </>
  )
}

export default Page