'use client'
// React
import React, { useState } from 'react'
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
import { hoverMui } from '../../lib/hoverMui';

interface check{
   isScrolling?: boolean
   home?: boolean
}

const Page = ( { isScrolling, home }: check) => {

  const [menu, setMenu] = useState<boolean>(false)

  const handleMenu = (e: any) => {
    e.preventDefault()
    setMenu(!menu)
  }

  return (
    <>
      <Box component='nav' className={`lg:block hidden fixed top-0 left-0 right-0 z-50 p-5 transition-all duration-300 ${isScrolling? '2xl:px-96 lg:px-40' : '2xl:px-32 lg:px-10'} select-none`} >
         <Box className={`h-16 flex text-white rounded-xl backdrop-blur-sm  ${isScrolling? 'bg-slate-900/80 border-white/10 border-2' : 'bg-transparent'}`}>
         <Box className={`w-full flex place-items-center`}>
               <Link href='/' className='ml-[50px] text-2xl font-bold cursor-pointer hover:text-white/80 w-[120px] my-auto'>
                  <Image width={120} height={100} src="/images/logo.svg" alt="logo image" style={{ width: 'auto', height: 'auto' }} />
               </Link>
               {home && (
                  <Box component='ul' className='mr-[50px] flex-1 flex flex-row-reverse gap-5 place-items-center'>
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
                                    ...hoverMui(grey[400], grey[500])
                                 }}
                                 >
                                    Get Started
                              </Button>
                        </Link>
                        </li>
                     <li>
                        <Link href='#HowItWorks' className='bg-transparent py-[6px] px-[15px] rounded-lg hover:bg-white/5 active:bg-white/10 transition duration-100 ease-in-out text-white font-medium'>
                           How It Works
                        </Link>
                     </li>
                     <li>
                        <a href='#features' className='bg-transparent py-[6px] px-[15px] rounded-lg hover:bg-white/5 active:bg-white/10 transition duration-100 ease-in-out text-white font-medium'>
                              Features
                        </a>
                     </li>
                     <li>
                        <a href='#about' className='bg-transparent py-[6px] px-[15px] rounded-lg hover:bg-white/5 active:bg-white/10 transition duration-100 ease-in-out text-white font-medium'>
                           About Us
                        </a>
                     </li>
                  </Box>
               )}
            </Box>
         </Box>
      </Box>

      <Box component='nav' className={`max-lg:block hidden fixed top-0 left-0 right-0 z-50 p-5 transition-all duration-300 select-none`} >
         <Box className={`relative backdrop-blur-sm h-14 flex text-white place-items-center rounded-lg
            ${isScrolling? 'bg-slate-900/80 border-white/10 border-2 ' : 'bg-transparent '} ${menu? 'rounded-b-none' : ''}`}>
            <Box className='mx-[20px] w-full flex place-items-center gap-'>
               <Link href='/' className='flex text-xl font-bold w-[100px] my-auto'>
                  <Image width={20} height={20} src="/images/logo.svg" alt="logo image" style={{ width: 'auto', height: 'auto' }} />
               </Link>
               {home && (
                  <button onClick={(e) => handleMenu(e)} className='flex flex-1 flex-row-reverse w-full'>
                  <MenuIcon sx={{
                     fontSize: 28,
                     '&:hover, .group:hover &, &:focus, .group:focus': {
                        color: grey[400],
                     },
                     '&:active, .group:active &, &:focus': {
                        color: grey[500]
                     },
                  }}/>
               </button>
               )}
            </Box>
               <AnimatePresence>
               {menu && (
                  <motion.div 
                     className='absolute w-full top-[54px] left-0 right-0'
                     layout
                     key='navbar'
                     initial={{ y: -20, opacity: 0, height: 'auto' }}
                     animate={{ y: 0, opacity: 1 }}
                     exit={{ y: -20, opacity: 0, height: 'auto'  }}
                     transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                     <Box component='ul' className='flex flex-col'>
                     <li className='p-3 border-t-[1px] border-b-[1px] border-white/20 bg-gray-900/90'>
                        <a href='#about' className='hover-white-text  bg-gray-900/90'>About us</a>
                     </li>
                     <li className='p-3 border-b-[1px] border-white/20  bg-gray-900/90'>
                        <a href='#features' className='hover-white-text'>Features</a>
                     </li>
                     <li className='p-3 border-b-[1px] border-white/20  bg-gray-900/90'>
                        <a href='#HowItWorks' className='hover-white-text'>How It Works</a>
                     </li>
                     <li className={`p-3 border-b-[1px] border-white/20  bg-gray-900/90 ${menu? 'rounded-b-xl' : ''}`}>
                        <Link href='/login' className='hover-white-text'>Get Started</Link>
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