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
import NavBar from '../../components/Navbar/NavBar'
import WorkoutList from '../../components/WorkoutList'
import { useAuthListener } from '../hooks/useAuthListener';
//Lib
import { useFetchData, useFetchUserProfile, useFetchStreak, useFetchUserSetting } from '../hooks/useFetchData';

const title = 'md:text-[2rem] md:-top-5 md:-translate-y-5 absolute -top-4 -translate-y-4 ml-1 text-xl font-bold'

interface checkRoutine{
  id: number
  routine_name: string
}

interface userData {
  username: string
  userEmail: string
  current_weight: {
    date: string
    weight: number
  }[]
  goal_weight: number
}

interface userSetting {
  unit_measure: string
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

const Page = ({ currentUserId, imageUrl }: any) => {

   const [streakProgress, setStreakProgress] = useState<number>(0)
   const [weightProgress, setWeightProgress] = useState<number>(0)
   const [weightGoal, setWeightGoal] = useState<number>(0)
   const [weightCurrent, setWeightCurrent] = useState<number>(0)
   const [user, setUser] = useState<string>('')

   // ads mock data
   const adsData: AdItem[] = [
      {
         id: 1,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "info@liftsesh.com",
         icon: <FitnessCenterIcon sx={{ fontSize: {xs: 26, xl: 45}, color: 'white' }} />,
         gradient: "from-blue-900 to-purple-800",
         action: "Buy Now"
      },
      {
         id: 2,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "info@liftsesh.com",
         icon: <RestaurantIcon sx={{ fontSize: {xs: 26, xl: 45}, color: 'white' }} />,
         gradient: "from-green-800 to-blue-900",
         action: "Buy Now"
      },
      {
         id: 3,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "info@liftsesh.com",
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
         

   const { data: streakData  } = useFetchStreak<checkStreak>()

   const { data: userSetting, isLoading: isLoadingUserSetting } = useFetchUserSetting<userSetting>()

   useEffect(() => {
      if(userData?.current_weight?.length <= 0) return
      const highestWeight = userData?.current_weight?.reduce((acc, curr) => Math.max(acc, curr.weight), 0) || 0
      const goal = userData?.goal_weight || 0
      const progress = Math.round((highestWeight / goal) * 100)

      setWeightProgress(progress > 100 ? 100 : progress)
      setWeightGoal(goal)
      setWeightCurrent(highestWeight)
   }, [userData])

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

   useEffect(() => {
      if(userData?.username) {
         setUser(userData.username)
      }
   }, [userData])

   useAuthListener()

  if (isLoadingUser && isLoadingRoutine && isLoadingUserSetting) {

    return (
      <>
        <NavBar/>
        <AnimatePresence>
          <motion.div
            className='h-screen md:ml-[75px] select-none overflow-y-auto custom-scrollbar'
            key='loading'
            initial={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 1}}
          >

            <Box className='flex place-items-center gap-5 pt-5 px-5
                           md:pb-16 pb-10 md:gap-10'>
               <Skeleton variant='circular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 100, md: 150}, height: {xs: 100, md: 150} }} />
               <Box className='md:flex-row md:gap-10 flex flex-col gap-3'>
                  <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 150, md: 250}, height: {xs: 40, md: 70} }} />
                  <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 100, md: 200}, height: {xs: 40, md: 70} }} />
               </Box>
            </Box>

            <Box className='h-full text-white grid grid-cols-2 grid-rows-21 px-3 gap-3
                            sm:px-4 sm:gap-4 md:px-5 md:gap-6 mb-3'>
                <Skeleton variant='rectangular' 
                   sx={{
                     position: 'relative',
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 2',
                      gridRow: 'span 7',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%',
                   }}
                />
                <Skeleton variant='rectangular' 
                   sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 1',
                      gridRow: 'span 5',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%',
                   }}
                />
                <Skeleton variant='rectangular' 
                   sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 1',
                      gridRow: 'span 5',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%',
                   }}
                />
                <Skeleton variant='rectangular' 
                   sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      gridColumn: 'span 2',
                      gridRow: 'span 4',
                      borderRadius: '16px',
                      width: '100%',
                      height: '100%',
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
            className='h-screen md:ml-[75px] select-none overflow-y-auto custom-scrollbar'
            key='page'
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1, transition: { duration: 0.3, delay: 0.25 } }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
         >

            <Box className='flex place-items-center gap-5 pt-5 px-5
                            md:pb-16 md:gap-10 pb-5 mb-8'>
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
               
               <Box className='md:flex-row md:gap-5 md:text-[2.5rem] md:place-items-center text-white text-2xl flex flex-col gap-1 '>
                  <span className='font-semibold text-white/80'>Welcome Back</span>
                  <span className={`md:text-4xl font-bold bg-gradient-to-r from-primary-200 to-secondary-100 bg-clip-text text-transparent ${user.length >= 12 ? 'text-xl' : 'text-2xl'}`}>{user}</span>
               </Box>
            </Box>

            <Box className='h-full text-white grid grid-cols-2 auto-rows-fr px-3 gap-3
                            sm:px-4 sm:gap-4 md:px-5 md:gap-6 mb-3'>
               <Box className='relative bg-gradient-to-bl from-blue-900 to-slate-900 col-span-2 row-span-7 rounded-2xl mb-8 flex flex-col shadow-modern'>
               <h1 className={`${title} text-white font-bold`}>Routine Preview</h1>

               <Box className='w-full h-full mx-auto overflow-y-auto scrollbar-hide p-4 '>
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

            <Box className='flex flex-col bg-gradient-to-br from-rose-900 to-slate-800 col-span-1 row-span-5 rounded-2xl shadow-modern relative mb-8'>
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

            <Box className='flex flex-col bg-gradient-to-br from-emerald-900 to-slate-800 col-span-1 row-span-5 rounded-2xl shadow-modern relative mb-8'>
               <h2 className={`${title} text-white font-bold`}>Bodyweight</h2>

               <Box className='flex flex-col md:flex-row w-full h-full justify-center place-items-center p-2 sm:p-3 md:p-4 md:gap-6'>
                  {/* Current Weight Display */}
                  <motion.div
                     className='flex flex-col items-center md:flex-1'
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                     <Box className='flex flex-col items-center'>
                        <motion.div
                           className='rounded-full bg-gradient-to-r from-emerald-400/20 to-green-500/20 blur-xl mb-2'
                           animate={{ 
                              scale: [1, 1.1, 1],
                              opacity: [0.3, 0.5, 0.3]
                           }}
                           transition={{ 
                              duration: 2.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                           }}
                        />
                        <span className='text-lg sm:text-xl md:text-3xl 2xl:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent'>
                          {weightCurrent} {userSetting?.unit_measure}
                        </span>
                        <span className='text-xs sm:text-base 2xl:text-lg text-white/70 mt-1'>
                           Current Weight
                        </span>
                     </Box>
                  </motion.div>

                  {/* Progress Circle */}
                  <motion.div
                     className='relative h-[70%] w-[70%] md:size-32 2xl:size-48 flex-shrink-0'
                     initial={{ scale: 0, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.8, delay: 0.4 }}
                  >
                     <svg className='w-full h-full transform -rotate-90' viewBox='0 0 100 100'>
                        {/* Background Circle */}
                        <circle
                           cx='50'
                           cy='50'
                           r='40'
                           stroke='rgba(255, 255, 255, 0.2)'
                           strokeWidth='8'
                           fill='none'
                        />
                        {/* Progress Circle */}
                        <motion.circle
                           cx='50'
                           cy='50'
                           r='40'
                           stroke='url(#gradient)'
                           strokeWidth='8'
                           fill='none'
                           strokeLinecap='round'
                           strokeDasharray={`${2 * Math.PI * 40}`}
                           initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                           animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - weightProgress / 100) }}
                           transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                        />
                        {/* Gradient Definition */}
                        <defs>
                           <linearGradient id='gradient' x1='0%' y1='0%' x2='100%' y2='100%'>
                              <stop offset='0%' stopColor='#10b981' />
                              <stop offset='100%' stopColor='#34d399' />
                           </linearGradient>
                        </defs>
                     </svg>
                     
                     {/* Percentage Text */}
                     <motion.div
                        className='absolute inset-0 flex items-center justify-center'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                     >
                        <span className='text-sm sm:text-base md:text-lg 2xl:text-2xl font-bold text-white'>
                           {weightProgress}%
                        </span>
                     </motion.div>
                  </motion.div>

                  {/* Goal Information */}
                  <motion.div
                     className='md:flex hidden flex-col items-center md:flex-1 text-center'
                     initial={{ y: 20, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     transition={{ duration: 0.6, delay: 0.8 }}
                  >
                     <span className='text-xs sm:text-base text-white/80 mb-1'>
                        Goal: <span className='font-semibold 2xl:text-xl text-emerald-400'>{weightGoal} {userSetting?.unit_measure}</span>
                     </span>
                     <div className='text-xs sm:text-base 2xl:text-xl text-white/60'>
                        <span className='text-emerald-400'>
                          {(weightGoal - weightCurrent) <= 0 ? 'Goal Completed' : (weightGoal - weightCurrent) + ' ' + userSetting?.unit_measure }
                        </span> {(weightCurrent - weightGoal) >= 0 ? '' : 'to go'}
                     </div>
                     <div className='text-xs sm:text-base 2xl:text-xl text-white/70 mt-2 font-medium'>
                        Goal Progress
                     </div>
                  </motion.div>
               </Box>
            </Box>

            <Box className='flex flex-col bg-transparent col-span-2 row-span-4 rounded-2xl shadow-modern relative'>
               <h2 className={`${title} text-white font-bold`}>Featured</h2>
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
                           className={`h-full bg-gradient-to-br ${ad.gradient} rounded-xl sm:p-3 md:py-4 md:px-8 p-4 flex flex-col justify-between cursor-pointer relative overflow-hidden`}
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
                              className="absolute bottom-2 right-10 bg-white/20 backdrop-blur-sm text-white px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 mb-2 sm:mb-3 md:mb-5 rounded-lg text-[10px] sm:text-xs md:text-base font-medium hover:bg-white/30 transition-colors duration-200 self-start"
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
         
      </motion.div >
   </AnimatePresence>
   </>
   )
}

export default Page