'use client'
// React
import React, { useEffect, useRef, useState } from 'react';
// Next
import Image from 'next/image';
import Link from 'next/link';
// Images
import demo from '@/public/images/demo.webp'
import tutorial_1 from '@/public/images/tutorial_1.webp'
import tutorial_2 from '@/public/images/tutorial_2.webp'
import tutorial_3 from '@/public/images/tutorial_3.webp'
import logo from '@/public/images/logo.webp'
import nouryx from '@/public/images/profile/nouryx.webp'
import vixaus from '@/public/images/profile/vixaus.webp'
import pom from '@/public/images/profile/pom.webp'
import pertod from '@/public/images/profile/pertod.webp'
// Mui
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GitHubIcon from '@mui/icons-material/GitHub';
// Components
import LandingNavbar from '../components/Navbar/LandingNavbar'
import SocialReview from '../components/SocialReview'
// React Bits
import LogoLoop from '../components/ReactBits/LogoLoop';
import Aurora from '../components/ReactBits/Aurora'
// Framer Motion
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const

const features = [
   {
      Icon: QueryBuilderOutlinedIcon,
      title: 'Real-Time Progress Updates',
      body: 'See your workout progress update instantly as you log each set and rep. No more waiting or manual refreshes. Watch your strength gains, volume progression, and personal records appear instantly in your workout log, synced across all your devices. Stay motivated with live feedback celebrating every milestone of your fitness journey.',
   },
   {
      Icon: EmojiEventsOutlinedIcon,
      title: 'Free & Unlimited',
      body: 'Access our full-featured workout tracking platform without spending a penny. Log unlimited workouts and bodyweight, track your progress with detailed analytics, explore a comprehensive exercise library, all completely free. No hidden fees, no paywalls, just pure fitness tracking power for everyone.',
   },
   {
      Icon: QueryStatsIcon,
      title: 'Detailed Analytics',
      body: 'Understand your progress with detailed, easy-to-read workout charts and stats for every exercise. View trends over time for your reps, weights, and total volume to see how your strength and endurance are improving. Identify patterns, celebrate personal records, and make informed decisions to keep your training on track toward new goals.',
   },
]

const steps = [
   {
      image: tutorial_1,
      alt: 'Creating a custom workout routine screenshot',
      title: 'Create Your Workout Routine',
      body: 'Design your perfect workout by creating fully customized workout routines tailored to your fitness level and goals.',
   },
   {
      image: tutorial_2,
      alt: 'Adding an exercise from library screenshot',
      title: 'Add Exercises to Your Routine',
      body: 'Easily add exercises to your routine from our extensive exercise library, ensuring you always have the right moves for your training.',
   },
   {
      image: tutorial_3,
      alt: 'Logging sets and reps workout screenshot',
      title: 'Log Your Workouts',
      body: 'Effortlessly log each set by recording the weight and reps, and monitor your progress after every workout. Track each session in your fitness journal to see your improvements over time.',
   },
]

const footerLink = 'py-1 text-[15px] text-white/55 hover:text-white transition-colors w-fit'

const Page = () => {

   const [isScrolling, setIsScrolling] = useState<boolean>(false)
   const scrollRef = useRef<HTMLDivElement>(null)

   const socialReviews = [
      { node: <SocialReview pfp={nouryx} name='@n0uryx' review='Liftsesh is goated. I&apos;ll never have to pay for a fitness app again.' />,
         title: "React",
      },
      { node: <SocialReview pfp={vixaus} name='@v1xaus' review='I never expected someone to make a free workout tracker app. This is amazing.' />,
         title: "React",
      },
      { node: <SocialReview pfp={pom} name='@P_mx' review='I was always struggle to track my progress. This app change my life man' />,
         title: "React",
      },
      { node: <SocialReview pfp={pertod} name='@Pertod_ttf' review='Well done Liftsesh, this will be my go to workout tracker from now on' />,
         title: "React",
      }
    ];

   useEffect(() => {
      const container = scrollRef.current
      if (!container) return
      const handleScroll = () => setIsScrolling(container.scrollTop > 8)
      container.addEventListener('scroll', handleScroll, { passive: true })
      return () => container.removeEventListener('scroll', handleScroll)
   }, [])

   // Reveal sections once as they scroll into view
   useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
         entries.forEach((entry) => {
            if(entry.isIntersecting){
               entry.target.classList.remove('opacity-0')
               entry.target.classList.add('opacity-100')
               observer.unobserve(entry.target)
            }
         })
      }, {
         root: scrollRef.current,
         threshold: 0.15,
         rootMargin: '0px 0px -40px 0px'
      })

      document.querySelectorAll<HTMLElement>('.fade').forEach((el) => observer.observe(el))
      return () => observer.disconnect();
   }, [])

  return (
    <React.Fragment>
         <LandingNavbar isScrolling={isScrolling} home={true}/>
         <div ref={scrollRef} className='w-screen h-dvh overflow-y-auto overflow-x-hidden custom-scrollbar scroll-smooth relative bg-black text-white'>

            {/* Hero */}
            <section id='about' className='relative min-h-dvh flex items-center overflow-hidden'>
               <div className='absolute inset-0 z-0' aria-hidden='true'>
                  <Aurora
                     colorStops={["#023475", "#03459c", "#03459c"]}
                     blend={0.5}
                     amplitude={1.0}
                     speed={0.5}
                  />
               </div>

               <div className='relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-5 md:px-8 pt-28 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12'>
                  <motion.div
                     className='flex flex-col'
                     initial={{ opacity: 0, y: 16 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.7, ease }}
                  >
                     <h1 className='text-[40px] sm:text-5xl 2xl:text-[64px] font-bold leading-[1.05] tracking-[-0.03em] text-balance'>
                        Track Your Workouts <span className='text-ls-accent-ink'>Seamlessly</span>
                     </h1>
                     <p className='mt-6 max-w-[34rem] text-lg 2xl:text-xl leading-relaxed text-white/70'>
                        Liftsesh is the best free workout tracker app to log your workouts and track your progress so you can reach your fitness goals. No paywalls or subscriptions. Just powerful workout logging at no cost.
                     </p>
                     <div className='mt-10 flex flex-wrap items-center gap-x-5 gap-y-3'>
                        <Link href='/login' className='group ls-btn-primary h-[52px] px-7 text-base'>
                           Start Tracking Now
                           <ArrowForwardIcon sx={{ fontSize: 20 }} className='transition-transform duration-200 group-hover:translate-x-0.5'/>
                        </Link>
                        <span className='text-sm font-medium text-white/70'>100% Free</span>
                     </div>
                  </motion.div>

                  <motion.div
                     className='relative select-none'
                     initial={{ opacity: 0, y: 24 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8, delay: 0.12, ease }}
                  >
                     <Image
                        priority
                        className='relative w-full max-w-[525px] h-auto mx-auto rounded-2xl'
                        width='525'
                        height='525'
                        src={demo}
                        style={{ height: 'auto' }}
                        alt='Liftsesh workout log interface demo'
                     />
                  </motion.div>
               </div>
            </section>

         {/* Features */}
         <section id='features' className='relative py-24 lg:py-32 bg-black'>
            <div className='mx-auto max-w-6xl px-5 md:px-8'>
               <div className='max-w-2xl fade opacity-0'>
                  <h2 className='text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-balance'>
                     Built for Modern Fitness
                  </h2>
                  <p className='mt-4 text-lg text-white/60'>
                     Experience the future of workout tracking with our cutting-edge features
                  </p>
               </div>

               <div className='mt-14 grid lg:grid-cols-3 rounded-2xl border border-white/10 bg-white/[0.02] fade opacity-0'>
                  {features.map(({ Icon, title, body }, i) => (
                     <div key={title} className={`p-7 lg:p-8 ${i > 0 ? 'border-t lg:border-t-0 lg:border-l border-white/10' : ''}`}>
                        <Icon sx={{ fontSize: 26 }} className='text-ls-accent-ink' />
                        <h3 className='mt-5 text-lg font-semibold'>{title}</h3>
                        <p className='mt-3 text-[15px] leading-relaxed text-white/60'>{body}</p>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* How it works */}
         <section id='HowItWorks' className='relative py-24 lg:py-32 bg-gradient-to-b from-black via-[#050b18] to-black'>
            <div className='mx-auto max-w-6xl px-5 md:px-8'>
               <div className='max-w-2xl fade opacity-0'>
                  <h2 className='text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-balance'>
                     Keep up with your Progress
                  </h2>
                  <p className='mt-4 text-lg text-white/60'>
                     Simple steps to transform your fitness journey
                  </p>
               </div>

               <ol className='mt-16 lg:mt-20 flex flex-col gap-20 lg:gap-28'>
                  {steps.map(({ image, alt, title, body }, i) => (
                     <li key={title} className={`grid items-center gap-10 lg:gap-16 lg:grid-cols-2 fade opacity-0`}>
                        <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                           <Image
                              placeholder='blur'
                              className='w-full max-w-[450px] h-auto mx-auto rounded-2xl select-none object-cover ring-1 ring-white/10'
                              width='450'
                              height='450'
                              src={image}
                              style={{ height: 'auto' }}
                              alt={alt}
                           />
                        </div>
                        <div className='flex flex-col'>
                           <span className='text-sm font-semibold text-ls-accent-ink tabular-nums'>Step {i + 1}</span>
                           <h3 className='mt-3 text-3xl lg:text-[40px] font-bold leading-tight tracking-[-0.02em] text-balance'>
                              {title}
                           </h3>
                           <p className='mt-4 max-w-[34rem] text-lg leading-relaxed text-white/65'>
                              {body}
                           </p>
                        </div>
                     </li>
                  ))}
               </ol>
            </div>
         </section>

         {/* Reviews */}
         <section id='Reviews' className='relative py-24 lg:py-32 bg-black overflow-hidden'>
            <div className='mx-auto max-w-6xl px-5 md:px-8 fade opacity-0'>
               <h2 className='max-w-2xl text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-balance'>
                  What our users say about Liftsesh
               </h2>
            </div>
            <div className='mt-14 fade opacity-0'>
               <LogoLoop
                  logos={socialReviews}
                  speed={60}
                  direction="left"
                  logoHeight={48}
                  gap={20}
                  pauseOnHover
                  fadeOut
                  fadeOutColor="black"
                  ariaLabel="User reviews"
               />
            </div>
         </section>

         {/* Call to action */}
         <section id='callToAction' className='relative px-5 md:px-8 pb-24 lg:pb-32 bg-black'>
            <div className='mx-auto max-w-6xl rounded-3xl bg-ls-accent px-6 py-16 md:py-20 text-center fade opacity-0'>
               <h2 className='text-3xl lg:text-[40px] font-bold tracking-[-0.02em]'>
                  Join Liftsesh Today
               </h2>
               <p className='mt-4 text-lg text-white/80'>
                  Start tracking your workouts today and achieve your fitness goals.
               </p>
               <Link href='/login' className='ls-btn mt-9 h-12 px-8 bg-white text-[#0b1120] hover:bg-white/90'>
                  Get Started
               </Link>
            </div>
         </section>

         {/* Footer */}
         <footer className='relative border-t border-white/[0.08] bg-black'>
            <div className='mx-auto max-w-6xl px-5 md:px-8 pt-10 pb-6'>
               <div className='flex flex-col gap-6 md:flex-row md:items-start md:justify-between'>
                  <div className='flex flex-col gap-3'>
                     <a href="#about" className='w-fit select-none'>
                        <Image width={110} height={32} src={logo} alt="Liftsesh" style={{ width: 'auto', height: '26px' }}/>
                     </a>
                     <p className='max-w-sm text-sm leading-relaxed text-white/55'>Track your strength, achieve your best results with Liftsesh, the free workout tracker for everyone.</p>
                  </div>

                  <nav aria-label='Social' className='flex flex-wrap gap-x-8 gap-y-2 md:pt-0.5'>
                     <a target='_blank' rel="noopener noreferrer" href="https://www.youtube.com/@liftsesh" className={footerLink}>Youtube</a>
                     <a target='_blank' rel="noopener noreferrer" href="https://www.instagram.com/liftsesh0/" className={footerLink}>Instagram</a>
                     <a target='_blank' rel="noopener noreferrer" href="https://www.tiktok.com/@liftsesh" className={footerLink}>Tiktok</a>
                  </nav>
               </div>

               <div className='mt-8 flex flex-col-reverse gap-2 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between'>
                  <p className='text-sm text-white/50'>© {new Date().getFullYear()} Liftsesh</p>
                  <a target='_blank' rel="noopener noreferrer" href="https://github.com/Vixaus" className='inline-flex w-fit items-center gap-2 py-1 text-sm text-white/55 hover:text-white transition-colors'>
                     <GitHubIcon sx={{ fontSize: 18 }} aria-hidden='true'/>
                     Built by Vixaus
                  </a>
               </div>
            </div>
         </footer>
      </div>
   </React.Fragment>
  );
};

export default Page;
