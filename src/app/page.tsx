'use client'
// React
import { useEffect, useState } from 'react';
// Next
import Image from 'next/image';
import Link from 'next/link';
// Mui
import { Box } from '@mui/material'
import Button from '@mui/material/Button'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
// Framer motion
// import { AnimatePresence, motion } from 'framer-motion';
// Components
import LandingNavbar from '../components/LandingNavbar'

const Page = () => {

   const [isScrolling, setIsScrolling] = useState<boolean>(false)

   useEffect(() => {
      const handleScroll = () => {
         const container = document.querySelector('.w-full.h-screen.custom-scrollbar');
         if (container) {
            const scrollTop = container.scrollTop;
            setIsScrolling(scrollTop > 0);
            console.log('Container scroll:', scrollTop);
         }
      }
   
      const container = document.querySelector('.w-full.h-screen.custom-scrollbar');
      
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
         threshold: 0.1,
         rootMargin: '0px 0px -50px 0px'
      })

      const element = document.querySelectorAll<HTMLElement>('.fade')

      element.forEach((el) => {
         observer.observe(el)
      })

      return () => observer.disconnect();
   }, [])

  return (
    <>
    <LandingNavbar isScrolling={isScrolling} home={true}/>
       <Box className='w-full h-screen bg-gray-900 overflow-auto custom-scrollbar scroll-smooth'>
         <Box id='about' className='lg:flex-row flex lg:pt-10 flex-col justify-center place-items-center pt-28 px-10'>
            <Box className='flex flex-col'>
               <h1 className='lg:text-[45px] text-[30px] text-white font-bold fade-in opacity-0 fade'>Workouts Made Simple <br /> <span className='text-blue-400/80'> with our free workout tracker</span></h1>
               <p className='lg:text-[24px] text-[18px] text-white/80 mb-8 leading-relaxed fade-in opacity-0 fade'>The best free workout tracking web application, <br /> 
                  never worry about paying to track your workout again.
               </p>

               <Link href='/login'>
                  <Button 
                     variant="contained"
                     type="submit"
                     className="btn-modern fade-in opacity-0 fade"
                     sx={{
                        fontSize: '18px',
                        width: {
                           xs: '280px',
                           lg: '300px'
                        },
                        background: 'linear-gradient(135deg, #42a5f5 0%, #1976d2 100%)',
                        color: 'white',
                        borderRadius: '0.75rem',
                        px: '1.5rem',
                        py: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'none',
                        boxShadow: '0 4px 15px rgba(66, 165, 245, 0.4)',
                        transition: 'all 0.3s ease-out',
                        '&:hover': {
                           background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                           transform: 'translateY(-2px)',
                           boxShadow: '0 8px 25px rgba(66, 165, 245, 0.6)',
                        },
                        '&:active': {
                           transform: 'translateY(0)',
                        }
                     }}
                     >
                        <span>
                           Start Today
                        </span>
                  </Button>
               </Link>
   
            </Box>
            
            <Image 
               priority 
               className='2xl:ml-[150px] lg:mt-[190px] mt-[100px] fade-in fade opacity-0 hover:scale-110 hover:brightness-125' 
               width='500' 
               height='500' 
               src='/images/demo.svg'
               alt='demo'
            />
         </Box>

         <Box id='features' className='max-lg:place-items-center flex flex-col'>
            <h2 className='lg:text-[50px] lg:pt-[150px] pt-[100px] text-[40px] mx-auto font-bold mb-16 text-white select-none fade-in opacity-0 fade'>Why choose us</h2>
            <Box className='lg:flex-row lg:gap-5 flex-col flex justify-center gap-10 pb-10 fade-in opacity-0 fade'>
               
               <Box className='2xl:w-[350px] glass-blue p-2 rounded-2xl w-[300px] hover-scale-105 shadow-modern'>
                  <Box className='lg:pb-10 flex flex-col p-5 pt-10 rounded-xl glass-dark backdrop-blur-sm
                        hover:bg-white/5 transition-all duration-200'>
                     <QueryBuilderOutlinedIcon sx={{fontSize: 60, color: 'white'}}/>
                     <h3 className='text-xl font-bold ml-2 mt-5 text-white'>Real time Update</h3>
                     <p className='ml-2 mt-2 text-white/80'>
                     See your workout progress update instantly as you log each set and rep. 
                        No more waiting or manual refreshes - watch your strength gains, volume 
                        progression, and personal records appear in real-time across all your devices. 
                        Stay motivated with live feedback that celebrates every milestone in your fitness journey.
                     </p>
                  </Box>
               </Box>

               <Box className='2xl:w-[350px] glass-blue p-2 rounded-2xl w-[300px] hover-scale-105 shadow-modern'>
                  <Box className='lg:pb-10 flex flex-col p-5 pt-10 rounded-xl glass-dark backdrop-blur-sm
                        hover:bg-white/5 transition-all duration-200'>
                     <EmojiEventsOutlinedIcon sx={{fontSize: 60, color: 'white'}}/>
                     <h3 className='text-xl font-bold ml-2 mt-5 text-white'>Everything is free</h3>
                     <p className='ml-2 mt-2 text-white/80'>
                        Access our full-featured workout tracking platform without spending a penny. 
                        Log unlimited workouts, track your progress with detailed analytics, browse 
                        our comprehensive exercise library, and join our supportive community - 
                        all completely free. No hidden fees, no premium walls, just pure fitness tracking power.
                     </p>
                  </Box>
               </Box>

                  <Box className='2xl:w-[350px] glass-blue p-2 rounded-2xl w-[300px] hover-scale-105 shadow-modern'>
                     <Box className='lg:pb-10 flex flex-col p-5 pt-10 rounded-xl glass-dark backdrop-blur-sm
                           hover:bg-white/5 transition-all duration-200'>
                        <QueryStatsIcon sx={{fontSize: 60, color: 'white'}}/>
                        <h3 className='text-xl font-bold ml-2 mt-5 text-white'>Analytics</h3>
                        <p className='ml-2 mt-2 text-white/80'>
                           Understand your progress with detailed, easy-to-read charts for every exercise. 
                           View Reps & Weight and Volume trends over time to see how your strength and endurance are improving. Identify patterns, 
                           celebrate milestones, and make informed decisions to keep your training on track and moving forward.
                           <br /> <br />
                        </p>
                     </Box>
                  </Box>

            </Box>
         </Box>

         <Box id='tutorial' className='lg:pt-[150px] pt-[100px] pb-[100px] flex flex-col'>
            <h2 className='lg:text-[50px] text-[40px] text-white mx-auto font-bold select-none mb-16 text-center fade-in opacity-0 fade'>Keep up your <br className='max-lg:inline hidden'/>Progress</h2>
            <Box className='flex flex-col place-items-center fade-in opacity-0 fade'>
               <Box className='2xl:w-[50%] lg:flex-row flex-col-reverse flex px-10 p-3 gap-5'>
                  <Image 
                     className='rounded-2xl select-none object-cover border-2 border-blue-500/30 fade-in hover:scale-105 hover:shadow-glow' 
                     width='500' 
                     height='100' 
                     src='/images/tutorial_1.svg' 
                     alt='tutorial_1'>
                  </Image>
                  <Box className='lg:ml-14 lg:mt-20 flex flex-col'>
                     <h3 className='lg:text-[60px] text-[50px] text-white '>1</h3>
                     <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Create your own routine</h4>
                     <p className='lg:text-[20px] text-[18px] text-white/50'>
                        Design your perfect workout by creating fully customized routines, tailored to your fitness level and goals.
                     </p>
                  </Box>
               </Box>

               <Box className='2xl:w-[50%]  lg:flex-row flex-col flex px-10 p-3 gap-5 fade-in opacity-0 fade'>
                  <Box className='lg:mr-10 lg:mt-20 flex flex-col'>
                     <h3 className='lg:text-[60px] text-[50px] text-white'>2</h3>
                     <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Add an exercise</h4>
                     <p className='lg:text-[20px] text-[18px] text-white/50'>
                        Easily add any exercise to your routine from our extensive library, so you always have the right moves for your training.
                     </p>
                  </Box>
                  <Image 
                     className='rounded-2xl select-none object-cover border-2 border-blue-500/30 fade-in hover:scale-105 hover:shadow-glow' 
                     width='500' 
                     height='100' 
                     src='/images/tutorial_2.svg' 
                     alt='tutorial_2'>
                  </Image>
               </Box>

               <Box className='2xl:w-[50%]  lg:flex-row flex-col-reverse flex px-10 p-3 gap-5 fade-in opacity-0 fade'>
                  <Image 
                     className='rounded-2xl select-none object-cover border-2 border-blue-500/30 fade-in hover:scale-105 hover:shadow-glow' 
                     width='500' 
                     height='100' 
                     src='/images/tutorial_3.svg' 
                     alt='tutorial_3'>
                  </Image>
                  <Box className='lg:ml-14 lg:mt-20 flex flex-col'>
                     <h3 className='lg:text-[60px] text-[50px] text-white'>3</h3>
                     <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Record your exercise</h4>
                     <p className='lg:text-[20px] text-[18px] text-white/50'>
                        Effortlessly log each set, track your weight and reps, and monitor your progress every time you work out.
                     </p>
                  </Box>
               </Box>
            </Box>
         </Box>

         {/* Footer */}
         <Box component='footer' className='max-lg:gap-10 lg:flex-row lg:px-20 flex flex-col justify-between px-10 py-12 bg-zinc-900 select-none'>
            <Box className='flex flex-col gap-5'>
               <a href="#home">
                  <Image width={110} height={50} src="/images/logo.svg" alt="logo image" className='cursor-pointer'/>
               </a>
               <p className='text-white/60'>Track your strength. Achieve your best. <br /> The free workout tracker for everyone.</p>
            </Box>

            <Box className='flex gap-20 cursor-pointer'>
               <Box className='flex flex-col gap-3'>
                  <a href="#about" className='text-white/60 hover:text-white transition-colors cursor-pointer'>About</a>
                  <a href="#features" className='text-white/60 hover:text-white transition-colors cursor-pointer'>Features</a>
                  <a href="#tutorial" className='text-white/60 hover:text-white transition-colors cursor-pointer'>Tutorial</a>
               </Box>
               <Box className='flex flex-col gap-3'>
                  <a 
                     target='_blank' 
                     rel="noopener noreferrer" 
                     href="https://www.youtube.com/@liftsesh" 
                     className='text-white/60 hover:text-white transition-colors cursor-pointer'
                  >
                     Youtube
                  </a>
                  <a 
                     target='_blank' 
                     rel="noopener noreferrer" 
                     href="https://www.instagram.com/liftsesh0/" 
                     className='text-white/60 hover:text-white transition-colors cursor-pointer'
                  >
                     Instagram
                  </a>
                  <a 
                     target='_blank' 
                     rel="noopener noreferrer" 
                     href="https://www.tiktok.com/@liftsesh" 
                     className='text-white/60 hover:text-white transition-colors cursor-pointer'
                  >
                     Tiktok
                  </a>
               </Box>
            </Box>
         </Box>
      </Box>
   </>
  )
}

export default Page