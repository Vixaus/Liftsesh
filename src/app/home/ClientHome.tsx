'use client'
// React
import { useEffect, useRef, useState } from 'react'
// Next
import Image from 'next/image';
// Framer Motion
import { AnimatePresence, motion, useInView } from 'framer-motion'
// Mui
import { Box, CircularProgress, Skeleton} from '@mui/material'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
// Components
import NavBar from '../../components/NavBar'
import WorkoutList from '../../components/WorkoutList'
// Hooks
import { upsert } from '../action/supabaseAction';
import { useAuthListener } from '../hooks/useAuthListener';
//Lib
import { useFetchData, useFetchUserProfile, useFetchStreak } from '../hooks/useFetchData';
// React Query
import { useQueryClient } from '@tanstack/react-query';

const title = 'md:text-[2rem] md:-top-5 md:-translate-y-5 absolute -top-4 -translate-y-4 ml-1 text-xl font-bold'

interface checkRoutine{
  id: number
  routine_name: string
}

interface userData {
  username: string
  userEmail: string
}

interface checkStreak {
  currentStreak: number
  restDay: number
}

interface AdItem {
  id: number
  title: string
  description: string
  description2: string
  icon: React.ReactNode
  gradient: string
  action: string
}

const Page = ({ currentUserId, currentUserEmail, imageUrl }: any) => {

   const [username, setUsername] = useState<string>('')
   const [streakProgress, setStreakProgress] = useState<number>(0)
   const queryClient = useQueryClient()

   // ads mock data
   const adsData: AdItem[] = [
      {
         id: 1,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "liftsesh0@gmail.com",
         icon: <FitnessCenterIcon sx={{ fontSize: {xs: 26, md: 45}, color: 'white' }} />,
         gradient: "from-blue-900 to-purple-800",
         action: "Buy Now"
      },
      {
         id: 2,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "liftsesh0@gmail.com",
         icon: <RestaurantIcon sx={{ fontSize: {xs: 26, md: 45}, color: 'white' }} />,
         gradient: "from-green-800 to-blue-900",
         action: "Buy Now"
      },
      {
         id: 3,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "liftsesh0@gmail.com",
         icon: <ShoppingCartIcon sx={{ fontSize: {xs: 26, md: 45}, color: 'white' }} />,
         gradient: "from-gray-800 to-purple-900",
         action: "Buy now"
      }
   ]
   
   // Fetch Data With Inifinite Scroll
   const { data: routineList, 
      isLoading: isLoadingRoutine, 
      fetchNextPage, 
      hasNextPage, 
      isFetchingNextPage,
   } = useFetchData<checkRoutine>({table: 'routine', eqTo: 'user_id', eq: currentUserId})


   const bottomRef = useRef<HTMLDivElement | null>(null)
   const inView = useInView(bottomRef, { margin: '0px', amount: 0.5 })

   useEffect(() => {
      if (inView && hasNextPage && !isFetchingNextPage) {
         fetchNextPage()
      }
   }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

   const { data: userData, 
            isLoading: isLoadingUser 
         } = useFetchUserProfile<userData>({currentUserId})
         
  {/*Create user profile for new user */}
   useEffect(()=>{ 
      if(!userData) return
      if(!userData.userEmail && routineList.length === 0){
         upsert('user_profile', {username: currentUserEmail.split("@")[0], user_id: currentUserId, email: currentUserEmail}, 'user_id')
         upsert('user_setting', {user_id: currentUserId, unit_measure: 'kg'}, 'user_id')
         upsert('routine', {routine_name: 'My First Routine', user_id: currentUserId}, 'routine_name')
         queryClient.invalidateQueries({ queryKey: ['routine', currentUserId] })
      }
      setUsername(userData?.username || currentUserEmail.split("@")[0])
   }, [ userData, currentUserEmail, currentUserId, queryClient, routineList ])

   const { data: streakData  } = useFetchStreak<checkStreak>()

   // คำนวณ progress percentage
   useEffect(() => {
      if(!streakData) {
         setStreakProgress(0)
         return
      }

      const currentStreak = streakData.currentStreak || 0
      const restDay = streakData.restDay || 0
      const targetDays = 7 - restDay
      
      if (targetDays <= 0) {
         setStreakProgress(0)
         return
      }

      const progress = Math.min((currentStreak / targetDays) * 100, 100)
      setStreakProgress(progress)
   }, [streakData])


   useAuthListener()

  if (isLoadingUser && isLoadingRoutine) {

    return (
      <>
        <NavBar/>
        <AnimatePresence>
          <motion.div
            className='md:ml-[75px] md:py-2 md:h-[calc(100vh-70px)] h-[calc(100vh-130px)] px-3
                     text-white select-none'
            key='loading'
            initial={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 1}}
          >

            <Box className='flex place-items-center gap-5 pt-10 px-5
                           md:pt-[50px] md:px-5 md:pb-16 pb-16 md:gap-10'>
               <Skeleton variant='circular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 100, md: 150}, height: {xs: 100, md: 150} }} />
               <Box className='md:flex-row md:gap-10 flex flex-col gap-3'>
                  <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 150, md: 250}, height: {xs: 40, md: 70} }} />
                  <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 100, md: 200}, height: {xs: 40, md: 70} }} />
               </Box>
            </Box>

            <Box className='h-[calc(100vh-280px)] text-white grid grid-cols-2 grid-rows-10 px-3 gap-3
                           sm:px-4 sm:gap-4 md:px-5 md:gap-6 md:pb-5 pb-2'>
                <Skeleton variant='rectangular' 
                   sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 2',
                      gridRow: 'span 6',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%'
                   }}
                />
                <Skeleton variant='rectangular' 
                   sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 1',
                      gridRow: 'span 4',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%'
                   }}
                />
                <Skeleton variant='rectangular' 
                   sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 1',
                      gridRow: 'span 4',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%'
                   }}
                />
            </Box>
          </motion.div>
        </AnimatePresence>
      </>
    )
  }
  
   return (
      <>
      <NavBar/>
      <AnimatePresence initial={false}>
         <motion.div  
            className='md:ml-[75px] select-none'
            key='page'
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1, transition: { duration: 0.3, delay: 0.2 } }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
         >

            <Box className='flex place-items-center gap-5 pt-10 px-5
                           md:pt-[50px] md:px-5 md:pb-16 pb-16 md:gap-10'>
               <Box className='rounded-[50%] bg-gradient-to-r from-primary-200 to-secondary-100 p-1'>
               <Image 
                  priority
                  width='150' 
                  height='150' 
                  className='md:size-[150px] size-[100px] rounded-[50%] z-10 object-cover shadow-modern' 
                  src={imageUrl} 
                  alt="pfp"
               />
               </Box>
               
               <Box className='md:flex-row md:gap-5 md:text-[2.5rem] text-white text-2xl flex flex-col gap-1 place-items-center'>
                  <span className='font-semibold text-white/80'>Welcome Back</span>
                  <span className={`md:text-5xl font-bold bg-gradient-to-r from-primary-200 to-secondary-100 bg-clip-text text-transparent ${username.length >= 12 ? 'text-xl' : 'text-2xl'}`}>{username}</span>
               </Box>
            </Box>


            <Box className='h-[calc(100vh-280px)] text-white grid grid-cols-2 grid-rows-10 px-3 gap-3
                           sm:px-4 sm:gap-4 md:px-5 md:gap-6 md:pb-5 pb-2'>
            <Box className='md:mb-10 relative bg-gradient-to-bl from-blue-900 to-slate-900 col-span-2 row-span-6 rounded-2xl mb-8 flex flex-col shadow-modern'>
               <h1 className={`${title} text-white font-bold`}>Routine Preview</h1>

               <Box className='w-full h-full mx-auto overflow-y-auto scrollbar-hide p-4 mb-5'>
                  <AnimatePresence>
                     {routineList?.map((list) => (
                        <motion.div
                           key={list.id}
                           initial={{ opacity: 0, y: -10 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: 10 }}
                           transition={{ duration: 0.25 }}
                        >
                           <WorkoutList key={list.id} title={list.routine_name} page={0}
                           />
                        </motion.div>
                     ))}
                  </AnimatePresence>
                  <Box ref={bottomRef} className='flex justify-center'>
                     {isFetchingNextPage && <CircularProgress size={50} />}
                  </Box>
               </Box>
            </Box>

               <Box className='flex flex-col bg-gradient-to-br from-rose-900 to-slate-800 col-span-1 row-span-4 rounded-2xl shadow-modern relative'>
                  <h2 className={`${title} text-white font-bold`}>Streak</h2>

                  <Box className='flex flex-col w-full h-full justify-center place-items-center p-2 sm:p-3 md:p-4'>
                  {/* Streak Counter */}
                  <motion.div
                     className='relative mb-2 sm:mb-3 md:mb-4'
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                     <Box className='flex flex-row relative justify-center items-center'>
                        <motion.div
                           className='rounded-full bg-gradient-to-r from-orange-400/20 to-red-500/20 blur-xl'
                           animate={{ 
                              scale: [1, 1.2, 1],
                              opacity: [0.3, 0.6, 0.3]
                           }}
                           transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                           }}
                        />
                        <LocalFireDepartmentIcon 
                           sx={{ 
                              fontSize: { xs: 30, sm: 36, md: 56 }, 
                              color: '#ff6b35',
                              filter: 'drop-shadow(0 4px 12px rgba(255, 107, 53, 0.6))',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                           }} 
                        />
                        <span className='ml-2 text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent'>
                           {streakData?.currentStreak || 0}
                        </span>
                     </Box>
                  </motion.div>

                  {/* Streak Label */}
                  <motion.div
                     className='text-center mb-1 sm:mb-3'
                     initial={{ y: 20, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     transition={{ duration: 0.6, delay: 0.3 }}
                  >
                        <span className='text-xs md:text-xl text-white/90 font-medium'>
                           This Week Streak
                        </span>
                  </motion.div>

                  {/* Progress Bar */}
                  <motion.div
                     className='w-full mt-2 sm:mt-3 md:mt-4'
                     initial={{ width: 0, opacity: 0 }}
                     animate={{ width: '100%', opacity: 1 }}
                     transition={{ duration: 0.8, delay: 0.4 }}
                  >
                     <Box className='w-full bg-white/20 rounded-full h-1.5 sm:h-2 overflow-hidden'>
                        <motion.div
                           className='h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full'
                           initial={{ width: '0%' }}
                           animate={{ width: `${streakProgress}%` }}
                           transition={{ duration: 1, delay: 0.6 }}
                        />
                     </Box>
                        <Box className='flex justify-between mt-2'>
                           <span className='md:text-[14px] text-xs text-white/80'>{streakData?.currentStreak || 0}</span>
                           <span className='md:text-[14px] text-xs text-white/80'>{streakData ? (7 - streakData.restDay || 0) : 7}</span>
                        </Box>
                     <Box className='text-center'>
                        <span className='md:text-[16px] text-xs text-white/80'>
                           {Math.round(streakProgress)}% Complete
                        </span>
                     </Box>
                  </motion.div>

               </Box>
               
            </Box>
               <Box className='flex flex-col bg-transparent col-span-1 row-span-4 rounded-2xl shadow-modern relative'>
                  <h2 className={`${title} text-white font-bold`}>Featured</h2>
                  
                  <Box className='w-full h-full'>
                     <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={10}
                        slidesPerView={1}
                        autoplay={{
                           delay: 3000,
                           disableOnInteraction: false,
                        }}
                        pagination={{
                           clickable: true,
                           bulletClass: 'swiper-pagination-bullet !bg-white/30 !w-1.5 !h-1.5',
                           bulletActiveClass: 'swiper-pagination-bullet-active !bg-white/80',
                        }}
                        className="h-full w-full"
                     >
                        {adsData.map((ad) => (
                           <SwiperSlide key={ad.id}>
                              <motion.div
                                 className={`h-full bg-gradient-to-br ${ad.gradient} rounded-xl p-2 sm:p-3 md:p-8 flex flex-col justify-between cursor-pointer relative overflow-hidden`}
                              >
                                 {/* Background Pattern */}
                                 <div className="absolute inset-0 opacity-10">
                                    <div className="absolute top-1 right-1 sm:top-2 sm:right-2 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full bg-white/20"></div>
                                    <div className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white/20"></div>
                                 </div>
                                 
                                 {/* Content */}
                                 <Box className="relative z-10">
                                    <Box className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                       {ad.icon}
                                       <h3 className="text-sm sm:text-base md:text-2xl text-white font-bold">{ad.title}</h3>
                                    </Box>
                                    <p className="text-[10px] sm:text-xs md:text-lg text-white/90 mb-2 sm:mb-3 md:mb-4 leading-relaxed">
                                       {ad.description}
                                    </p>
                                    <p className="text-[10px] sm:text-xs md:text-lg text-white/90 font-bold mb-2 sm:mb-3 md:mb-4 leading-relaxed">
                                       {ad.description2}
                                    </p>
                                 </Box>
                                 
                                 {/* Action Button */}
                                 <motion.button
                                    className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 mb-2 sm:mb-3 md:mb-5 rounded-lg text-[10px] sm:text-xs md:text-sm font-medium hover:bg-white/30 transition-colors duration-200 self-start"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                 >
                                    {ad.action}
                                 </motion.button>
                              </motion.div>
                           </SwiperSlide>
                        ))}
                     </Swiper>
                  </Box>
               </Box>
            </Box>
         </motion.div >
      </AnimatePresence>
      </>
   )
}

export default Page