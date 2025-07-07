'use client'
// React
import { useEffect, useState, createContext, useContext } from 'react'
// Supabase
import { supabase } from '@/supabase/client'
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
// Components
import NavBar from '../components/NavBar'
import WorkoutList from '../components/WorkoutList'
import { AddNewButton } from '../components/AddNewButton'
import AddNew from '../components/Popup/AddNew'
// Hooks
import useAuthListener from '../lib/hooks/useAuthListener'
// Api
import insert from '../api/action/insert'
import remove from '../api/action/remove'

interface checkRoutine{
  id: number
  routine_name: string
}

const userIdContext = createContext(null)
export function useUIDContext(){
   return useContext(userIdContext)
}

const Page = ({ FetchedList, user_id, email }: any ) => {

  const [openAddNew, setOpenAddNew] = useState<boolean>(false)
  const [routineList, setRoutineList] = useState<checkRoutine[]>(FetchedList)

  const handleOpenNewRoutine = async (e: any) => {
    e.preventDefault()
    setOpenAddNew(true)
  }

   const handleAddNew =  async (routine_name: string) => {
      const error = await insert("routine", {user_id, email, routine_name})
      if(!error) return
      console.log(error)
   }

   const handleRemoveRoutine = async (id: number) => {
      const error = await remove("routine", 'id', id)
      if(!error) return
      console.log(error)
  }

  useEffect(()=>{
    const channel = supabase.channel(`routine-channel`)
    channel
      .on(
        "postgres_changes", 
        {event: "*", schema: "public", table: "routine"}, 
        (payload) => {
          if(payload.eventType === "INSERT"){
            setRoutineList((prev) => [...prev, payload.new as checkRoutine])
          }
          else if(payload.eventType === "DELETE"){
            const oldKey = payload.old.id
            setRoutineList((prev) => prev.filter( exercise => exercise.id !== oldKey))
          }
          else if(payload.eventType === "UPDATE"){
            const updatedId = payload.new.id
            const updatedName = payload.new.routine_name
            setRoutineList((prev) => prev.map( routine => 
                routine.id === updatedId ? 
                { ...routine, routine_name: updatedName }
                : routine
            ))
          }
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe();
    };
  },[])

  useAuthListener()
  
  return (
    <userIdContext.Provider value={user_id}>
      <NavBar/>
      <AnimatePresence>
         <motion.div
            layout
            className='md:ml-[75px] h-[calc(100vh-130px)] px-7 py-2 text-white
                        md:h-[calc(100vh-100px)]'
            key='page'
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
         >

         <h1 className='md:text-[2rem] text-[1.6rem]  font-bold mb-2'>Routine</h1>

         <Box className='relative h-full min-h-0 bg-gray-800 rounded-xl'>
            <Box className='md:p-4 h-full flex flex-col gap-2 overflow-auto scrollbar-hide pb-36 p-2'>
               <AnimatePresence>
               {routineList.map((list) => (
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

            </Box>
            <button onClick={(e) => {handleOpenNewRoutine(e)}} className='md:w-[70%] md:bottom-[2rem] bottom-[1rem] absolute left-1/2 -translate-x-1/2 py-5 '>
               <AddNewButton title='New Routine'/>
            </button>
         </Box>
         </motion.div>
      </AnimatePresence>
      
      {openAddNew && (
         <AddNew onClose={() => {setOpenAddNew(false)}} handleAddNew={handleAddNew} vis={openAddNew} 
         title='Configure Routine' section='Routine Name' placeholder='Enter A Routine Name'/>
      )}
    </userIdContext.Provider>
  )
}

export default Page