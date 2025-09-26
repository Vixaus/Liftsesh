'use client'
// React
import { useEffect, useRef, useState } from 'react'
// Next
import Image from 'next/image';
import transparent from '@/public/images/transparent.png';
// Framer Motion
import { AnimatePresence, motion, useInView } from 'framer-motion'
// Mui
import { Box, CircularProgress, Skeleton} from '@mui/material'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
// Components
import NavBar from '../../components/NavBar'
import WorkoutList from '../../components/WorkoutList'
// Hooks
import { useAuthListener } from '../hooks/useAuthListener';
//Lib
import { useFetchData, useFetchUserProfile, useFetchStreak } from '../hooks/useFetchData';

const title = 'md:text-[2rem] md:-top-5 md:-translate-y-5 absolute -top-4 -translate-y-4 ml-1 text-xl font-bold'

interface checkRoutine{
  id: number
  routine_name: string
}

interface userData {
  currentUserId: string
  currentUserEmail: string
  username: string
  imageUrl: string
}

interface checkStreak {
  currentStreak: number
  restDay: number
}

const Page = ({ currentUserId, currentUserEmail }: any) => {

   const [username, setUsername] = useState<string>('')
   const [streakProgress, setStreakProgress] = useState<number>(0)

   const { data: userData, 
            isLoading: isLoadingUser 
         } = useFetchUserProfile<userData>({currentUserId, currentUserEmail})

   useEffect(()=>{
      if(userData){
         setUsername((userData.currentUserId === '-' ? userData.currentUserEmail.split("@")[0] : userData.username))
      }
   }, [ userData ])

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

   useAuthListener()

  return (
    <>
      <NavBar/>
        <AnimatePresence>
          <motion.div  
            className='md:ml-[75px] select-none'
            key='page'
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >

            { isLoadingUser ? (
               <Box className='flex place-items-center gap-5 pt-10 px-5
                           md:pt-[50px] md:px-7 md:pb-16 pb-16 md:gap-10'>
                  <Skeleton variant='circular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 108, md: 158}, height: {xs: 108, md: 158} }} />
                  <Box className='md:flex-row md:gap-10 flex flex-col gap-3'>
                     <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 150, md: 250}, height: {xs: 40, md: 70} }} />
                     <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 100, md: 200}, height: {xs: 40, md: 70} }} />
                  </Box>
               </Box>
            ) : (
               <Box className='flex place-items-center gap-5 pt-10 px-5
               md:pt-[50px] md:px-7 md:pb-16 pb-16 md:gap-10'>
                  <Box className='rounded-[50%] bg-gradient-to-r from-primary-200 to-secondary-100 p-1'>
                     <Image priority width='150' height='500' className='md:size-[150px] size-[100px] rounded-[50%] z-10 object-cover shadow-modern' src={userData?.imageUrl || transparent} alt="pfp" />
                  </Box>
                  
                  <Box className='md:flex-row md:gap-3 md:text-[2.5rem] text-white text-2xl flex flex-col gap-1'>
                     <span className='font-semibold text-white/80 py-2'>Welcome Back</span>
                     <span className='font-bold bg-gradient-to-r from-primary-200 to-secondary-100 bg-clip-text text-transparent py-2'>{username}</span>
                  </Box>
               </Box>
            )}

            <Box className='h-[calc(100vh-280px)] text-white grid grid-cols-2 grid-rows-10 px-5 gap-6
                            md:h-[100vh-100px] md:px-7'>
              <Box className='md:mb-10 relative glass-blue col-span-2 row-span-5 rounded-2xl mb-5 flex flex-col shadow-modern'>
                <h1 className={`${title} text-white font-bold`}>Routine Preview</h1>

                <Box className='w-full h-full mx-auto overflow-y-auto scrollbar-hide p-4 mb-5'>
                 {isLoadingRoutine?(
                     <Box className='flex h-full justify-center place-items-center'>
                        <CircularProgress sx={{fontSize:'60'}}/>
                     </Box>
                     ):(
                        <AnimatePresence>
                           {routineList?.map((list) => (
                              <motion.div
                                 layout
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
                     )}
                     <Box ref={bottomRef} className='flex justify-center'>
                        {isFetchingNextPage && <CircularProgress size={50} />}
                     </Box>
                </Box>
              </Box>

              <Box className='flex flex-col glass-blue col-span-1 row-span-4 rounded-2xl shadow-modern relative'>
                  <h2 className={`${title} text-white font-bold`}>Streak</h2>

                <Box className='flex flex-col w-full h-full justify-center place-items-center p-4'> 
                  {/* Streak Counter */}
                  <motion.div
                     className='relative mb-4'
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                     <Box className='relative'>
                        <motion.div
                           className='absolute inset-0 rounded-full bg-gradient-to-r from-orange-400/20 to-red-500/20 blur-xl'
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
                              fontSize: { xs: 40, md: 56 }, 
                              color: '#ff6b35',
                              filter: 'drop-shadow(0 4px 12px rgba(255, 107, 53, 0.6))',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                           }} 
                        />
                     </Box>
                  </motion.div>

                   {/* Streak Number */}
                   <motion.div
                      className='text-center mb-2'
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                   >
                        <span className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent'>
                           {streakData?.currentStreak || 0}
                        </span>
                   </motion.div>

                   {/* Streak Label */}
                   <motion.div
                      className='text-center'
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                   >
                        <span className='text-sm md:text-base text-white/70 font-medium'>
                           This Week Streak
                        </span>
                   </motion.div>

                   {/* Progress Bar */}
                   <motion.div
                      className='w-full mt-4'
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: '100%', opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                   >
                      <Box className='w-full bg-white/10 rounded-full h-2 overflow-hidden'>
                         <motion.div
                            className='h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full'
                            initial={{ width: '0%' }}
                            animate={{ width: `${streakProgress}%` }}
                            transition={{ duration: 1, delay: 0.6 }}
                         />
                      </Box>
                        <Box className='flex justify-between mt-1'>
                           <span className='text-xs text-white/50'>{streakData?.currentStreak || 0}</span>
                           <span className='text-xs text-white/50'>{streakData ? (7 - streakData.restDay || 0) : 7}</span>
                        </Box>
                      <Box className='text-center mt-1'>
                         <span className='text-xs text-white/60'>
                            {Math.round(streakProgress)}% Complete
                         </span>
                      </Box>
                   </motion.div>

                </Box>
                
              </Box>
              <Box className='flex glass-blue col-span-1 row-span-4 rounded-2xl shadow-modern'>
                  <h2 className={`${title} text-white font-bold`}>Ads</h2>
                  <p className='md:text-[40px] mx-auto my-auto text-[20px] text-white/50'>Need some</p>
              </Box>
            </Box>
          </motion.div >
        </AnimatePresence>
    </>
  )
}

export default Page