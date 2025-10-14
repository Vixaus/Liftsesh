'use client'
// React
import { useEffect, useRef, useState, useMemo } from 'react';
// Supabase
import { supabase } from '@/src/supabase/client';
// Mui
import { Box, CircularProgress } from '@mui/material'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Framer Motion
import { motion, AnimatePresence, useInView } from 'framer-motion'
// Date-fns
import { format, startOfDay, isEqual, isSameDay, subDays, eachDayOfInterval, startOfWeek } from 'date-fns';
// Component
import { AddNewButton } from '../AddNewButton'
import ExerciseHistory from '../ExerciseHistory'
import AddNew from './AddNew';
import AlertPopup from './AlertPopup';
// Hook
import { useFetchData, useFetchStreak, useFetchUserSetting } from '@/src/app/hooks/useFetchData';
// Lib
import { Timestamp } from 'next/dist/server/lib/cache-handlers/types';
// Server Action
import { insert, remove, upsert } from '@/src/app/action/supabaseAction';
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

interface check {
    exerciseName: string
    exercise_id: number
    vis: boolean
    onClose: () => void
}

interface checkRecordList {
    id: number
    created_at: any
    date: string
    rep: number
    weight: number
    note: string
    time: string
}

interface checkStreak {
   created_at: any
   currentStreak: number
   longestStreak: number
   totalWorkouts: number
   thisWeek: number
   restDay: number
   dateStreak: string[]
}

interface checkUserSetting {
   unit_measure: string
}

type checkStreakKey = 'currentStreak' | 'longestStreak' | 'totalWorkouts' | 'thisWeek' | 'restDay'

export default function ManageExercise({exerciseName, exercise_id, vis, onClose}: check) {

   const [visAddNew, setVisAddNew] = useState<boolean>(false)
   const [visible, setVisible] = useState<boolean>(vis)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const user_id = useUIDContext()
   const queryClient = useQueryClient();
   const queryKey = ['routine', user_id];

   // Fetch Data With Inifinite Scroll
   const { data: FetchedList, 
      isLoading, 
      fetchNextPage, 
      hasNextPage, 
      isFetchingNextPage,
   } = useFetchData<checkRecordList>({table: 'exercise_log', eqTo: 'exercise_id', eq: exercise_id, ascending: false})

   
   const bottomRef = useRef<HTMLDivElement | null>(null)
   const inView = useInView(bottomRef, { margin: '0px', amount: 0.5 })

   useEffect(() => {
      if (inView && hasNextPage && !isFetchingNextPage) {
         fetchNextPage()
      }
   }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

   const { data: FetchedUserSetting } = useFetchUserSetting<checkUserSetting>()

   const convertTimeFormat = (time: Timestamp) => {
      const converted =  format(time, "HH:mm")
      return(converted)
   }

   const convertDate = (time: Timestamp) => {
      const converted =  format(time, 'd MMMM yyyy')
      return(converted)
   }

   const { data: FetchedStreak} = useFetchStreak<checkStreak>()

   const getDateStreak = () => {
      const existingDateStreak = FetchedStreak?.dateStreak ?? []
      const currentDate = new Date()

      return [...existingDateStreak, currentDate]

   }

   const calculateRestDay = () => {
      const restDay = FetchedStreak?.restDay ?? 2
    
      const convertedDateStreak =
        FetchedStreak?.dateStreak?.map(d => startOfDay(new Date(d)).getTime()) ?? []
    
      const today = startOfDay(new Date())
    
      if (convertedDateStreak.length === 0) return true
    
      const firstWorkoutMilli = Math.min(...convertedDateStreak)
      const firstWorkout = new Date(firstWorkoutMilli)
    
      const weekStart = startOfDay(startOfWeek(today, { weekStartsOn: 1 }))
    
      const countStart = new Date(Math.max(weekStart.getTime(), firstWorkout.getTime()))
    
      const end = subDays(today, 1)
    
      if (end.getTime() < countStart.getTime()) return true
    
      let missed = 0
      for (const day of eachDayOfInterval({ start: countStart, end })) {
        if (!convertedDateStreak.includes(day.getTime())) {
          missed++
          if (missed > restDay) return false
        }
      }
    
      return true
    }
    

   const getStreak = (arg: checkStreakKey) => {

      const data = FetchedStreak?.[arg] ?? 0

      if(arg === 'currentStreak'){
         const yesterday = subDays(new Date(), 1).toISOString()
         const lastSessionLength = FetchedStreak?.dateStreak?.length ?? 0
         const lastSession = new Date(FetchedStreak?.dateStreak[lastSessionLength - 1] ?? new Date())

         if ( calculateRestDay() && isSameDay(startOfDay(lastSession), yesterday) ) return data + 1
         return 1
      }
      else if(arg === 'longestStreak'){
         if(!calculateRestDay()) return FetchedStreak?.longestStreak ?? 1
         if(FetchedStreak?.longestStreak > FetchedStreak?.currentStreak) return FetchedStreak?.longestStreak
      }
      else if(arg === 'thisWeek'){
         const today = new Date()
         const dayName = format(today, 'EEE')
         if(dayName === 'Mon' || !calculateRestDay()) return 1
      }
      else if(arg === 'restDay'){
         return FetchedStreak?.restDay ?? 2
      }

      return data + 1
   }

   const upsertStreak = async () => {
      // const lastSessionLength = FetchedStreak?.dateStreak?.length ?? 0
      // const lastSession = new Date(FetchedStreak?.dateStreak[lastSessionLength - 1] ?? subDays(new Date(), 1))

      // if(isSameDay(lastSession, new Date().toISOString())) return

      const error = await upsert('streak', 
         {  currentStreak: getStreak('currentStreak'), 
            longestStreak: getStreak('longestStreak'), 
            totalWorkouts: getStreak('totalWorkouts'), 
            thisWeek: getStreak('thisWeek'), 
            dateStreak: getDateStreak(),
            restDay: getStreak('restDay')
         }, 'user_id')

      if(error) throw error

      await queryClient.invalidateQueries({ queryKey: ['streak'] });
   }

   const handleNewLogs = async (rep: number, weight: number, note: string) => {

      if (!rep && !weight) return

      const error = await insert("exercise_log", {exercise_id, user_id, rep, weight, note})

      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to create a new record', alertType: 'error'}])
      }
      else{
         const lastSessionLength = FetchedStreak?.dateStreak?.length ?? 0
          const lastSession = new Date(FetchedStreak?.dateStreak[lastSessionLength - 1] ?? new Date())
         if( isEqual(startOfDay(lastSession), startOfDay(new Date())) ){
            upsertStreak()
         }
         else{
            upsertStreak()
         }
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully created a new record', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }
      setStartInterval(true)
   }

   const handleRemove = async (id: number) => {
      const error = await remove("exercise_log", 'id', id)

      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to remove the new record', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully removed the new record', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }

      setStartInterval(true)
   }

   const handleUpdate = async (id: number, rep: number, weight: number, note: string) => {

      const checkRep = recordList.some((e) => e.rep == rep)
      const checkWeight = recordList.some((e) => e.weight == weight)
      const checkNote = recordList.some((e) => e.note == note)
   
      if(checkRep && checkWeight && checkNote) return
      const { error } = await supabase
         .from("exercise_log")
         .update({rep, weight, note})
         .eq("id" , id)
         .single()

      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to update the new record', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully updated the new record', alertType: 'success'}])
         await queryClient.invalidateQueries({ queryKey });
      }

      setStartInterval(true)
   }

   const handleOpenNewRecord = async (e: any) => {
      e.preventDefault()
      setVisAddNew(true)
   }

   
   const recordList = useMemo(() => {
      if (isLoading || !FetchedList || FetchedList.length === 0) {
         return []
      }

      const converted = FetchedList.map(raw => ({
         ...raw,
         created_at: raw.created_at ? convertDate(raw.created_at) : 'Invalid Date',
         time: raw.created_at ? convertTimeFormat(raw.created_at) : '00:00'
      }))

      const seen = new Set<string>()

      return converted.map(raw => {
         if (seen.has(raw.created_at)) {
            return { ...raw, date: "" }
         } else {
            seen.add(raw.created_at)
            return { ...raw, date: raw.created_at }
         }
      })

   }, [FetchedList, isLoading])

  return (
    <>
   <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} setStartInterval={setStartInterval} startInterval={startInterval}/>
    <AnimatePresence onExitComplete={onClose}>
    {visible && (
        <Box onClick={() => {setVisible(false)}} className="fixed inset-0 z-50 w-screen h-screen flex place-items-center justify-center">
            <motion.div
                layout
                onClick={(e) => {e.stopPropagation()}}
                className="md:h-[90%] relative bg-[#0E1E37] rounded-xl w-[90%] h-[85%] flex flex-col shadow-md shadow-gray-700"
                key='manage'
                initial={{ y: 40, opacity: 0, scale: 0.95}}
                animate={{ y: 0, opacity: 1, scale: 1}}
                exit={{ y: 40, opacity: 0, scale: 0.95}}
                transition={{ duration: 0.1, ease: "easeOut" }}
            >
                <Box className='flex gap-3 m-5 place-items-center'>
                    <button onClick={() => {setVisible(false)}}>
                        <ArrowBackIosIcon sx={{fontSize:28}}/>
                    </button>
                    <h2 className='text-[2rem] mb-2 font-bold mt-2'>{exerciseName}</h2>
                </Box>

                  <Box className='md:justify-center flex gap-5 px-5'>
                    <Box className='md:py-5 py-2 md:w-[50%] w-[60%] absolute bottom-[1rem] md:bottom-[0.5rem] left-1/2 -translate-x-1/2'>
                        <AddNewButton handleClick={handleOpenNewRecord} buttonTitle='New Record'/>
                    </Box>
                </Box>   
                            
                <Box className='md:pb-28 bg-transparent rounded-xl w-full h-full flex flex-col overflow-y-auto custom-scrollbar pb-20 px-4'>
                    <Box className='flex flex-col h-full w-full overflow-auto custom-scrollbar gap-3'>
                        {isLoading?(
                           <Box className='flex h-full justify-center place-items-center'>
                              <CircularProgress sx={{fontSize:'60'}}/>
                           </Box>
                        ):(
                           <AnimatePresence>
                              {recordList.map((list) => (
                                 <motion.div
                                    layout
                                    key={list.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    transition={{ duration: 0.25 }}
                                 >
                                    <ExerciseHistory removeList={handleRemove} upDateList={handleUpdate} key={list.id} exercise_id={list.id} rep={list.rep} weight={list.weight} 
                                                      date={list.date} time={list.time} note={list.note} unit_measure={FetchedUserSetting?.unit_measure}/>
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

    {visAddNew && (
        <AddNew vis={visAddNew} title="Set New Record" buttonTitle='Confirm' onClose={() => setVisAddNew(false)} handleNewRecord={handleNewLogs}
        setAlertTable={setAlertTable} setStartInterval={setStartInterval}
        unit_measure={FetchedUserSetting?.unit_measure}
        />
    )}
    </>
  )
}
