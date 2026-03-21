'use client'
// React
import { useState, createContext, useContext, useRef, useEffect } from 'react'
// Framer Motion
import { AnimatePresence, motion, useInView } from 'framer-motion'
// Mui
import { Box, CircularProgress } from '@mui/material'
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
         <AnimatePresence>
            <motion.div
               layout
               className='md:ml-[75px] h-[calc(100vh-110px)] px-3 py-2 text-white
                           md:px-5 md:h-[calc(100vh-70px)] select-none'
               key='page'
               initial={{ x: 0, opacity: 0}}
               animate={{ x: 0, opacity: 1 }}
               exit={{ x: 0, opacity: 0 }}
               transition={{ duration: 0.5 }}
            >

            <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Routine</h1>

            <Box className='relative h-full min-h-0 rounded-2xl bg-[#0E1E37] shadow-modern'>
               <Box className='md:p-4 p-2 h-full flex flex-col'>
                  <Box className='md:mb-24 md:px-4 px-2 mb-16 flex flex-col flex-1 w-full overflow-y-auto overflow-x-hidden custom-scrollbar gap-3 '>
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
                                 <WorkoutList key={list.id} remove_key={list.id} handleRemove={handleRemoveRoutine} title={list.routine_name} page={1} setAlertTable={setAlertTable}
                                 setStartInterval={setStartInterval}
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
               <Box className='md:w-[50%] md:py-5 py-2 absolute bottom-[0.5rem] left-1/2 -translate-x-1/2 w-[60%]'>
                  <AddNewButton handleClick={handleOpenNewRoutine} buttonTitle='New Routine'/>
               </Box>
            </Box>
            </motion.div>
         </AnimatePresence>
         
         {openAddNew && (
            <AddNew onClose={() => {setOpenAddNew(false)}} handleAddNew={(name) => handleAddNew(String(name))} vis={openAddNew} 
            title='Add New Routine' buttonTitle='Confirm' section='Routine Name' placeholder='Enter A Routine Name' setAlertTable={setAlertTable} setStartInterval={setStartInterval}/>
         )}
      </userIdContext.Provider>
   )
}

export default Page