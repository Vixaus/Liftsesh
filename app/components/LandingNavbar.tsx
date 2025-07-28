'use client'
// React
import { useState } from 'react';
// Next
import Image from 'next/image';
import Link from 'next/link';
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import { grey } from '@mui/material/colors';
import Button from '@mui/material/Button'
import { hoverScaleMui } from '../lib/hoverMui';

const hoverText = ' hover:text-white/80 active:text-white/50'

const Page = () => {

  const [menu, setMenu] = useState<boolean>(false)

  const handleMenu = (e: any) => {
    e.preventDefault()
    setMenu(!menu)
  }

  return (
    <>
    <Box className='md:flex hidden fixed z-50 select-none '>
      <Box className='bg-gray-900 w-screen h-[70px] flex text-white'>
        <Box className='w-full flex place-items-center gap-5 border-b-[1px] border-white/10'>
            <Link href='/' className='xl:ml-[100px] ml-[50px] text-2xl font-bold cursor-pointer hover:text-white/80'>
               <Image width={130} height={50} src="/images/logo.svg" alt="logo image" />
            </Link>
          <Box component='ul' className='xl:mr-[100px] mr-[50px] flex-1 flex flex-row-reverse gap-5 place-items-center'>
            <li>
              <Link href='/login'>
                  <Button 
                     variant="contained"
                     type="submit"
                     sx={{
                        fontSize: '12px',
                        width: '120px',
                        backgroundColor: 'white',
                        color: 'black',
                        borderRadius: '0.5rem',
                        py: '0.4rem',
                        ...hoverScaleMui(400, 500)
                     }}
                     >
                        Get Started
                  </Button>
              </Link>
            </li>
            <li>
              <Link href='' className='bg-transparent py-[6px] px-[15px] rounded-md hover:bg-white/5 active:bg-white/10 transition duration-100 ease-in-out text-white font-medium'>
                  Contact Us
              </Link>
            </li>
            <li>
              <Link href='/' className='bg-transparent py-[6px] px-[15px] rounded-md hover:bg-white/5 active:bg-white/10 transition duration-100 ease-in-out text-white font-medium'>
                  Home
              </Link>
            </li>
          </Box>

        </Box>
      </Box>
    </Box>
    <Box className='max-md:flex hidden select-none'>
      <Box className='relative bg-gray-900 w-screen h-[65px] flex text-white place-items-center border-b-[1px] border-white/10'>
         <Box className='ml-[20px] w-full flex place-items-center gap-5'>
            <Link href='' className='flex flex-1 text-xl font-bold'>
              <Image width={110} height={65} src="/images/logo.svg" alt="logo image" />
            </Link>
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
                  <Box component='ul' className='flex flex-col'>
                    <li className='p-3 border-t-[1px] border-b-[1px] border-white/20'>
                      <Link href='/' className={`${hoverText}`}>Home</Link>
                    </li>
                    <li className='p-3 border-b-[1px] border-white/20'>
                      <Link href='' className={`${hoverText}`}>Contact</Link>
                    </li>
                    <li className='p-3 border-b-[1px] border-white/20'>
                      <Link href='/login' className={`${hoverText}`}>Get Started</Link>
                    </li>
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