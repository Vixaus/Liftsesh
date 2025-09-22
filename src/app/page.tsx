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
import { AnimatePresence, motion } from 'framer-motion';
// Components
import LandingNavbar from '../components/LandingNavbar'

const Page = () => {

   const [isScrolling, setIsScrolling] = useState<boolean>(false)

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
            >
               <Box id='about' className='lg:flex-row flex lg:pt-10 flex-col justify-center place-items-center pt-28 px-10 overflow-y-auto scroll-smooth'>
                  <Box className='flex flex-col'>
                     <h1 className='lg:text-[60px] text-[45px] text-white font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent'>Record your workout <br /> seamlessly</h1>
                     <p className='lg:text-[24px] text-[18px] text-white/80 mb-8 leading-relaxed'>The best free workout tracking web application, <br /> 
                        never worry about paying to track your workout again.
                     </p>

                     <Link href='/login'>
                        <Button 
                           variant="contained"
                           type="submit"
                           className="btn-modern"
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

                  <Image priority className='2xl:ml-[150px] lg:ml-2 lg:mt-[190px] mt-[100px]' width='500' height='100' src='/images/demo.svg' alt='demo'></Image>
               </Box>

               <Box id='features' className='max-lg:place-items-center flex flex-col'>
                  <h2 className='lg:text-[50px] lg:pt-[150px] pt-[100px] text-[40px] mx-auto font-bold mb-16 text-white select-none bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent'>Why choose us</h2>
                  <Box className='lg:flex-row lg:gap-5 flex-col flex justify-center gap-10 pb-10'>
                     
                     <Box className='glass p-2 rounded-2xl w-[300px] hover-scale-105 shadow-modern'>
                        <Box className='lg:pb-10 flex flex-col p-5 pt-10 rounded-xl bg-white/5 backdrop-blur-sm
                              hover:bg-white/20 transition-all duration-200'>
                           <QueryBuilderOutlinedIcon sx={{fontSize: 60, color: '#42a5f5'}}/>
                           <h3 className='text-xl font-bold ml-2 mt-5 text-white'>Real time Update</h3>
                           <p className='ml-2 mt-2 text-white/80'>
                           See your workout progress update instantly as you log each set and rep. 
                              No more waiting or manual refreshes - watch your strength gains, volume 
                              progression, and personal records appear in real-time across all your devices. 
                              Stay motivated with live feedback that celebrates every milestone in your fitness journey.
                           </p>
                        </Box>
                     </Box>

                     <Box className='glass p-2 rounded-2xl w-[300px] hover-scale-105 shadow-modern'>
                        <Box className='lg:pb-10 flex flex-col p-5 pt-10 rounded-xl bg-white/10 backdrop-blur-sm
                              hover:bg-white/20 transition-all duration-200'>
                           <EmojiEventsOutlinedIcon sx={{fontSize: 60, color: '#42a5f5'}}/>
                           <h3 className='text-xl font-bold ml-2 mt-5 text-white'>Everything is free</h3>
                           <p className='ml-2 mt-2 text-white/80'>
                              Access our full-featured workout tracking platform without spending a penny. 
                              Log unlimited workouts, track your progress with detailed analytics, browse 
                              our comprehensive exercise library, and join our supportive community - 
                              all completely free. No hidden fees, no premium walls, just pure fitness tracking power.
                           </p>
                        </Box>
                     </Box>

                        <Box className='glass p-2 rounded-2xl w-[300px] hover-scale-105 shadow-modern'>
                           <Box className='lg:pb-10 flex flex-col p-5 pt-10 rounded-xl bg-white/10 backdrop-blur-sm
                                 hover:bg-white/20 transition-all duration-200'>
                              <QueryStatsIcon sx={{fontSize: 60, color: '#42a5f5'}}/>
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
                  <h2 className='lg:text-[50px] text-[40px] text-white mx-auto font-bold select-none mb-16 text-center bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent'>Keep up your <br className='max-lg:inline hidden'/>Progress</h2>
                  <Box className='flex flex-col place-items-center'>
                     <Box className='2xl:w-[50%] lg:flex-row flex-col-reverse flex px-10 p-3 gap-5'>
                        <Image className='rounded-2xl select-none object-cover border-2 border-blue-500/30' width='500' height='100' src='/images/tutorial_1.svg' alt='demo'></Image>
                        <Box className='lg:ml-14 lg:mt-20 flex flex-col'>
                           <h3 className='lg:text-[60px] text-[50px] text-white '>1</h3>
                           <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Create your own routine</h4>
                           <p className='lg:text-[20px] text-[18px] text-white/50'>
                              Design your perfect workout by creating fully customized routines, tailored to your fitness level and goals.
                           </p>
                        </Box>
                     </Box>

                     <Box className='2xl:w-[50%]  lg:flex-row flex-col flex px-10 p-3 gap-5'>
                        <Box className='lg:mr-10 lg:mt-20 flex flex-col'>
                           <h3 className='lg:text-[60px] text-[50px] text-white'>2</h3>
                           <h4 className='lg:text-[40px] text-[35px] text-white mb-2'>Add an exercise</h4>
                           <p className='lg:text-[20px] text-[18px] text-white/50'>
                              Easily add any exercise to your routine from our extensive library, so you always have the right moves for your training.
                           </p>
                        </Box>
                        <Image className='rounded-2xl select-none object-cover border-2 border-blue-500/30' width='500' height='100' src='/images/tutorial_2.svg' alt='demo'></Image>
                     </Box>

                     <Box className='2xl:w-[50%]  lg:flex-row flex-col-reverse flex px-10 p-3 gap-5'>
                        <Image className='rounded-2xl select-none object-cover border-2 border-blue-500/30' width='500' height='100' src='/images/tutorial_3.svg' alt='demo'></Image>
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
               <Box component='footer' className='max-lg:gap-10 lg:flex-row lg:px-20 flex flex-col justify-between px-10 py-12 select-none bg-zinc-900'>
                  <Box className='flex flex-col gap-5'>
                     <a href="#home">
                        <Image width={110} height={50} src="/images/logo.svg" alt="logo image" className='cursor-pointer'/>
                     </a>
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