'use client'
// React
import { useState } from 'react'
// Mui
import { Box } from '@mui/material'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Components
import WorkoutList from '../WorkoutList'
import { AddNewButton } from '../AddNewButton'
import AddNew from './AddNew';
// Hook 
import { useFetchData } from '@/app/lib/hooks/useFetchData';
// Api
import insert from '@/app/api/action/insert';
import remove from '@/app/api/action/remove'
// Context
import { useUIDContext } from '@/app/routine/RoutineClient';

interface check{
    routine_id: number
    vis: boolean
    onClose : () => void
}

interface checkRoutine {
  id: number
  exercise: {
      id: number
      exercise_name: string;
  }[];
}

interface checkExercise {
  id: number
  exercise_name: string
}


export default function Exercise({routine_id, vis, onClose}: check) {

  const {data: exerciseList, isLoading} = useFetchData<checkExercise>('exercise', routine_id)
  const [visible, setVisible] = useState<boolean>(vis)
  const [openAddNew, setOpenAddNew] = useState<boolean>(false)
  const user_id = useUIDContext()

  const handleOpenNewExercise = (e: any) => {
    e.preventDefault()
    setOpenAddNew(true)
  }

  const handleNewExercise = async (exercise_name: string) => {
      const error = await insert("exercise", {routine_id, user_id, exercise_name})
      if(!error) return
  }

   const handleRemove = async (id: number) => {
      const error = await remove("exercise", 'id', id)
      if(!error) return
   }


  return (
    <>
    <AnimatePresence onExitComplete={onClose}>
    {visible && (
      <Box onClick={() => {setVisible(false)}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
        <motion.div
          layout
          onClick={(e) => {e.stopPropagation()}}
          className="md:h-[80%] relative bg-gray-800 rounded-xl w-[90%] h-[80%] flex flex-col shadow-md shadow-gray-700"
          key='exercise'
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Box className='flex gap-3 m-5 place-items-center'>
              <button onClick={() => {setVisible(false)}}>
                <ArrowBackIosIcon sx={{fontSize:28}}/>
              </button>
              <h1 className='text-[2rem] mb-2 font-bold mt-2'>Exercise</h1>
          </Box>
          <Box className='bg-transparent rounded-xl w-full h-full flex flex-col overflow-auto scrollbar-hide pb-28 px-2'>
            {isLoading?(
                     <h1 className='md:text-3xl my-auto mx-auto text-white/50 text-xl'>Fetching...</h1>
                  ):(
                     <AnimatePresence>
                        {exerciseList?.map((list) => (
                           <motion.div
                              layout
                              key={list.id}
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.25 }}
                           >
                              <WorkoutList handleRemove={handleRemove} exercise_id={list.id} remove_key={list.id} key={list.id} title={list.exercise_name} page={2} />
                           </motion.div>
                         ))}
                     </AnimatePresence>
                  )}
          </Box>
          <button onClick={(e) => {handleOpenNewExercise(e)}} className='md:w-[70%] absolute bottom-0 left-1/2 -translate-x-1/2 py-5'>
            <AddNewButton title='New Exercise'/>
          </button>
        </motion.div>
      </Box>
    )}
  </AnimatePresence>
  {openAddNew && (
     <AddNew onClose={() => {setOpenAddNew(false)}} handleAddNew={handleNewExercise} vis={openAddNew} 
          title='Manage Exercise' section='Exercise Name' placeholder='Enter An Exercise'
          />
  )}
  </>
  )
}
