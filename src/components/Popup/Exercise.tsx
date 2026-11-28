'use client'
// React
import { useEffect, useRef, useState } from 'react'
// Mui
import { Box, CircularProgress } from '@mui/material'
// Framer Motion
import { motion, AnimatePresence, useInView } from 'framer-motion'
// Components
import WorkoutList from '../WorkoutList'
import { AddNewButton } from '../AddNewButton'
import AddNew from './AddNew';
import AlertPopup from './AlertPopup';
import PopupShell from './PopupShell';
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
         <PopupShell key='exercise' onDismiss={() => setVisible(false)} title={routineName} className='max-w-3xl h-[85dvh]'>
            <Box className='flex-1 min-h-0 overflow-y-auto overflow-x-hidden custom-scrollbar px-3 md:px-4'>
               {isLoading?(
                  <Box className='flex h-full justify-center place-items-center'>
                     <CircularProgress/>
                  </Box>
               ): exerciseList && exerciseList.length > 0 ? (
                  <Box className='flex flex-col gap-2 pb-3'>
                     <AnimatePresence>
                        {exerciseList.map((list) => (
                           <motion.div
                              layout
                              key={list.id}
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.2 }}
                           >
                              <WorkoutList handleRemove={handleRemove} exercise_id={list.id} remove_key={list.id} key={list.id} title={list.exercise_name} page={2}
                              setAlertTable={setAlertTable} setStartInterval={setStartInterval}/>
                           </motion.div>
                           ))}
                     </AnimatePresence>
                  </Box>
               ) : (
                  <Box className='flex h-full flex-col items-center justify-center text-center px-6'>
                     <p className='text-ls-ink font-medium'>No exercises in this routine yet</p>
                     <p className='mt-1 text-sm text-ls-muted'>Add one to start logging sets.</p>
                  </Box>
               )}
               <Box ref={bottomRef} className='flex justify-center'>
                  {isFetchingNextPage && <CircularProgress size={24} />}
               </Box>
            </Box>
            <Box className='px-5 py-4 md:px-6 border-t border-white/[0.06] flex justify-center'>
               <Box className='w-full sm:w-72'>
                  <AddNewButton handleClick={handleOpenNewExercise} buttonTitle='New Exercise'/>
               </Box>
            </Box>
         </PopupShell>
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
