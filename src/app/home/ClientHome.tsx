'use client'
// React
import { useEffect, useRef } from 'react'
// Next
import Image from 'next/image';
// Framer Motion
import { AnimatePresence, motion, useInView } from 'framer-motion'
// Mui
import { Box, CircularProgress} from '@mui/material'
// Components
import NavBar from '../../components/NavBar'
import WorkoutList from '../../components/WorkoutList'
// Hooks
import { useAuthListener } from '../hooks/useAuthListener';
//Lib
import { useFetchData } from '../hooks/useFetchData';

const title = 'md:text-[2rem] md:-top-5 md:-translate-y-5 absolute -top-4 -translate-y-4 ml-1 text-xl font-bold'

interface checkRoutine{
  id: number
  routine_name: string
}

interface check{
  newUser: any
  image: any
  user_id: any
  uEmail: string
}

const Page = ({ newUser, image: imageUrl, user_id, uEmail}: check) => {

   const username = (newUser === '-' ? uEmail.split("@")[0] : newUser)
 
   const { data: routineList, 
         isLoading, 
         fetchNextPage, 
         hasNextPage, 
         isFetchingNextPage,
      } = useFetchData<checkRoutine>({table: 'routine', eqTo: 'user_id', eq: user_id})
   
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

            <Box className='flex place-items-center gap-5 pt-10 px-5
                            md:pt-[50px] md:px-7 md:pb-16 pb-16 md:gap-10'>
               <Box className='rounded-[50%] bg-gradient-to-r from-primary-200 to-secondary-100 p-1'>
                  <Image priority width='150' height='500' className='md:size-[150px] size-[100px] rounded-[50%] z-10 object-cover shadow-modern' src={`${imageUrl}`} alt="pfp" />
               </Box>
              
                
                <Box className='md:flex-row md:gap-3 md:text-[2.5rem] text-white text-2xl flex flex-col gap-1'>
                  <span className='font-semibold text-white/80 py-2'>Welcome Back</span>
                  <span className='font-bold bg-gradient-to-r from-primary-200 to-secondary-100 bg-clip-text text-transparent py-2'>{username}</span>
                </Box>
            </Box>

            <Box className='h-[calc(100vh-280px)] text-white grid grid-cols-2 grid-rows-10 px-5 gap-6
                            md:h-[100vh-100px] md:px-7'>
              <Box className='md:mb-10 relative glass-blue col-span-2 row-span-5 rounded-2xl mb-5 flex flex-col shadow-modern'>
                <h1 className={`${title} text-white font-bold`}>Routine Preview</h1>

                <Box className='w-full h-full mx-auto overflow-y-auto scrollbar-hide p-4 mb-5'>
                 {isLoading?(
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

              <Box className='relative flex glass-blue col-span-1 row-span-4 rounded-2xl shadow-modern'>
                <h2 className={`${title} text-white font-bold`}>Streak</h2>
                <p className='md:text-[40px] mx-auto my-auto text-[20px] text-white/50'>Coming soon</p>
              </Box>
              <Box className='relative flex glass-blue col-span-1 row-span-4 rounded-2xl shadow-modern'>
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