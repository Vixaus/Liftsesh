'use client'
// React
import { useEffect, useState } from 'react';
// Next
import Image from 'next/image';
// Mui
import { Box } from '@mui/material'
import { lightBlue } from '@mui/material/colors';
import Button from '@mui/material/Button'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
// Framer motion
import { AnimatePresence, motion } from 'framer-motion';
// Components
import LandingNavbar from './components/LandingNavbar'
// Lib
import { hoverMui } from './lib/hoverMui'

const Page = () => {

   const [isScrolling, setIsScrolling] = useState<boolean>(false)

   
   const container = {
      hidden: { opacity: 0 },
         show: {
         opacity: 1,
         transition: {
            // กำหนด staggerChildren
            staggerChildren: 0.12,    // หน่วงลูกแต่ละตัวห่างกัน 0.12 วินาที
            delayChildren: 0.2       // หน่วงก่อนเริ่ม animate ลูกอันแรก 0.2 วินาที (optional)
         }
      }
   };

   const child = {
      hidden: { opacity: 0, y: 50 },
      show: { opacity: 1, y: 0 }
   };

   useEffect(() => {
   
   const handleScroll = () => {
      setIsScrolling(window.scrollY > 0)
   }

   window.addEventListener("scroll", handleScroll)
   handleScroll()

   return () => {
      window.removeEventListener("scroll", handleScroll)
   }
   }, [])

  return (
    <>
    <LandingNavbar isScrolling={isScrolling} home={true}/>
      <Box className='w-full min-h-screen bg-gray-900'>
         <AnimatePresence>
            <motion.section
               layout
               key='page'
               initial={{ y: -100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: 0, opacity: 0 }}
               transition={{ duration: 0.5 }}
               className='will-change-transform'
            >
               <Box id='home' className='lg:flex-row flex lg:pt-10 flex-col justify-center place-items-center pt-28 px-10 bg-gradient-to-b from-gray-900 to-gray-700 overflow-y-auto scroll-smooth'>
                  <Box className='flex flex-col'>
                     <h1 className='lg:text-[60px] text-[45px] text-white font-semibold'>Record your workout <br /> seamlessy</h1>
                     <p className='lg:text-[24px] text-[18px] text-white/80  mb-5'>The best free workout tracking web application, <br /> 
                        never worried about paying to track your workout again.</p>
                     <Button 
                        variant="contained"
                        type="submit"
                        sx={{
                           fontSize: '18px',
                           width: {
                              xs: '280px',
                              lg: '300px'
                           },
                           backgroundColor: lightBlue[700],
                           color: 'white',
                           borderRadius: '0.5rem',
                           px: '1rem',
                           py: '0.4rem',
                           ...hoverMui(lightBlue[800], lightBlue[900])
                        }}
                        >
                           Start Today
                     </Button>
                  </Box>

                  <Image priority className='2xl:ml-[150px] lg:ml-2 lg:mt-[190px] mt-[100px] will-change-transform' width='500' height='100' src='/images/demo.svg' alt='demo'></Image>
                 
               </Box>

               <Box id='features' className='max-lg:place-items-center flex flex-col bg-gradient-to-b from-gray-700 to-gray-900 '>
                  <h2 className='lg:text-[50px] lg:pt-[150px] pt-[100px] text-[40px] mx-auto font-semibold mb-16 text-white select-none'>Why choose us</h2>
                  <Box className='lg:flex-row lg:gap-5 flex-col flex justify-center gap-10 pb-10'>
                     <Box className='flex flex-col shadow-lg shadow-white p-10 w-[300px] bg-white/90 rounded-lg
                                 hover:bg-white hover-scale-105'>
                        <QueryBuilderOutlinedIcon sx={{fontSize: 60}}/>
                        <h3 className='text-xl font-semibold ml-2 mt-5'>Real time Update</h3>
                        <p className='ml-2 mt-2 text-black/80'>
                        See your workout progress update instantly as you log each set and rep. 
                           No more waiting or manual refreshes - watch your strength gains, volume 
                           progression, and personal records appear in real-time across all your devices. 
                           Stay motivated with live feedback that celebrates every milestone in your fitness journey.
                        </p>
                     </Box>
                     <Box className='flex flex-col shadow-lg shadow-white p-10 w-[300px] bg-white/90 rounded-lg
                                 hover:bg-white hover-scale-105'>
                        <EmojiEventsOutlinedIcon sx={{fontSize: 60}}/>
                        <h3 className='font-semibold ml-2 mt-5 text-xl'>Everything is free</h3>
                        <p  className='ml-2 mt-2 text-black/80'>
                           Access our full-featured workout tracking platform without spending a penny. 
                           Log unlimited workouts, track your progress with detailed analytics, browse 
                           our comprehensive exercise library, and join our supportive community - 
                           all completely free. No hidden fees, no premium walls, just pure fitness tracking power.
                        </p>
                     </Box>
                     <Box className='flex flex-col shadow-lg shadow-white p-10 w-[300px] bg-white/90 rounded-lg
                                 hover:bg-white hover-scale-105'>
                        <ThumbUpAltOutlinedIcon sx={{fontSize: 60}}/>
                        <h3 className='font-semibold mt-5 text-xl'>Easy to use</h3>
                        <p  className='mt-2 text-black/80'>
                           Start tracking your workouts in seconds with our beautifully simple interface. 
                           Designed for real gym-goers, every feature is just a tap away. Log exercises 
                           faster than writing in a notebook, navigate effortlessly between workouts, 
                           and focus on what matters most - crushing your fitness goals.
                        </p>
                     </Box>
                  </Box>
               </Box>

               <Box id='tutorial' className='lg:pt-[150px] pt-[100px] flex flex-col'>
                  <h2 className='lg:text-[50px] text-[40px] text-white mx-auto  font-semibold select-none mb-16 text-center'>Keep up your <br className='max-lg:inline hidden'/>Progress</h2>
                  <Box className='flex flex-col place-items-center'>
                     <Box className='2xl:w-[50%] lg:flex-row flex-col-reverse flex p-10 gap-5'>
                        <Image className='bg-white rounded-xl select-none' width='500' height='100' src='/images/demo.svg' alt='demo'></Image>
                        <Box className='lg:ml-20 lg:mt-20 flex flex-col'>
                           <h3 className='lg:text-[60px] text-[50px] text-white '>1</h3>
                           <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Create your own routine</h4>
                           <p className='lg:text-[20px] text-[18px] text-white/50'>
                              Design your perfect workout by creating fully customized routines, tailored to your fitness level and goals.
                           </p>
                        </Box>
                     </Box>

                     <Box className='2xl:w-[50%]  lg:flex-row flex-col flex p-10 gap-5'>
                        <Box className='lg:mr-20 lg:mt-20 flex flex-col'>
                           <h3 className='lg:text-[60px] text-[50px] text-white'>2</h3>
                           <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Add an exercise</h4>
                           <p className='lg:text-[20px] text-[18px] text-white/50'>
                              Easily add any exercise to your routine from our extensive library, so you always have the right moves for your training.
                           </p>
                        </Box>
                        <Image className='bg-white rounded-xl select-none' width='500' height='100' src='/images/demo.svg' alt='demo'></Image>
                     </Box>

                     <Box className='2xl:w-[50%]  lg:flex-row flex-col-reverse flex p-10 gap-5'>
                        <Image className='bg-white rounded-xl select-none' width='500' height='100' src='/images/demo.svg' alt='demo'></Image>
                        <Box className='lg:ml-20 lg:mt-20 flex flex-col '>
                           <h3 className='lg:text-[60px] text-[50px] text-white'>3</h3>
                           <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Record your exercise</h4>
                           <p className='lg:text-[20px] text-[18px] text-white/50'>
                              Effortlessly log each set, track your weight and reps, and monitor your progress every time you work out.
                           </p>
                        </Box>
                     </Box>
                  </Box>
               </Box>

               <Box component='footer' className='max-lg:gap-10 lg:flex-row lg:px-20 flex flex-col justify-between px-10 py-12 select-none bg-zinc-900'>
                  <Box className='flex flex-col gap-5'>
                     <Image width={110} height={50} src="/images/logo.svg" alt="logo image" className='cursor-pointer'/>
                     <p className='text-white/60'>Track your strength. Achieve your best. <br /> The free workout tracker for everyone.</p>
                  </Box>

                  <Box className='flex gap-20 cursor-pointer'>
                     <Box className='flex flex-col gap-3'>
                        <a href="#home"><span className='text-white/60'>Home</span></a>
                        <a href="#features"><span className='text-white/60'>Features</span></a>
                        <a href="#tutorial"><span className='text-white/60'>Tutorial</span></a>
                     </Box>
                     <Box className='flex flex-col gap-3'>
                        <span className='text-white/60'>Youtube</span>
                        <span className='text-white/60'>Instagram</span>
                        <span className='text-white/60'>Twitter</span>
                     </Box>
                  </Box>
               </Box>

            </motion.section>
         </AnimatePresence>
      </Box>
   </>
  )
}

export default Page