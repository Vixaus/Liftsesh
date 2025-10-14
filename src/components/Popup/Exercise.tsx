'use client'
// React
import { useEffect, useRef, useState } from 'react'
// Mui
import { Box, CircularProgress } from '@mui/material'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Framer Motion
import { motion, AnimatePresence, useInView } from 'framer-motion'
// Components
import WorkoutList from '../WorkoutList'
import { AddNewButton } from '../AddNewButton'
import AddNew from './AddNew';
import AlertPopup from './AlertPopup';
// Hook 
import { useFetchData } from '@/src/app/hooks/useFetchData';
// Server Action
import { insert, remove } from '@/src/app/action/supabaseAction';
// Context
import { useUIDContext } from '@/src/app/record/routine/ClientRoutine';
// React Query
import { useQueryClient } from '@tanstack/react-query';


type alert = 'success' | 'info' | 'warning' | 'error'
interface checkAlert {
   id: any, 
   message: string, 
   alertType: alert
}
interface check{
    routine_id: number
    routineName: string
    vis: boolean
    onClose : () => void
}

interface checkExercise {
  id: number
  exercise_name: string
}

export default function Exercise({routine_id, routineName, vis, onClose}: check) {

   const [visible, setVisible] = useState<boolean>(vis)
   const [openAddNew, setOpenAddNew] = useState<boolean>(false)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const user_id = useUIDContext()
   const queryClient = useQueryClient();
   const queryKey = ['routine', user_id];

  // Fetch Data With Inifinite Scroll
   const { data: exerciseList, 
      isLoading, 
      fetchNextPage, 
      hasNextPage, 
      isFetchingNextPage,
   } = useFetchData<checkExercise>({table: 'exercise', eqTo: 'routine_id', eq: routine_id})

   const bottomRef = useRef<HTMLDivElement | null>(null)
   const inView = useInView(bottomRef, { margin: '0px', amount: 0.5 })

   useEffect(() => {
      if (inView && hasNextPage && !isFetchingNextPage) {
         fetchNextPage()
      }
   }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

   const handleOpenNewExercise = (e: any) => {
      e.preventDefault()
      setOpenAddNew(true)
   }

 
   const handleNewExercise = async (exercise_name: string) => {
      const error = await insert("exercise", {routine_id, user_id, exercise_name})
      if(error?.code === '23505'){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'An exercise with this name already exists', alertType: 'error'}])
      }
      else if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to create a new exercise', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully created a new exercise', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }

      setStartInterval(true)
   }

   const handleRemove = async (id: number) => {
      const error = await remove("exercise", 'id', id)
      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to remove the exercise', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully removed the exercise', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }

      setStartInterval(true)
   }


  return (
   <>
   <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} setStartInterval={setStartInterval} startInterval={startInterval}/>
   <AnimatePresence onExitComplete={onClose}>
      {visible && (
         <Box onClick={() => {setVisible(false)}} className="fixed inset-0 z-50 w-screen h-screen flex place-items-center justify-center bg-black/5 backdrop-blur-sm">  
            <motion.div
               layout
               onClick={(e) => {e.stopPropagation()}}
               className="md:h-[90%] relative bg-[#0E1E37] rounded-xl w-[90%] h-[85%] flex flex-col shadow-md shadow-gray-700"
               key='exercise'
               initial={{ y: 40, opacity: 0, scale: 0.95}}
               animate={{ y: 0, opacity: 1, scale: 1}}
               exit={{ y: 40, opacity: 0, scale: 0.95}}
               transition={{ duration: 0.1, ease: "easeOut" }}
            >            
               <Box className='flex gap-3 m-5 place-items-center'>
                  <button onClick={() => {setVisible(false)}}>
                     <ArrowBackIosIcon sx={{fontSize:28}}/>
                  </button>
                  <h2 className='text-[2rem] mb-2 font-bold mt-2'>{routineName}</h2>
               </Box>

               <Box className='md:justify-center flex gap-5 px-5'>
                  <Box className='md:py-5 py-2 md:w-[50%] w-[60%] absolute bottom-[1rem] md:bottom-[0.5rem] left-1/2 -translate-x-1/2'>
                     <AddNewButton handleClick={handleOpenNewExercise} buttonTitle='New Exercise'/>
                  </Box>
               </Box>

               <Box className='md:pb-28 bg-transparent rounded-xl w-full h-full flex flex-col overflow-y-auto custom-scrollbar pb-20 px-4'>
                  <Box className='md:px-4 px-2 flex flex-col h-full w-full overflow-y-auto overflow-x-hidden custom-scrollbar gap-3'>
                     {isLoading?(
                        <Box className='flex h-full justify-center place-items-center'>
                           <CircularProgress sx={{fontSize:'60'}}/>
                        </Box>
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
                                 <WorkoutList handleRemove={handleRemove} exercise_id={list.id} remove_key={list.id} key={list.id} title={list.exercise_name} page={2}
                                 setAlertTable={setAlertTable} setStartInterval={setStartInterval}/>
                              </motion.div>
                              ))}
                        </AnimatePresence>
                     )}
                     <Box ref={bottomRef} className='flex justify-center'>
                        {isFetchingNextPage && <CircularProgress size={50} />}
                     </Box>
                  </Box>
               </Box>
            </motion.div>
         </Box>
      )}
   </AnimatePresence>
   {openAddNew && (
      <AddNew onClose={() => {setOpenAddNew(false)}} handleAddNew={(name) => handleNewExercise(String(name))} vis={openAddNew} setAlertTable={setAlertTable} setStartInterval={setStartInterval}
         title='Add New Exercise' buttonTitle='Confirm' section='Exercise Name' placeholder='Enter An Exercise'
      />
   )}
  </>
  )
}
