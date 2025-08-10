'use client'
// React
import { useEffect, useState } from 'react'
// Next
import Image from 'next/image';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Date-fns
import { formatDistanceToNow } from 'date-fns';
// Mui
import { Box} from '@mui/material'
// Components
import NavBar from '../../components/NavBar'
import WorkoutList from '../../components/WorkoutList'
// Hooks
import { useAuthListener } from '../hooks/useAuthListener';

const title = 'md:text-[2rem] md:-top-5 md:-translate-y-5 absolute -top-4 -translate-y-4 ml-1 text-xl font-bold'

interface checkRoutine{
  id: number
  routine_name: string
  lastChanges: string
  exercise: {
    routine_id: number
    exercise_log: {
      created_at: any
    }[]
  }[]
}

interface check{
  newUser: any
  image: any
  fetchedData: any
  uEmail: string
}

const Page = ({ newUser, image, fetchedData, uEmail}: check) => {

  const username = (newUser === '-' ? uEmail.split("@")[0] : newUser)
  const imageUrl = image
  const [routineList, setRoutineList] = useState<checkRoutine[]>([])

  const fetchData = async () => {

    if (!fetchedData) {
      console.log('No routine found')
    }
    else {
      const rawData = fetchedData as checkRoutine[]
      const finalLog = rawData.map(raw => ({
        ...raw,
        lastChanges: raw.exercise[0]?.exercise_log[0]?.created_at
          ? formatDistanceToNow(new Date(raw.exercise[0].exercise_log[0].created_at), { addSuffix: true })
          : 'No activity'
      }))
      setRoutineList(finalLog)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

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

            <Box className='flex place-items-center gap-5 pt-10 px-5 pb-[75px]
                            md:pt-[50px] md:px-[50px] md:pb-[75px] md:gap-10'>

               <Image priority width='150' height='500' className='md:size-[150px] md:border-4 size-[100px] border-2 border-gray-700 rounded-[50%] z-10 object-cover' src={`${imageUrl}`} alt="pfp" />
                
                <Box className='md:flex-row md:gap-3 md:text-[2.5rem] text-white text-2xl flex flex-col gap-1'>
                  <span className='font-semibold'>Welcome Back</span>
                  <span className='font-bold'>{username}</span>
                </Box>
            </Box>

            <Box className='h-[calc(100vh-280px)] text-white grid grid-cols-2 grid-rows-10 px-5 gap-5
                            md:h-[100vh-100px] md:px-[50px]'>
              <Box className='md:mb-10 relative bg-gray-800 col-span-2 row-span-5 rounded-xl mb-5 flex flex-col'>
                <h1 className={`${title}`}>Routine Preview</h1>

                <Box className='w-[100%] h-[500px] mx-auto overflow-y-auto scrollbar-hide p-4 mb-5'>
                  <AnimatePresence>
                    {routineList.map((list) => (
                      <motion.div
                        layout
                        key={list.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.25 }}
                        className='mb-2 w-full'
                      >
                        <WorkoutList
                          key={list.id}
                          remove_key={list.id}
                          title={list.routine_name}
                          page={0}
                          time={list.lastChanges}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </Box>
              </Box>

              <Box className='relative flex bg-gray-800 col-span-1 row-span-4 rounded-xl'>
                <h2 className={`${title}`}>Streak</h2>
                <p className='md:text-[40px] mx-auto my-auto text-[20px] text-white/50'>Coming soon</p>
              </Box>
              <Box className='relative flex bg-gray-800 col-span-1 row-span-4 rounded-xl'>
                  <h2 className={`${title}`}>Ads</h2>
                  <p className='md:text-[40px] mx-auto my-auto text-[20px] text-white/50'>Need some</p>
              </Box>
            </Box>
          </motion.div >
        </AnimatePresence>
    </>
  )
}

export default Page