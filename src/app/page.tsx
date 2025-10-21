'use client'
// React
import React, { useEffect, useState } from 'react';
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
import { Box } from '@mui/material'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import CircularProgress from '@mui/material/CircularProgress';
// Components
import LandingNavbar from '../components/Navbar/LandingNavbar'
import SocialReview from '../components/SocialReview'
// React Bits
import DarkVeil from '../components/ReactBits/DarkVeil';
import LogoLoop from '../components/ReactBits/LogoLoop';
import SplitText from '../components/ReactBits/SplitText';
// Framer Motion
import { motion } from 'framer-motion';

const Page = () => {

   const [isScrolling, setIsScrolling] = useState<boolean>(false)
   const [loadNavbar, setLoadNavbar] = useState<boolean>(false)
   const [isPreloading, setIsPreloading] = useState<boolean>(true)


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
      const handleScroll = () => {
         const container = document.querySelector('.w-screen.h-screen.custom-scrollbar');
         if (container) {
            const scrollTop = container.scrollTop;
            setIsScrolling(scrollTop > 0);
         }
      }
   
      const container = document.querySelector('.w-screen.h-screen.custom-scrollbar');
      
      if (container) {
         container.addEventListener("scroll", handleScroll);
         return () => {
            container.removeEventListener("scroll", handleScroll);
         }
      }

   }, [])

   useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
         entries.forEach((entry) => {
            console.log('Intersection observed:', entry.target.className, entry.isIntersecting)
            if(entry.isIntersecting){
               entry.target.classList.remove('opacity-0')
               entry.target.classList.add('opacity-100')
            }
            else{
               entry.target.classList.remove('opacity-100')
               entry.target.classList.add('opacity-0')
            }
         })
      }, {
         threshold: 0.2,
         rootMargin: '0px 0px -50px 0px'
      })

      const setupObserver = () => {
         const element = document.querySelectorAll<HTMLElement>('.fade')
         console.log('Setting up observer for', element.length, 'fade elements')
         element.forEach((el) => {
            observer.observe(el)
         })
      }

      // Initial setup for elements that are always visible
      setupObserver()

      // Re-setup when preloading completes to include about section elements
      if (!isPreloading) {
         const timer = setTimeout(() => {
            setupObserver()
         }, 300)
         return () => clearTimeout(timer)
      }

      return () => observer.disconnect();
   }, [isPreloading])

   useEffect(() => {
      if(!isPreloading){
         const preloadTimer = setTimeout(() => {
            setLoadNavbar(true)
         }, 1000)
         return () => clearTimeout(preloadTimer)
      }
   },[isPreloading])

  return (
    <React.Fragment>
      <Box className="relative z-20">
         {loadNavbar && (
            <LandingNavbar isScrolling={isScrolling} home={true}/>
         )}
      </Box>
        <Box className='w-screen h-screen overflow-y-auto custom-scrollbar scroll-smooth relative bg-black'>
            {isPreloading && (
              <Box className='w-full h-full flex items-center justify-center'>
                <CircularProgress/>
              </Box>
            )}
               <Box className="absolute inset-0 z-0 h-full w-full" style={{ opacity: isPreloading ? 0 : 1, transition: 'opacity 0.5s ease-in-out' }}>
                  <DarkVeil 
                     hueShift={30} 
                     speed={1} 
                     onLoad={() => {setIsPreloading(false)}}
                  />
               </Box>
            {!isPreloading && (
               <motion.section 
                  id='about' 
                  className='min-h-screen min-w-screen flex items-center justify-center relative overflow-hidden z-10'
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
               >
                  <Box className='lg:flex-row flex 2xl:gap-16 flex-col justify-center items-center relative z-10 px-6 2xl:px-16 py-28'>
                     <Box className='flex flex-col max-w-2xl' style={{ opacity: isPreloading ? 0 : 1, transition: 'opacity 0.5s ease-in-out' }}>
                     <Box className='mb-6'>
                        <span className='px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-200 text-sm font-semibold fade-in fade opacity-0'>
                           ✨ 100% Free
                        </span>
                     </Box>
                     <h1 className='2xl:text-[60px] text-[40px] text-white font-bold leading-tight mb-6 fade-in fade opacity-0'>
                        <SplitText
                           text="Track Your Workouts"
                           className=""
                           delay={50}
                           duration={0.2}
                           ease="power3.out"
                           splitType="chars"
                           from={{ opacity: 0, y: 40 }}
                           to={{ opacity: 1, y: 0 }}
                           threshold={0.1}
                           rootMargin="-100px"
                           textAlign="left"
                           onLetterAnimationComplete={() => {}}
                        />
                        <br />
                        <SplitText
                           text="Seamlessly"
                           className="text-cyan-400"
                           delay={50}
                           duration={0.2}
                           ease="power3.out"
                           splitType="chars"
                           from={{ opacity: 0, y: 40 }}
                           to={{ opacity: 1, y: 0 }}
                           threshold={0.1}
                           rootMargin="0"
                           textAlign="center"
                           onLetterAnimationComplete={() => {}}
                        />
                     </h1>
                     <SplitText
                        text="Liftsesh is the best free workout tracker app to log your workouts and track your progress so you can reach your fitness goals. No paywalls or subscriptions. Just powerful workout logging at no cost."
                        className="2xl:text-xl text-lg text-white/80 mb-10 leading-relaxed fade-in fade opacity-0"
                        delay={25}
                        duration={0.2}
                        ease="power3.out"
                        splitType="words"
                        from={{ opacity: 0, y: 40 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="0"
                        textAlign="left"
                        onLetterAnimationComplete={() => {}}
                     />

                        <Link href='/login' className='w-fit fade-in fade opacity-0'>
                           <button 
                              className="group w-[280px] lg:w-[320px] h-14 text-lg font-semibold text-white rounded-2xl border border-white/10 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_48px_rgba(59,130,246,0.4)] hover:border-white/20 active:translate-y-0"
                              style={{
                                 background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                                 boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
                              }}
                              onMouseEnter={(e) => {
                                 e.currentTarget.style.background = 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)';
                              }}
                              onMouseLeave={(e) => {
                                 e.currentTarget.style.background = 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)';
                              }}
                           >
                              <span className='flex items-center justify-center gap-2'>
                                 Start Tracking Now
                                 <span className='ml-2 group-hover:translate-x-1 transition-transform'>→</span>
                              </span>
                           </button>
                        </Link>
                     </Box>
                  
                     <Box className='fade-in fade opacity-0 relative 2xl:ml-16 mt-16 lg:mt-0 select-none'>
                        <Box className='absolute inset-0' />
                              <Image 
                                 priority
                                 className='relative rounded-2xl'  
                                 width='525' 
                                 height='525' 
                                 src={demo}
                                 alt='Liftsesh workout log interface demo'
                              />
                        </Box>
                  </Box>        
            </motion.section>
         )}

         <section id='features' className='lg:py-32 py-24 relative overflow-hidden z-10 bg-gradient-to-b from-black to-blue-900/20'>
            <Box className='relative z-10 max-lg:place-items-center flex flex-col'>
               <Box className='text-center mb-20'>
                  <span className='px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-semibold backdrop-blur-sm fade-in opacity-0 fade mb-6 inline-block'>
                     🚀 Why Choose Us
                  </span>
                  <h2 className='lg:text-[56px] text-[40px] font-bold text-white fade-in opacity-0 fade'>
                     Built for 
                     <span className='bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'> Modern </span>
                     Fitness
                  </h2>
                  <p className='lg:text-[20px] text-[16px] text-white/60 mt-4 max-w-2xl mx-auto fade-in opacity-0 fade px-2'>
                     Experience the future of workout tracking with our cutting-edge features
                  </p>
               </Box>
            <Box className='lg:flex-row lg:gap-8 flex-col flex justify-center gap-8 pb-10 fade-in opacity-0 fade px-4'>
               
               {/* Real-Time Updates Card */}
               <Box className='group relative w-[320px] h-[400px] rounded-2xl overflow-hidden
                              bg-gradient-to-br from-blue-500/20 via-blue-600/10 to-transparent
                              border border-blue-500/30 backdrop-blur-xl
                              hover-scale-105 hover:border-blue-400/50 
                              ease-out shadow-lg hover:shadow-2xl hover:shadow-blue-500/20'>
                  <Box className='absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                  <Box className='relative h-full flex flex-col p-6'>
                     <Box className='flex flex-col'>
                        <Box className='w-16 h-16 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4
                                      group-hover:bg-blue-500/30 transition-colors'>
                           <QueryBuilderOutlinedIcon sx={{fontSize: 36, color: '#60a5fa'}}/>
                        </Box>
                        <h3 className='text-xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors'>
                           Real-Time Progress Updates
                        </h3>
                     </Box>
                     <p className='text-sm text-white/70 leading-relaxed group-hover:text-white/80 transition-colors'>
                        See your workout progress update instantly as you log each set and rep. No more waiting or manual refreshes. 
                        Watch your strength gains, volume progression, and personal records appear instantly in your workout log, 
                        synced across all your devices. Stay motivated with live feedback celebrating every milestone of your fitness journey.
                     </p>
                  </Box>
               </Box>

               {/* Free & Unlimited Card - Featured */}
               <Box className='group relative w-[320px] h-[400px] rounded-2xl overflow-hidden 
                              bg-gradient-to-br from-cyan-400/25 via-blue-400/15 to-transparent
                              border-2 border-cyan-400/40 backdrop-blur-xl
                              md:scale-110 hover-scale-105 md:hover-scale-115 hover:border-cyan-300/60 
                              ease-out shadow-xl hover:shadow-2xl hover:shadow-cyan-400/25
                           md:border-cyan-400/50'>
                  <Box className='absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity' />
                  <Box className='relative h-full flex flex-col p-6'>
                     <Box className='flex flex-col'>
                        <Box className='w-16 h-16 rounded-xl bg-cyan-400/20 flex items-center justify-center mb-4
                                      group-hover:bg-cyan-400/30 transition-colors'>
                           <EmojiEventsOutlinedIcon sx={{fontSize: 36, color: '#06b6d4'}}/>
                        </Box>
                        <h3 className='text-xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors'>
                           Free & Unlimited
                        </h3>
                     </Box>
                     <p className='text-sm text-white/70 leading-relaxed group-hover:text-white/80 transition-colors'>
                        Access our full-featured workout tracking platform without spending a penny. 
                        Log unlimited workouts and bodyweight, track your progress with detailed analytics, 
                        explore a comprehensive exercise library, all completely free. 
                        No hidden fees, no paywalls, just pure fitness tracking power for everyone.
                     </p>
                  </Box>
               </Box>

               {/* Analytics Card */}
               <Box className='group relative w-[320px] h-[400px] rounded-2xl overflow-hidden 
                              bg-gradient-to-br from-blue-600/20 via-indigo-500/10 to-transparent
                              border border-blue-600/30 backdrop-blur-xl
                              hover-scale-105 hover:border-blue-500/50 
                              ease-out shadow-lg hover:shadow-2xl hover:shadow-blue-600/20'>
                  <Box className='absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                  <Box className='relative h-full flex flex-col p-6'>
                     <Box className='flex flex-col'>
                        <Box className='w-16 h-16 rounded-xl bg-blue-600/20 flex items-center justify-center mb-4
                                      group-hover:bg-blue-600/30 transition-colors'>
                           <QueryStatsIcon sx={{fontSize: 36, color: '#2563eb'}}/>
                        </Box>
                        <h3 className='text-xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors'>
                           Detailed Analytics
                        </h3>
                     </Box>
                     <p className='text-sm text-white/70 leading-relaxed group-hover:text-white/80 transition-colors'>
                        Understand your progress with detailed, easy-to-read workout charts and stats for every exercise. View trends over time for your reps, weights, 
                        and total volume to see how your strength and endurance are improving. Identify patterns, celebrate personal records, 
                        and make informed decisions to keep your training on track toward new goals.
                     </p>
                  </Box>
               </Box>

            </Box>
            </Box>
         </section>

         <section id='HowItWorks' className='lg:py-32 py-24 relative overflow-hidden z-10'>
            <Box className='absolute inset-0 bg-gradient-to-b from-blue-900/20 to-black' />
            
            <Box className='relative z-10 flex flex-col'>
               <Box className='text-center mb-20'>
                  <span className='px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-semibold backdrop-blur-sm fade-in opacity-0 fade mb-6 inline-block'>
                     📈 How It Works
                  </span>
                  <h2 className='lg:text-[56px] text-[40px] text-white font-bold fade-in opacity-0 fade text-center'>
                     Keep up with your 
                     <br className='max-lg:inline hidden'/> 
                     <span className='lg:ml-3 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>Progress</span>
                  </h2>
                  <p className='lg:text-[20px] text-[16px] text-white/60 mt-4 max-w-2xl mx-auto fade-in opacity-0 fade'>
                     Simple steps to transform your fitness journey
                  </p>
               </Box>
               <Box className='flex flex-col place-items-center fade-in opacity-0 fade'>
               <Box className='relative max-w-6xl mx-auto mb-24'>
                  <Box className='lg:flex-row flex-col-reverse flex items-center gap-12 px-6'>
                     <Box className='relative lg:w-1/2'>
                        <Box className='absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl transform -rotate-3' />
                        <Image
                           placeholder='blur'
                           className='relative rounded-2xl select-none object-cover border-2 border-blue-500/30' 
                           width='450' 
                           height='450' 
                           src={tutorial_1}
                           alt='Creating a custom workout routine screenshot'
                        />
                     </Box>
                     <Box className='lg:w-1/2 flex flex-col'>
                        <Box className='flex items-center mb-6'>
                           <Box className='w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg'>
                              1
                           </Box>
                           <Box className='ml-4 h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-1' />
                        </Box>
                        <h4 className='lg:text-[42px] text-[32px] text-white font-bold mb-4 leading-tight'>
                           Create Your Workout Routine
                        </h4>
                        <p className='lg:text-[20px] text-[18px] text-white/70 leading-relaxed'>
                           Design your perfect workout by creating fully customized workout routines tailored to your fitness level and goals.
                        </p>
                     </Box>
                  </Box>
               </Box>

               <Box className='relative max-w-6xl mx-auto mb-24 fade-in opacity-0 fade'>
                  <Box className='lg:flex-row flex-col flex items-center gap-12 px-6'>
                     <Box className='lg:w-1/2 flex flex-col'>
                        <Box className='flex items-center mb-6'>
                           <Box className='w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg'>
                              2
                           </Box>
                           <Box className='ml-4 h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1' />
                        </Box>
                        <h4 className='lg:text-[42px] text-[32px] text-white font-bold mb-4 leading-tight'>
                           Add Exercises to Your Routine
                        </h4>
                        <p className='lg:text-[20px] text-[18px] text-white/70 leading-relaxed'>
                           Easily add exercises to your routine from our extensive exercise library, ensuring you always have the right moves for your training.
                        </p>
                     </Box>
                     <Box className='relative lg:w-1/2'>
                        <Box className='absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-3xl blur-2xl transform rotate-3' />
                        <Image
                           placeholder='blur'
                           className='relative rounded-2xl select-none object-cover border-2 border-cyan-500/30' 
                           width='450' 
                           height='450' 
                           src={tutorial_2}
                           alt='Adding an exercise from library screenshot'
                        />
                     </Box>
                  </Box>
               </Box>

               <Box className='relative max-w-6xl mx-auto mb-24 fade-in opacity-0 fade'>
                  <Box className='lg:flex-row flex-col-reverse flex items-center gap-12 px-6'>
                     <Box className='relative lg:w-1/2'>
                        <Box className='absolute inset-0 bg-gradient-to-br from-blue-600/20 to-indigo-500/20 rounded-3xl blur-2xl transform -rotate-3' />
                           <Image 
                              placeholder='blur'
                              className='relative rounded-2xl select-none object-cover border-2 border-blue-600/30' 
                              width='450' 
                              height='450' 
                              src={tutorial_3}
                              alt='Logging sets and reps workout screenshot'
                           />
                        </Box>
                        <Box className='lg:w-1/2 flex flex-col'>
                           <Box className='flex items-center mb-6'>
                              <Box className='w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg'>
                                 3
                              </Box>
                              <Box className='ml-4 h-px bg-gradient-to-r from-blue-600/50 to-transparent flex-1' />
                           </Box>
                           <h4 className='lg:text-[42px] text-[32px] text-white font-bold mb-4 leading-tight'>
                              Log Your Workouts
                           </h4>
                           <p className='lg:text-[20px] text-[18px] text-white/70 leading-relaxed'>
                              Effortlessly log each set by recording the weight and reps, and monitor your progress after every workout. 
                              Track each session in your fitness journal to see your improvements over time.
                           </p>
                        </Box>
                     </Box>
                  </Box>
               </Box>
            </Box>
         </section>

         <section id='Reviews' className='lg:py-32 py-24 relative overflow-hidden z-10 bg-black'>
            <Box className='text-center mb-20'>
               <span className='px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-semibold backdrop-blur-sm fade-in opacity-0 fade mb-6 inline-block'>
                  📈 Lovely Users
               </span>
               <h2 className='lg:text-[56px] text-[40px] text-white font-bold fade-in opacity-0 fade text-center'>
                  What our users say about
                  <br className='max-lg:inline hidden'/> 
                  <span className='lg:ml-3 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>Liftsesh</span>
               </h2>
            </Box>
            <Box className='fade fade-in opacity-0'>
               <LogoLoop
                  logos={socialReviews}
                  speed={120}
                  direction="left"
                  logoHeight={48}
                  gap={40}
                  pauseOnHover
                  fadeOut
                  fadeOutColor="black"
                  ariaLabel="Technology partners"
               />
            </Box>
         </section>

         <section id='callToAction' className='lg:py-32 py-24 flex justify-center items-center relative overflow-hidden z-10 bg-black fade-in fade opacity-0 fade'>
            <Box className='lg:w-[1000px] h-[300px] lg:rounded-[50px] w-[90%] rounded-2xl bg-gradient-to-b from-blue-600 to-cyan-700 flex justify-center'>
               <Box className='flex flex-col items-center justify-center p-12'>
                  <h2 className='lg:text-[40px] text-[32px] text-white font-bold mb-4 leading-tight'>
                        Join Liftsesh Today
                  </h2>
                  <p className='lg:text-[20px] text-[18px] text-white/70 text-center'>
                     Start tracking your workouts today and achieve your fitness goals.
                  </p>
                  <Box className='flex flex-col items-center justify-center mt-10'>
                     <a href='/login' className='bg-white font-bold text-black px-20 py-2 rounded-2xl hover:bg-white/80 transition-all duration-300 ease-out'>
                        Get Started
                     </a>
                  </Box>
               </Box>
            </Box>
         </section>

         {/* Footer */}
         <footer className='relative z-10 max-lg:gap-10 lg:flex-row lg:px-20 flex flex-col justify-between px-10 py-12 bg-black pointer-events-auto'>
            <Box className='flex flex-col gap-5'>
               <a href="#about" className='w-fit pointer-events-auto select-none'>
                  <Image width={110} height={50} src={logo} alt="logo image" className='cursor-pointer'/>
               </a>
               <p className='text-white/60'>Track your strength, achieve your best results with Liftsesh, <br/> the free workout tracker for everyone.</p>
            </Box>

            <Box className='flex gap-20'>
               <Box className='flex flex-col gap-3'>
                  <a href="#about" className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'>About</a>
                  <a href="#features" className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'>Features</a>
                  <a href="#HowItWorks" className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'>How It Works</a>
               </Box>
               <Box className='flex flex-col gap-3'>
                  <a 
                     target='_blank'
                     rel="noopener noreferrer"
                     href="https://www.youtube.com/@liftsesh" 
                     className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'
                  >
                     Youtube
                  </a>
                  <a 
                     target='_blank'
                     rel="noopener noreferrer"
                     href="https://www.instagram.com/liftsesh0/" 
                     className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'
                  >
                     Instagram
                  </a>
                  <a 
                     target='_blank'
                     rel="noopener noreferrer"
                     href="https://www.tiktok.com/@liftsesh" 
                     className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'
                  >
                     Tiktok
                  </a>
               </Box>
            </Box>
         </footer>
      </Box>
   </React.Fragment>
  );
};

export default Page;