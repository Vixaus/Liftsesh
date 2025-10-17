'use client'
// React
import React, { useEffect, useState } from 'react';
// Next
import Image from 'next/image';
import Link from 'next/link';
import demo from '@/public/images/demo.svg'
import tutorial_1 from '@/public/images/tutorial_1.svg'
import tutorial_2 from '@/public/images/tutorial_2.svg'
import tutorial_3 from '@/public/images/tutorial_3.svg'
import logo from '@/public/images/logo.svg'
// Mui
import { Box } from '@mui/material'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
// Components
import LandingNavbar from '../components/Navbar/LandingNavbar'
// React Bits
import DarkVeil from '../components/ReactBits/DarkVeil';
import LogoLoop from '../components/ReactBits/LogoLoop';
import SplitText from '../components/ReactBits/SplitText'
// Motion
import { motion } from 'framer-motion'

const Page = () => {

   const [isScrolling, setIsScrolling] = useState<boolean>(false)

   const socialReviews = [
      { node: <div className='w-[400px] h-[200px] bg-white'/>, title: "React", href: "https://react.dev" },
      { node: <div className='w-[400px] h-[200px] bg-white'/>, title: "Next.js", href: "https://nextjs.org" },
      { node: <div className='w-[400px] h-[200px] bg-white'/>, title: "TypeScript", href: "https://www.typescriptlang.org" },
      { node: <div className='w-[400px] h-[200px] bg-white'/>, title: "Tailwind CSS", href: "https://tailwindcss.com" },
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

      const element = document.querySelectorAll<HTMLElement>('.fade')

      element.forEach((el) => {
         observer.observe(el)
      })

      return () => observer.disconnect();
   }, [])

  return (
    <React.Fragment>
      <div className="relative z-20">
        <LandingNavbar isScrolling={isScrolling} home={true}/>
      </div>
        <Box className='w-screen h-screen overflow-y-auto custom-scrollbar scroll-smooth relative bg-black'>
            <Box id='about' className='min-h-screen min-w-screen flex items-center justify-center relative overflow-hidden z-10'>
               <div className="absolute inset-0 z-0 h-full w-full">
                  <DarkVeil hueShift={30} speed={1} onLoad={() => {}}/>
               </div>
               <Box className='lg:flex-row flex 2xl:gap-16 flex-col justify-center items-center relative z-10 px-6 2xl:px-16 py-28'>
                  <Box className='flex flex-col max-w-2xl'>
                     <Box className='mb-6'>
                        <span className='px-4 py-2 rounded-full bg-blue-900/90 border border-blue-500/30 text-blue-200 text-sm font-semibold backdrop-blur-sm fade-in opacity-0 fade'>
                           ✨ 100% Free
                        </span>
                     </Box>
                     <h1 className='2xl:text-[60px] text-[40px] text-white font-bold leading-tight mb-6 fade-in opacity-0 fade'>
                        <SplitText
                           text="Track Your Workouts"
                           delay={100}
                           duration={0.3}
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
                           delay={100}
                           duration={0.6}
                           ease="power3.out"
                           splitType="chars"
                           from={{ opacity: 0, y: 40 }}
                           to={{ opacity: 1, y: 0 }}
                           threshold={0.1}
                           rootMargin="-100px"
                           textAlign="center"
                           onLetterAnimationComplete={() => {}}
                        />
                     </h1>
                     <span className='2xl:text-xl text-lg text-white/80 mb-10 leading-relaxed fade-in opacity-0 fade'>
                        <SplitText
                           text=" Liftsesh is the best free workout tracker app to log your workouts and track your progress so you can reach your fitness goals.
                           No paywalls or subscriptions. Just powerful workout logging at no cost."
                           delay={5}
                           duration={0.3}
                           ease="power3.out"
                           splitType="chars"
                           from={{ opacity: 0, y: 40 }}
                           to={{ opacity: 1, y: 0 }}
                           threshold={0.1}
                           rootMargin="-100px"
                           textAlign="left"
                           onLetterAnimationComplete={() => {}}
                        />
                     <br className='hidden lg:block' />
                     
                     </span>

                     <Link href='/login' className='w-fit fade-in opacity-0 fade'>
                        <button 
                           className="group w-[280px] lg:w-[320px] h-14 text-lg font-semibold text-white rounded-2xl border border-white/10 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_48px_rgba(59,130,246,0.4)] hover:border-white/20 active:translate-y-0"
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
               
                  <Box className='relative 2xl:ml-16 mt-16 lg:mt-0 select-none'>
                     <Box className='fade-in fade opacity-0 absolute inset-0 bg-gradient-to-br from-blue-700/20 to-cyan-800/20 rounded-3xl blur-2xl transform rotate-6 ' />
                        <motion.div
                           key={demo.src}
                           initial={{ opacity: 0, y: 50 }}
                           animate={{ opacity: 1, y: 0 }}
                           transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
                        >
                           <Image 
                              priority
                              className='relative hover-scale-110 hover:brightness-125 rounded-2xl transition-all duration-300 ease-out'  
                              width='500' 
                              height='500' 
                              src={demo}
                              alt='Liftsesh workout log interface demo'
                              placeholder="blur"
                              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                           />
                        </motion.div>
                     </Box>
               </Box>
            </Box>

         <Box id='features' className='relative pt-24 lg:py-32 overflow-hidden z-10 bg-gradient-to-b from-black to-blue-900/20'>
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
         </Box>

         <Box id='HowItWorks' className='relative pt-24 lg:pt-32 overflow-hidden z-10'>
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
                           className='relative rounded-2xl select-none object-cover border-2 border-blue-500/30 hover-scale-105 hover:shadow-glow shadow-2xl' 
                           width='500' 
                           height='500' 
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
                           className='relative rounded-2xl select-none object-cover border-2 border-cyan-500/30 hover-scale-105 hover:shadow-glow shadow-2xl' 
                           width='500' 
                           height='500' 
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
                           className='relative rounded-2xl select-none object-cover border-2 border-blue-600/30 hover-scale-105 hover:shadow-glow shadow-2xl' 
                           width='500' 
                           height='500' 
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
      </Box>

      <Box id='Reviews' className='relative pt-24 lg:pt-32 overflow-hidden z-10 py-96 bg-black'>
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
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
            />
         </Box>
      </Box>
         {/* Footer */}
         <footer className='relative z-10 max-lg:gap-10 lg:flex-row lg:px-20 flex flex-col justify-between px-10 py-12 bg-black pointer-events-auto'>
            <div className='flex flex-col gap-5'>
               <a href="#about" className='w-fit pointer-events-auto select-none'>
                  <Image width={110} height={50} src={logo} alt="logo image" className='cursor-pointer'/>
               </a>
               <p className='text-white/60'>Track your strength, achieve your best results with Liftsesh, <br/> the free workout tracker for everyone.</p>
            </div>

            <div className='flex gap-20'>
               <div className='flex flex-col gap-3'>
                  <a href="#about" className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'>About</a>
                  <a href="#features" className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'>Features</a>
                  <a href="#HowItWorks" className='text-white/60 hover:text-white transition-colors cursor-pointer w-fit pointer-events-auto'>How It Works</a>
               </div>
               <div className='flex flex-col gap-3'>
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
               </div>
            </div>
         </footer>
      </Box>
   </React.Fragment>
  );
};

export default Page;