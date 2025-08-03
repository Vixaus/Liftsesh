'use client'
// React
import { useState, createContext, useContext, useRef, useEffect } from 'react'
// Framer Motion
import { AnimatePresence, motion, useInView } from 'framer-motion'
// Mui
import { Box, CircularProgress } from '@mui/material'
// Components
import NavBar from '../components/NavBar'
import WorkoutList from '../components/WorkoutList'
import { AddNewButton } from '../components/AddNewButton'
import AddNew from '../components/Popup/AddNew'
// Hooks
import { useAuthListener } from '../lib/hooks/useAuthListener'
import { useFetchData } from '../lib/hooks/useFetchData'
// Api
import insert from '../api/action/insert'
import remove from '../api/action/remove'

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
      const error = await insert("routine", {user_id, email, routine_name})
      if(!error) return
   }

   const handleRemoveRoutine = async (id: number) => {
      const error = await remove("routine", 'id', id)
      if(!error) return
   }

   useAuthListener()
  
   return (
      <userIdContext.Provider value={user_id}>
         <NavBar/>
         <AnimatePresence>
            <motion.div
               layout
               className='md:ml-[75px] h-[calc(100vh-130px)] px-7 py-2 text-white
                           md:h-[calc(100vh-100px)] select-none'
               key='page'
               initial={{ x: 0, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               exit={{ x: 0, opacity: 0 }}
               transition={{ duration: 0.5 }}
            >

            <h1 className='md:text-[2rem] text-[1.6rem]  font-bold mb-2'>Routine</h1>

            <Box className='relative h-full min-h-0 bg-gray-800 rounded-xl'>
               <Box className='md:p-4 h-full flex flex-col gap-2 overflow-auto scrollbar-hide pb-36 p-2'>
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
                              <WorkoutList key={list.id} remove_key={list.id} handleRemove={handleRemoveRoutine} title={list.routine_name} page={1}
                              />
                           </motion.div>
                        ))}
                     </AnimatePresence>
                  )}
                  <Box ref={bottomRef} className='flex justify-center'>
                     {isFetchingNextPage && <CircularProgress size={50} />}
                  </Box>
               </Box>
               <Box className='absolute bottom-[1rem] md:bottom-[2rem] left-1/2 -translate-x-1/2 w-[80%] py-5'>
                  <AddNewButton handleClick={handleOpenNewRoutine} buttonTitle='New Routine'/>
               </Box>
            </Box>
            </motion.div>
         </AnimatePresence>
         
         {openAddNew && (
            <AddNew onClose={() => {setOpenAddNew(false)}} handleAddNew={handleAddNew} vis={openAddNew} 
            title='Add New Routine' buttonTitle='New Routine' section='Routine Name' placeholder='Enter A Routine Name'/>
         )}
      </userIdContext.Provider>
   )
}

export default Page