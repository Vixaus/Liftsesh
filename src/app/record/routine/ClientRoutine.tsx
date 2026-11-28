'use client'
// React
import { useState, createContext, useContext, useRef, useEffect } from 'react'
// Framer Motion
import { AnimatePresence, motion, useInView } from 'framer-motion'
// Mui
import { Box, CircularProgress, Skeleton } from '@mui/material'
// Components
import NavBar from '../../../components/Navbar/NavBar'
import WorkoutList from '../../../components/WorkoutList'
import { AddNewButton } from '../../../components/AddNewButton'
import AddNew from '../../../components/Popup/AddNew'
import AlertPopup from '@/src/components/Popup/AlertPopup'
// Hooks
import { useAuthListener } from '../../hooks/useAuthListener'
import { useFetchData } from '../../hooks/useFetchData'
// Server Action
import { insert, remove } from '../../action/supabaseAction'
// React Query
import { useQueryClient } from '@tanstack/react-query'


type alert = 'success' | 'info' | 'warning' | 'error'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

interface checkRoutine {
  id: number
  routine_name: string
}

const userIdContext = createContext(null)

export function useUIDContext(){
   return useContext(userIdContext)
}

const Page = ({ user_id, email }: any ) => {

   const [openAddNew, setOpenAddNew] = useState<boolean>(false)
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])
   const queryClient = useQueryClient();
   const queryKey = ['routine', user_id];

   // Fetch Data With Inifinite Scroll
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


   const handleOpenNewRoutine = async (e: any) => {
      e.preventDefault()
      setOpenAddNew(true)
   }

   const handleAddNew =  async (routine_name: string) => {
      const error = await insert("routine", {email, user_id, routine_name})
      if(error?.code === '23505'){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'A routine with this name already exists', alertType: 'error'}])
      }
      else if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to create a new routine', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully created a new routine', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }

      setStartInterval(true)
   }

   const handleRemoveRoutine = async (id: number) => {
      const error = await remove("routine", 'id', id)
       if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to remove the routine', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully removed the routine', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }

      setStartInterval(true)
   }

   useAuthListener()
  
   return (
      <userIdContext.Provider value={user_id}>
         <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
         <NavBar/>
         <motion.main
            className='ls-page select-none'
            key='page'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
         >
            <Box className='w-full max-w-4xl mx-auto flex flex-col gap-4 md:gap-5'>
               <Box className='flex items-end justify-between gap-4 mb-2'>
                  <Box>
                     <h1 className='ls-page-title'>Routine</h1>
                     <p className='ls-page-subtitle'>Open a routine to add exercises and log your sets.</p>
                  </Box>
                  <Box className='shrink-0 max-sm:hidden'>
                     <AddNewButton handleClick={handleOpenNewRoutine} buttonTitle='New Routine'/>
                  </Box>
               </Box>

               <Box component='section' aria-label='Your routines' className='ls-card p-2 md:p-3'>
                  {isLoading?(
                     <Box className='flex flex-col gap-2' aria-busy='true'>
                        {[0, 1, 2].map((i) => <Skeleton key={i} variant='rounded' height={58} sx={{ borderRadius: '12px' }} />)}
                     </Box>
                  ): routineList && routineList.length > 0 ? (
                     <Box className='flex flex-col gap-2'>
                        <AnimatePresence initial={false}>
                           {routineList.map((list) => (
                              <motion.div
                                 layout
                                 key={list.id}
                                 initial={{ opacity: 0, y: -6 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 exit={{ opacity: 0, y: 6 }}
                                 transition={{ duration: 0.2 }}
                              >
                                 <WorkoutList key={list.id} remove_key={list.id} handleRemove={handleRemoveRoutine} title={list.routine_name} page={1} setAlertTable={setAlertTable}
                                 setStartInterval={setStartInterval}
                                 />
                              </motion.div>
                           ))}
                        </AnimatePresence>
                     </Box>
                  ) : (
                     <Box className='flex flex-col items-center justify-center text-center py-14 px-6'>
                        <p className='text-ls-ink font-medium'>No routines yet</p>
                        <p className='mt-1 text-sm text-ls-muted'>Create a routine like &ldquo;Push day&rdquo; or &ldquo;Legs&rdquo; to get started.</p>
                     </Box>
                  )}
                  <Box ref={bottomRef} className='flex justify-center'>
                     {isFetchingNextPage && <CircularProgress size={24} />}
                  </Box>
               </Box>

               <Box className='sm:hidden sticky bottom-4'>
                  <AddNewButton handleClick={handleOpenNewRoutine} buttonTitle='New Routine'/>
               </Box>
            </Box>
         </motion.main>

         {openAddNew && (
            <AddNew onClose={() => {setOpenAddNew(false)}} handleAddNew={(name) => handleAddNew(String(name))} vis={openAddNew}
            title='Add New Routine' buttonTitle='Confirm' section='Routine Name' placeholder='Enter A Routine Name' setAlertTable={setAlertTable} setStartInterval={setStartInterval}/>
         )}
      </userIdContext.Provider>
   )
}

export default Page
