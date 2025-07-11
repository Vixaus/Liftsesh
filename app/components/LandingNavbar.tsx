'use client'
// React
import { useState } from 'react';
// Next
import Image from 'next/image';
import { useRouter } from 'next/navigation';
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import { grey } from '@mui/material/colors';

const hoverText = ' hover:text-white/80 active:text-white/50'

const Page = () => {

  const router = useRouter()
  const [menu, setMenu] = useState<boolean>(false)

  const handleMenu = (e: any) => {
    e.preventDefault()
    setMenu(!menu)
  }

  const handleHome = (e: any) => {
    e.preventDefault()
    router.push('/')
  }

  const handleGetStart = (e: any) => {
    e.preventDefault()
    router.push('/login')
  }

  return (
    <>
    <Box className='md:flex hidden'>
      <Box className='bg-gray-900 w-screen h-[70px] flex text-white place-items-center'>
        <Box className='w-full ml-[50px] flex place-items-center gap-5'>
            <Box className='flex-1'>
              <button onClick={(e) => {handleHome(e)}} className='text-2xl font-bold cursor-pointer hover:text-white/80'>
                <Image width={175} height={70} src="/images/logo.png" alt="logo image" />
              </button>
            </Box>

          <Box className='flex-1 flex flex-row-reverse gap-10 mr-[50px]'>
            <button onClick={(e) => {handleGetStart(e)}} className={`bg-sky-400 py-[6px] px-[15px] rounded-md hover:bg-sky-400/80 active:bg-sky-400/70 transition duration-100 ease-in-out`}>
              <h1 className='text-black font-bold'>Get Started</h1>
            </button>
            <button className={`text-lg font-semibold cursor-pointer ${hoverText}`}> Contact </button>
            <button className={`text-lg font-semibold cursor-pointer  ${hoverText}`}> Pricing </button>
            <button onClick={(e) => {handleHome(e)}} className={`text-lg font-semibold cursor-pointer ${hoverText}`}> Home </button>
          </Box>
        </Box>
      </Box>
    </Box>
    <Box className='max-md:flex hidden'>
      <Box className='relative bg-gray-900 w-screen h-[65px] flex text-white place-items-center'>
          <Box className='ml-[20px] w-full flex place-items-center gap-5'>
            <button onClick={(e) => {handleHome(e)}} className='flex flex-1 text-xl font-bold'>
              <Image width={150} height={65} src="/images/logo.png" alt="logo image" />
            </button>
            <button onClick={(e) => handleMenu(e)} className='flex flex-1 flex-row-reverse w-full mr-[30px]'>
              <MenuIcon sx={{
                  fontSize: 28,
                  '&:hover, .group:hover &, &:focus, .group:focus': {
                     color: grey[300],
                  },
                  '&:active, .group:active &, &:focus': {
                     color: grey[500]
                  },
               }}/>
            </button>
          </Box>
            <AnimatePresence>
              {menu && (
                <motion.div 
                  className='absolute w-screen top-[65px] bg-gray-900'
                  layout
                  key='navbar'
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Box className='flex flex-col'>
                    <Box  onClick={(e) => {handleHome(e)}} className='p-3 border-t-[1px] border-b-[1px] border-white/20'>
                      <h1 className={`${hoverText}`}>Home</h1>
                    </Box>
                    <Box className='p-3 border-b-[1px] border-white/20'>
                      <h1 className={`${hoverText}`}>Contact</h1>
                    </Box>
                    <Box  onClick={(e) => {handleGetStart(e)}} className='p-3 border-b-[1px] border-white/20'>
                      <h1 className={`${hoverText}`}>Get Started</h1>
                    </Box>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
        </Box>
    </Box>
    </>
  )
}

export default Page