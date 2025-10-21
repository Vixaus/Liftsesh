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
    <AnimatePresence>
      <motion.div 
         key='navbar'
         initial={{ opacity: 0, y: -50 }}
         animate={{ opacity: 1, y: 0 }}
         exit={{ opacity: 0, y: -50 }}
         transition={{ duration: 0.5, ease: "easeOut" }}
      >
      <Box component='nav' className={`lg:block hidden fixed top-0 left-0 right-0 z-50 p-5 transition-all duration-500 ${isScrolling? '2xl:px-96 lg:px-40' : '2xl:px-32 lg:px-10'} select-none`} >
         <Box className={`h-16 flex text-white rounded-xl ${isScrolling? 'bg-slate-900/80 border-white/10 border-2' : 'bg-transparent backdrop-blur-sm '}`}>
         <Box className={`w-full flex place-items-center`}>
               <Link href='/' className='ml-[50px] text-2xl font-bold cursor-pointer hover:text-white/80 w-[120px] my-auto bg-transparent'>
                  <Image width={120} height={100} src="/images/logo.webp" alt="logo image" style={{ width: 'auto', height: 'auto' }} unoptimized />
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
                                    ...hoverMui(grey[400], grey[500]),
                                    '&:hover': {
                                       transform: 'translateY(-2px)',
                                       boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                    }
                                 }}
                                 >
                                    Get Started
                              </Button>
                        </Link>
                        </li>
                     <li>
                        <Link href='#HowItWorks' className='landing-navbar-btn'>
                           How It Works
                        </Link>
                     </li>
                     <li>
                        <a href='#features' className='landing-navbar-btn'>
                              Features
                        </a>
                     </li>
                     <li>
                        <a href='#about' className='landing-navbar-btn'>
                           About Us
                        </a>
                     </li>
                  </Box>
               )}
            </Box>
         </Box>
      </Box>

      <Box component='nav' className={`max-lg:block hidden fixed top-0 left-0 right-0 z-50 p-5 transition-all duration-300 select-none`} >
         <Box className={`relative h-14 flex text-white place-items-center rounded-lg
            ${isScrolling || menu? 'bg-slate-900 border-white/10 border-[1px] ' : 'bg-transparent backdrop-blur-sm '} ${menu? 'rounded-b-none' : ''}`}>
            <Box className='mx-[20px] w-full flex place-items-center gap-5'>
               <Link href='/' className='flex text-xl font-bold w-[100px] my-auto'>
                  <Image width={20} height={20} src="/images/logo.webp" alt="logo image" style={{ width: 'auto', height: 'auto' }} unoptimized />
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
                     <Box component='ul' className={`flex flex-col rounded-b-xl`}>
                        <li className='p-3 border-t-[1px] border-b-[1px] border-white/20 bg-slate-900'>
                           <a href='#about' className='hover-white-text '>About us</a>
                        </li>
                        <li className='p-3 border-b-[1px] border-white/20 bg-slate-900'>
                           <a href='#features' className='hover-white-text'>Features</a>
                        </li>
                        <li className='p-3 border-b-[1px] border-white/20 bg-slate-900'>
                           <a href='#HowItWorks' className='hover-white-text'>How It Works</a>
                        </li>
                        <li className={`p-3 border-b-[1px] border-white/20 bg-slate-900 ${menu? 'rounded-b-xl' : ''}`}>
                           <Link href='/login' className='hover-white-text'>Get Started</Link>
                        </li>
                     </Box>
                  </motion.div>
               )}
               </AnimatePresence>
         </Box>
      </Box>
      </motion.div>
      </AnimatePresence>
    </>
  )
}

export default Page