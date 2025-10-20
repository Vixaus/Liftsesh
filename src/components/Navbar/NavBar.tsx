'use client'
// React
import React from 'react'
import { useState, useRef } from 'react'
// Next
import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/public/images/logo.webp';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import AddBoxIcon from '@mui/icons-material/AddBox';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import SettingsIcon from '@mui/icons-material/Settings';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import ScaleIcon from '@mui/icons-material/Scale';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// Component
import NavBarIcon from './NavBarIcon';

const NavBar = () => {

    const [menu, setMenu] = useState<boolean>(false)
    const [recordAnchorEl, setRecordAnchorEl] = useState<null | HTMLElement>(null)
    const [mobileRecordAnchorEl, setMobileRecordAnchorEl] = useState<boolean>(false)
    const recordRef = useRef<HTMLDivElement>(null)

    const handleMenu = () => {
      setMenu(!menu)
    }


  return (
    <>
    <Box className='md:flex hidden fixed min-h-full glass-blue justify-end px-5 w-[75px] select-none border-r border-white/10'>
      <Box className='relative top-3 right-1/2 translate-x-1/2 translate-y-3'>
        <Box component='ul' className='h-full flex flex-col mt-10 gap-8'>
          <li>
            <Link href='/overview'>
               <NavBarIcon Icon={SpaceDashboardIcon} TextIcon='Overview'/>
            </Link>
          </li>
           <li>
             <Box 
               ref={recordRef}
               component='div' 
               onClick={() => setRecordAnchorEl(recordRef.current)}
               className='cursor-pointer'
             >
               <NavBarIcon Icon={AddBoxIcon} TextIcon='Record'/>
             </Box>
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
          </Box>
        </Box>
      </Box>
    </Box>

    {/* Desktop Record Dropdown */}
    <Menu
      anchorEl={recordAnchorEl}
      open={Boolean(recordAnchorEl)}
      onClose={() => setRecordAnchorEl(null)}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      slotProps={{
        paper: {
          sx: {
            bgcolor: 'rgba(17, 24, 39, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            mt: 1,
            minWidth: 160,
          }
        }
      }}
    >
      <MenuItem 
        component={Link} 
        href="/record/routine"
        onClick={() => setRecordAnchorEl(null)}
        sx={{ 
          color: 'white',
          '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' }
        }}
      >
        <ListItemIcon>
          <FitnessCenterIcon sx={{ color: 'white' }} />
        </ListItemIcon>
        <ListItemText primary="Routine" />
      </MenuItem>
      <MenuItem 
        component={Link} 
        href="/record/weight"
        onClick={() => setRecordAnchorEl(null)}
        sx={{ 
          color: 'white',
          '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' }
        }}
      >
        <ListItemIcon>
          <ScaleIcon sx={{ color: 'white' }} />
        </ListItemIcon>
        <ListItemText primary="Weight" />
      </MenuItem>
    </Menu>

    <Box className='max-md:flex hidden relative z-40 min-w-full bg-gray-900 justify-start h-14 gap-3 border-b border-white/20 select-none'>
      <Link href='/home' className='ml-5 my-auto w-[100px]'>
        <Image width={100} height={100} src={Logo} alt="logo image" style={{ width: 'auto', height: 'auto' }} unoptimized />
      </Link>
      <button onClick={handleMenu} className='flex flex-1 flex-row-reverse mr-10'>
        <NavBarIcon Icon={MenuIcon}/>
      </button>
      <AnimatePresence>
        {menu && (
          <motion.div 
            className='absolute w-screen top-[54px] bg-gray-900 text-white shadow-modern'
            layout
            key='navbar'
            initial={{ y: -20, opacity: 0, height: 'auto' }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0, height: 'auto'  }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >

            <Box component='ul' className={`flex flex-col`}>
              <li className='p-3 border-t-[1px] border-b-[1px] border-white/20'>
                <Link href='/overview' className='text-left hover-white-text'>Overview</Link>
              </li>
              <li  onClick={() => setMobileRecordAnchorEl(!mobileRecordAnchorEl)} className='relative p-3 border-b-[1px] border-white/20 flex flex-row-reverse'>
                <span 
                  className='text-left hover-white-text w-full'
                >
                  Record
                </span>
                <ArrowDropDownIcon 
                  sx={{
                    position: 'absolute', 
                    right: 20, 
                    top: '15%', 
                    transform: mobileRecordAnchorEl ? 'translateY(15%) rotate(180deg)' : 'translateY(15%) rotate(0deg)',
                    transition: 'transform 0.3s ease-in-out',
                    color: 'white'
                  }} 
                />
              </li>
               <AnimatePresence>
                 {mobileRecordAnchorEl && (
                   <motion.div
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: 'auto', opacity: 1 }}
                     exit={{ height: 0, opacity: 0 }}
                     transition={{ duration: 0.2, ease: 'easeInOut' }}
                     style={{ overflow: 'hidden' }}
                   >
                     <ul className='flex flex-col bg-gray-800'>
                        <li className='p-3 border-b-[1px] border-white/20'>
                           <Link href='/record/routine' className='text-left hover-white-text'>Routine</Link>
                        </li>
                        <li className='p-3 border-b-[1px] border-white/20'>
                           <Link href='/record/weight' className='text-left hover-white-text'>Weight</Link>
                        </li>
                     </ul>
                   </motion.div>
                 )}
               </AnimatePresence>
              <li className='p-3 border-b-[1px] border-white/20'>
                <Link href='/streak' className='text-left hover-white-text'>Streak</Link>
              </li>
              <li className='p-3 border-b-[1px] border-white/20'>
                <Link href='/setting' className='text-left hover-white-text'>Setting</Link>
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