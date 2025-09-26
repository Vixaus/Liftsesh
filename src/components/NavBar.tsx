'use client'
// React
import React from 'react'
import { useState } from 'react'
// Next
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/public/images/logo.svg';
// Supabase
import { supabase } from '@/src/supabase/client';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeIcon from '@mui/icons-material/Home';
// Component
import NavBarIcon from './NavBarIcon';

const NavBar = () => {

    const router = useRouter()

    const [menu, setMenu] = useState<boolean>(false)

    const handleMenu = () => {
      setMenu(!menu)
    }

    const signOut = async (e: any) => {
      e.preventDefault()
        await supabase.auth.signOut()
        router.push('/login')       
    }

  return (
    <>
    <Box className='md:flex hidden fixed min-h-full glass-blue justify-end px-5 w-[75px] select-none border-r border-white/10'>
      <Box className='relative top-3 right-1/2 translate-x-1/2 translate-y-3'>
        <Box component='ul' className='h-full flex flex-col mt-10 gap-8'>
          <li>
            <Link href='/home'>
               <NavBarIcon Icon={HomeIcon} TextIcon='Home'/>
            </Link>
          </li>
          <li>
            <Link href='/routine'>
               <NavBarIcon Icon={FitnessCenterIcon} TextIcon='Routine'/>
            </Link>
          </li>   
          <li>
            <Link href='/streak'>
               <NavBarIcon Icon={WhatshotIcon} TextIcon='Streak'/>
            </Link>
          </li>
          <Box component='ul' className='h-[100%] flex flex-col-reverse pb-[100px] gap-5 mb-10'>
            <li>
               <Link href='/setting'>
                  <NavBarIcon Icon={SettingsIcon} TextIcon='Setting'/>
               </Link>
            </li>
            <li>
               <button onClick={(e) => {signOut(e)}}>
                  <NavBarIcon Icon={ExitToAppIcon} TextIcon='Logout'/>
               </button>
            </li>
          </Box>
        </Box>
      </Box>
    </Box>

    <Box className='max-md:flex hidden relative z-40 min-w-full bg-gray-900 justify-start h-14 gap-3 border-b border-white/20 select-none'>
      <Link href='/home' className='ml-5 my-auto'>
        <Image priority width={100} height={100} src={Logo} alt="logo image" />
      </Link>
      <button onClick={handleMenu} className='flex flex-1 flex-row-reverse place-items-center mr-10'>
        <NavBarIcon Icon={MenuIcon}/>
      </button>
      <AnimatePresence>
        {menu && (
          <motion.div 
            className='absolute w-screen top-[54px] bg-gray-900 text-white shadow-modern'
            layout
            key='navbar'
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >

            <Box component='ul' className={`flex flex-col`}>
              <li className='p-3 border-t-[1px] border-b-[1px] border-white/20'>
                <Link href='/home' className='text-left hover-white-text'>Home</Link>
              </li>
              <li className='p-3 border-b-[1px] border-white/20'>
                <Link href='/routine' className='text-left hover-white-text'>Routine</Link>
              </li>
              <li className='p-3 border-b-[1px] border-white/20'>
                <Link href='/streak' className='text-left hover-white-text'>Streak</Link>
              </li>
              <li className='p-3 border-b-[1px] border-white/20'>
                <Link href='/setting' className='text-left hover-white-text'>Setting</Link>
              </li>
              <li className='p-3 border-b-[1px] border-white/20'>
                <button onClick={(e) => signOut(e)} className='text-left hover-white-text'>Sign Out</button>
              </li>
            </Box>

          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  </>
  )
}

export default NavBar