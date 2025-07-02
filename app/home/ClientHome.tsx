'use client'
// React
import { useEffect, useState } from 'react'
// Supabase
import { supabase } from '@/supabase/client'
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Date-fns
import { formatDistanceToNow } from 'date-fns';
// Mui
import { Box} from '@mui/material'
// Components
import NavBar from '../components/NavBar'
import WorkoutList from '../components/WorkoutList'
// Hooks
import useAuthListener from '../lib/hooks/useAuthListener';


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
}

const Page = ({ newUser, image}: check) => {

  const username = newUser
  const imageUrl = image
  const [routineList, setRoutineList] = useState<checkRoutine[]>([])

  const fetchData = async () => {
    const { error, data } = await supabase
      .from("routine")
      .select(`
        id,
        routine_name,
          exercise (
            routine_id,
            exercise_log (
              created_at
            )
          )
        `)
      .order("id", {ascending: true})

    if (error) {
      console.error(error.message)
      return
    }
    else {
      const rawData = data as checkRoutine[]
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
            className='md:ml-[75px]'
            key='page'
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >

            <Box className='flex place-items-center gap-5 pt-10 px-5 pb-[75px]
                            md:pt-[50px] md:px-[50px] md:pb-[75px] md:gap-10'>
                <Box className='md:size-[150px] size-[100px] rounded-[50%] bg-transparent border-2 border-white'>
                  <img className='z-10 size-full object-cover rounded-full' src={`${imageUrl}`} alt="pfp" />
                </Box>
                <Box className='md:flex-row md:gap-3 md:text-[2.5rem] text-white text-2xl flex flex-col gap-1'>
                  <h1 className='font-semibold'>Welcome Back</h1>
                  <h1 className='font-bold'>{username}</h1>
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

              <Box className='relative bg-gray-800 col-span-1 row-span-4 rounded-xl'>
                <h1 className={`${title}`}>Streak</h1>
              </Box>
              <Box className='relative bg-gray-800 col-span-1 row-span-4 rounded-xl'>
                  <h1 className={`${title}`}>Rank</h1>
              </Box>
            </Box>
          </motion.div >
        </AnimatePresence>
    </>
  )
}

export default Page