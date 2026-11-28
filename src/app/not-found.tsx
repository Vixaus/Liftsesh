// Next
import Link from 'next/link'
import type { Metadata } from 'next'
// Mui
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
// Components
import LandingNavbar from '../components/Navbar/LandingNavbar'

export const metadata: Metadata = {
   title: 'Page not found – Liftsesh',
   robots: { index: false, follow: false },
}

export default function NotFound() {
   return (
      <>
         <LandingNavbar />
         <main className='min-h-dvh flex items-center justify-center px-5 pt-24 pb-12'>
            <div className='w-full max-w-[440px] flex flex-col items-center text-center'>
               <p
                  role='img'
                  aria-label='404'
                  className='flex items-center gap-[0.04em] text-[clamp(5.5rem,24vw,8.5rem)] font-bold leading-none tracking-[-0.04em] text-ls-ink tabular-nums select-none'
               >
                  <span aria-hidden='true'>4</span>
                  {/* Same glyph as the 4s, outlined: the stroke itself is hollow */}
                  <span aria-hidden='true' className='text-transparent [-webkit-text-stroke:0.022em_rgb(var(--ls-ink))]'>0</span>
                  <span aria-hidden='true'>4</span>
               </p>

               <h1 className='mt-8 text-2xl md:text-[28px] font-semibold tracking-tight text-ls-ink text-balance'>
                  Nothing on the bar here
               </h1>
               <p className='mt-3 text-[15px] md:text-base leading-relaxed text-ls-muted text-pretty'>
                  The page you&apos;re looking for doesn&apos;t exist or has moved. Check the address, or head back and pick up where you left off.
               </p>

               <div className='mt-8 flex w-full flex-col-reverse gap-3 sm:w-auto sm:flex-row'>
                  <Link href='/' className='ls-btn-secondary'>
                     <ArrowBackIcon sx={{ fontSize: 18 }} />
                     Back to home
                  </Link>
                  <Link href='/overview' className='ls-btn-primary'>
                     Go to overview
                  </Link>
               </div>
            </div>
         </main>
      </>
   )
}
