'use client'
// React
import React, { useState } from 'react'
// Next
import Image from 'next/image';
import Link from 'next/link';
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

interface check{
   isScrolling?: boolean
   home?: boolean
}

const links = [
   { href: '#about', label: 'About Us' },
   { href: '#features', label: 'Features' },
   { href: '#HowItWorks', label: 'How It Works' },
]

const ease = [0.22, 1, 0.36, 1] as const

const Page = ( { isScrolling, home }: check) => {

  const [menu, setMenu] = useState<boolean>(false)
  const solid = isScrolling || menu

  return (
    <motion.header
      className='fixed inset-x-0 top-0 z-50 px-3 sm:px-5 select-none pointer-events-none'
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
    >
      {/* Floating bar: wide and clear at the top, condenses into a frosted pill once you scroll */}
      <div
        className={`pointer-events-auto mx-auto overflow-hidden rounded-2xl border
                    transition-[max-width,margin,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${solid
                      ? 'mt-3 max-w-[920px] bg-[#0b1120]/70 backdrop-blur-xl border-white/10 shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_16px_40px_-16px_rgba(0,0,0,0.7)]'
                      : 'mt-4 max-w-6xl bg-transparent border-transparent shadow-none'}`}
      >
        <nav aria-label='Main' className={`flex items-center justify-between gap-6 transition-[height,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                                           ${solid ? 'h-14 pl-5 pr-2' : 'h-16 pl-2 pr-0 md:pl-8 md:pr-8'}`}>
           <Link href='/' className='flex items-center shrink-0'>
              <Image width={140} height={40} src="/images/logo.webp" alt="Liftsesh" className='h-[30px] md:h-[32px] w-auto' unoptimized priority />
           </Link>

           {home && (
              <>
                 <ul className='hidden lg:flex items-center gap-1'>
                    {links.map((l) => (
                       <li key={l.href}><a href={l.href} className='landing-navbar-btn'>{l.label}</a></li>
                    ))}
                    <li className='ml-2'>
                       <Link href='/login' className='ls-btn h-10 px-5 text-sm rounded-xl bg-white text-[#0b1120] hover:bg-white/85'>
                          Get Started
                       </Link>
                    </li>
                 </ul>

                 <button type='button' onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}
                    className='lg:hidden ls-icon-btn size-10 text-white'>
                    {menu ? <CloseIcon /> : <MenuIcon />}
                 </button>
              </>
           )}
        </nav>

        <AnimatePresence initial={false}>
           {home && menu && (
              <motion.div
                 className='lg:hidden'
                 key='mobile-menu'
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: 'auto', opacity: 1 }}
                 exit={{ height: 0, opacity: 0 }}
                 transition={{ duration: 0.25, ease }}
              >
                 <ul className='flex flex-col border-t border-white/[0.08] px-5 pt-2 pb-4'>
                    {links.map((l) => (
                       <li key={l.href}>
                          <a href={l.href} onClick={() => setMenu(false)} className='flex h-12 items-center text-[15px] text-white/70 hover:text-white transition-colors'>{l.label}</a>
                       </li>
                    ))}
                    <li className='pt-2'>
                       <Link href='/login' className='ls-btn-primary w-full'>Get Started</Link>
                    </li>
                 </ul>
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Page
