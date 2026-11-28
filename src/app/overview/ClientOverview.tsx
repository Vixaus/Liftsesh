'use client'
// React
import { useEffect, useRef, useState } from 'react'
// Next
import Image from 'next/image';
import Link from 'next/link';
// Framer Motion
import { motion, useInView } from 'framer-motion'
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
         description2: "info@liftsesh.fit",
         icon: <FitnessCenterIcon sx={{ fontSize: 22 }} />,
         gradient: "from-blue-900 to-purple-800",
         action: "Buy Now"
      },
      {
         id: 2,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "info@liftsesh.fit",
         icon: <RestaurantIcon sx={{ fontSize: 22 }} />,
         gradient: "from-green-800 to-blue-900",
         action: "Buy Now"
      },
      {
         id: 3,
         title: "Placeholder",
         description: "For any bussiness inquiries, please contact us at",
         description2: "info@liftsesh.fit",
         icon: <ShoppingCartIcon sx={{ fontSize: 22 }} />,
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

  const streakTarget = streakData ? (7 - streakData.restDay || 0) : 7
  const ringLength = 2 * Math.PI * 42
  const cardHeader = 'flex items-center justify-between gap-3 px-5 pt-4 md:px-6 md:pt-5'

  if (isLoadingUser && isLoadingRoutine && isLoadingUserSetting) {

    return (
      <>
        <NavBar/>
        <Box className='ls-page' aria-busy='true'>
          <Box className='w-full max-w-6xl mx-auto flex flex-col gap-4 md:gap-5'>
            <Box className='flex items-center gap-4 mb-2'>
              <Skeleton variant='circular' sx={{ width: {xs: 56, md: 64}, height: {xs: 56, md: 64} }} />
              <Box>
                <Skeleton variant='text' width={110} height={22} />
                <Skeleton variant='text' width={180} height={36} />
              </Box>
            </Box>
            <Skeleton variant='rounded' height={320} sx={{ borderRadius: '14px' }} />
            <Box className='grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5'>
              <Skeleton variant='rounded' height={220} sx={{ borderRadius: '14px' }} />
              <Skeleton variant='rounded' height={220} sx={{ borderRadius: '14px' }} />
            </Box>
            <Skeleton variant='rounded' height={180} sx={{ borderRadius: '14px' }} />
          </Box>
        </Box>
      </>
    )
  }

   return (
      <>
      <NavBar/>
      <motion.main
         className='ls-page'
         key='page'
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ duration: 0.25 }}
      >
         <Box className='w-full max-w-6xl mx-auto flex flex-col gap-4 md:gap-5'>

            <Box className='flex items-center gap-4 mb-2'>
               <Image
                  priority
                  width='64'
                  height='64'
                  className='size-14 md:size-16 rounded-full object-cover ring-1 ring-white/10'
                  src={imageUrl}
                  alt="Profile picture"
               />
               <Box className='min-w-0'>
                  <p className='text-sm md:text-[15px] text-ls-muted'>Welcome back</p>
                  <h1 className='text-2xl md:text-[28px] font-semibold tracking-tight text-ls-ink truncate'>{user}</h1>
               </Box>
            </Box>

            {/* Routine Preview */}
            <Box component='section' className='ls-card flex flex-col'>
               <Box className={cardHeader}>
                  <h2 className='ls-section-title'>Routine Preview</h2>
                  <Link href='/record/routine' className='ls-link text-sm'>Manage</Link>
               </Box>
               <Box className='max-h-[340px] overflow-y-auto custom-scrollbar px-3 pt-3 pb-3 md:px-4 md:pb-4'>
                  {routineList && routineList.length > 0 ? (
                     <Box className='flex flex-col gap-2'>
                        {routineList.map((list) => (
                           <WorkoutList key={list.id} title={list.routine_name} page={0} />
                        ))}
                     </Box>
                  ) : !isLoadingRoutine ? (
                     <Box className='flex flex-col items-center justify-center text-center py-10'>
                        <p className='text-ls-ink font-medium'>No routines yet</p>
                        <p className='mt-1 text-sm text-ls-muted'>Create one to start logging your workouts.</p>
                        <Link href='/record/routine' className='ls-btn-primary mt-4 h-10 text-sm'>Create routine</Link>
                     </Box>
                  ) : null}
                  <Box ref={bottomRef} className='flex justify-center'>
                     {isFetchingNextPage && <CircularProgress size={24} />}
                  </Box>
               </Box>
            </Box>

            <Box className='grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5'>
               {/* Streak */}
               <Box component='section' className='ls-card flex flex-col'>
                  <Box className={cardHeader}>
                     <h2 className='ls-section-title'>Streak</h2>
                     <span className='text-sm text-ls-muted'>This week</span>
                  </Box>
                  <Box className='flex flex-1 flex-col justify-end gap-5 px-5 pb-5 pt-6 md:px-6 md:pb-6'>
                     <Box className='flex items-center gap-3'>
                        <Box className='grid place-items-center size-12 rounded-xl bg-ls-streak/10 text-ls-streak'>
                           <LocalFireDepartmentIcon sx={{ fontSize: 28 }} />
                        </Box>
                        <Box>
                           <p className='text-[32px] md:text-4xl leading-none font-semibold tabular-nums text-ls-ink'>
                              {streakData?.currentStreak || 0}
                              <span className='ml-1.5 text-base font-normal text-ls-muted'>{(streakData?.currentStreak || 0) === 1 ? 'day' : 'days'}</span>
                           </p>
                        </Box>
                     </Box>

                     <Box>
                        <Box className='w-full bg-white/[0.08] rounded-full h-2 overflow-hidden' role='progressbar' aria-valuenow={Math.round(streakProgress)} aria-valuemin={0} aria-valuemax={100} aria-label='Weekly streak progress'>
                           <motion.div
                              className='h-full bg-ls-streak rounded-full'
                              initial={{ width: '0%' }}
                              animate={{ width: `${streakProgress}%` }}
                              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                           />
                        </Box>
                        <Box className='flex justify-between mt-2 text-[13px] tabular-nums text-ls-muted'>
                           <span>{streakData?.currentStreak || 0} / {streakTarget} days</span>
                           <span>{Math.round(streakProgress)}% Complete</span>
                        </Box>
                     </Box>
                  </Box>
               </Box>

               {/* Bodyweight */}
               <Box component='section' className='ls-card flex flex-col'>
                  <Box className={cardHeader}>
                     <h2 className='ls-section-title'>Bodyweight</h2>
                     <Link href='/record/weight' className='ls-link text-sm'>Log weight</Link>
                  </Box>
                  <Box className='flex flex-1 items-center gap-5 px-5 pb-5 pt-4 md:px-6 md:pb-6'>
                     <Box className='flex-1 min-w-0'>
                        <p className='text-[13px] text-ls-muted'>Current Weight</p>
                        <p className='mt-1 text-[32px] md:text-4xl leading-none font-semibold tabular-nums text-ls-ink'>
                           {weightCurrent}
                           <span className='ml-1.5 text-base font-normal text-ls-muted'>{userSetting?.unit_measure}</span>
                        </p>
                        <p className='mt-4 text-[13px] text-ls-muted tabular-nums'>
                           Goal <span className='text-ls-ink font-medium'>{weightGoal} {userSetting?.unit_measure}</span>
                           <span className='mx-1.5 text-ls-subtle'>·</span>
                           {(weightGoal - weightCurrent) <= 0
                              ? <span className='text-ls-success'>Goal Completed</span>
                              : <span>{weightGoal - weightCurrent} {userSetting?.unit_measure} to go</span>}
                        </p>
                     </Box>

                     <Box className='relative size-24 md:size-28 shrink-0' role='img' aria-label={`${weightProgress}% of goal`}>
                        <svg className='w-full h-full -rotate-90' viewBox='0 0 100 100'>
                           <circle cx='50' cy='50' r='42' stroke='rgba(255, 255, 255, 0.08)' strokeWidth='8' fill='none' />
                           <motion.circle
                              cx='50'
                              cy='50'
                              r='42'
                              stroke='rgb(var(--ls-success))'
                              strokeWidth='8'
                              fill='none'
                              strokeLinecap='round'
                              strokeDasharray={`${ringLength}`}
                              initial={{ strokeDashoffset: ringLength }}
                              animate={{ strokeDashoffset: ringLength * (1 - weightProgress / 100) }}
                              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                           />
                        </svg>
                        <span className='absolute inset-0 grid place-items-center text-base md:text-lg font-semibold tabular-nums text-ls-ink'>
                           {weightProgress}%
                        </span>
                     </Box>
                  </Box>
               </Box>
            </Box>

            {/* Featured */}
            <Box component='section' className='ls-card overflow-hidden'>
               <Box className={cardHeader}>
                  <h2 className='ls-section-title'>Featured</h2>
               </Box>
               <Swiper
                  modules={[Autoplay, Pagination]}
                  spaceBetween={12}
                  slidesPerView={1}
                  autoplay={{
                     delay: 5000,
                     disableOnInteraction: false,
                     pauseOnMouseEnter: true,
                  }}
                  pagination={{
                     clickable: true,
                     bulletClass: 'swiper-pagination-bullet !bg-white/30 !w-1.5 !h-1.5 !opacity-100',
                     bulletActiveClass: 'swiper-pagination-bullet-active !bg-white/80',
                  }}
                  className="w-full !px-5 md:!px-6 !pt-3 !pb-9"
               >
                  {adsData.map((ad) => (
                     <SwiperSlide key={ad.id}>
                        <Box className='flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-ls-raised/60 border border-white/[0.06] p-4 md:p-5'>
                           <Box className='grid place-items-center size-11 shrink-0 rounded-xl bg-white/[0.06] text-ls-muted'>
                              {ad.icon}
                           </Box>
                           <Box className='flex-1 min-w-0'>
                              <h3 className='text-[15px] md:text-base font-semibold text-ls-ink'>{ad.title}</h3>
                              <p className='mt-0.5 text-sm text-ls-muted'>
                                 {ad.description} <span className='font-medium text-ls-ink'>{ad.description2}</span>
                              </p>
                           </Box>
                           <button type='button' className='ls-btn-secondary h-9 px-4 text-sm self-start sm:self-center'>
                              {ad.action}
                           </button>
                        </Box>
                     </SwiperSlide>
                  ))}
               </Swiper>
            </Box>
         </Box>
      </motion.main>
   </>
   )
}

export default Page
