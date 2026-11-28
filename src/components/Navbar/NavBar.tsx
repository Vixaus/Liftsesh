'use client'
// React
import React from 'react'
import { useState, useRef } from 'react'
// Next
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/public/images/logo.webp';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import AddBoxIcon from '@mui/icons-material/AddBox';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import SettingsIcon from '@mui/icons-material/Settings';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import ScaleIcon from '@mui/icons-material/Scale';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// Component
import NavBarIcon from './NavBarIcon';

const mobileLink = 'flex items-center gap-3 px-5 h-12 text-[15px] transition-colors duration-150'

const NavBar = () => {

    const pathname = usePathname()
    const [menu, setMenu] = useState<boolean>(false)
    const [recordAnchorEl, setRecordAnchorEl] = useState<null | HTMLElement>(null)
    const [mobileRecordOpen, setMobileRecordOpen] = useState<boolean>(pathname.startsWith('/record'))
    const recordRef = useRef<HTMLButtonElement>(null)

    const isActive = (href: string) => pathname.startsWith(href)
    const mobileItem = (href: string) => `${mobileLink} ${isActive(href) ? 'text-white bg-white/[0.04]' : 'text-ls-muted hover:text-white'}`

  return (
    <>
    {/* Desktop rail */}
    <nav aria-label='Main' className='md:flex hidden fixed inset-y-0 left-0 z-40 w-[76px] flex-col items-center justify-between py-6 bg-ls-surface border-r border-white/[0.06] select-none'>
      <ul className='flex flex-col items-center gap-2'>
        <li>
          <Link href='/overview' aria-current={isActive('/overview') ? 'page' : undefined}>
             <NavBarIcon Icon={SpaceDashboardIcon} TextIcon='Overview' active={isActive('/overview')}/>
          </Link>
        </li>
        <li>
          <button
            ref={recordRef}
            type='button'
            aria-haspopup='menu'
            aria-expanded={Boolean(recordAnchorEl)}
            onClick={() => setRecordAnchorEl(recordRef.current)}
          >
            <NavBarIcon Icon={AddBoxIcon} TextIcon='Record' active={isActive('/record')}/>
          </button>
        </li>
        <li>
          <Link href='/streak' aria-current={isActive('/streak') ? 'page' : undefined}>
             <NavBarIcon Icon={WhatshotIcon} TextIcon='Streak' active={isActive('/streak')}/>
          </Link>
        </li>
      </ul>
      <Link href='/setting' aria-current={isActive('/setting') ? 'page' : undefined}>
         <NavBarIcon Icon={SettingsIcon} TextIcon='Setting' active={isActive('/setting')}/>
      </Link>
    </nav>

    {/* Desktop Record Dropdown */}
    <Menu
      anchorEl={recordAnchorEl}
      open={Boolean(recordAnchorEl)}
      onClose={() => setRecordAnchorEl(null)}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      slotProps={{ paper: { sx: { ml: 1, minWidth: 180 } } }}
    >
      <MenuItem component={Link} href="/record/routine" selected={isActive('/record/routine')} onClick={() => setRecordAnchorEl(null)}>
        <ListItemIcon><FitnessCenterIcon fontSize='small' /></ListItemIcon>
        <ListItemText primary="Routine" />
      </MenuItem>
      <MenuItem component={Link} href="/record/weight" selected={isActive('/record/weight')} onClick={() => setRecordAnchorEl(null)}>
        <ListItemIcon><ScaleIcon fontSize='small' /></ListItemIcon>
        <ListItemText primary="Weight" />
      </MenuItem>
    </Menu>

    {/* Mobile top bar */}
    <div className='max-md:flex hidden sticky top-0 z-40 h-14 items-center justify-between px-4 bg-ls-bg/90 backdrop-blur-md border-b border-white/[0.06] select-none'>
      <Link href='/overview' className='flex items-center'>
        <Image width={96} height={28} src={Logo} alt="Liftsesh" style={{ width: 'auto', height: '22px' }} unoptimized />
      </Link>
      <button type='button' onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} className='ls-icon-btn -mr-2 text-ls-ink'>
        {menu ? <CloseIcon /> : <MenuIcon />}
      </button>
      <AnimatePresence>
        {menu && (
          <motion.nav
            aria-label='Main'
            className='absolute left-0 right-0 top-14 bg-ls-surface border-b border-white/[0.06] shadow-modern'
            key='navbar'
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className='flex flex-col py-2'>
              <li>
                <Link href='/overview' className={mobileItem('/overview')}><SpaceDashboardIcon fontSize='small'/> Overview</Link>
              </li>
              <li>
                <button type='button' onClick={() => setMobileRecordOpen(!mobileRecordOpen)} aria-expanded={mobileRecordOpen}
                  className={`${mobileItem('/record')} w-full`}>
                  <AddBoxIcon fontSize='small'/> Record
                  <KeyboardArrowDownIcon fontSize='small' className='ml-auto transition-transform duration-200' style={{ transform: mobileRecordOpen ? 'rotate(180deg)' : 'none' }}/>
                </button>
              </li>
              <AnimatePresence initial={false}>
                {mobileRecordOpen && (
                  <motion.li
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <ul>
                      <li><Link href='/record/routine' className={`${mobileItem('/record/routine')} pl-14`}>Routine</Link></li>
                      <li><Link href='/record/weight' className={`${mobileItem('/record/weight')} pl-14`}>Weight</Link></li>
                    </ul>
                  </motion.li>
                )}
              </AnimatePresence>
              <li>
                <Link href='/streak' className={mobileItem('/streak')}><WhatshotIcon fontSize='small'/> Streak</Link>
              </li>
              <li>
                <Link href='/setting' className={mobileItem('/setting')}><SettingsIcon fontSize='small'/> Setting</Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  </>
  )
}

export default NavBar
