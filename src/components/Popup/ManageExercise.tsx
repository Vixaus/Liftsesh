'use client'
// React
import { useEffect, useRef, useState, useMemo } from 'react';
// Supabase
import { supabase } from '@/src/supabase/client';
// Mui
import { Box, CircularProgress } from '@mui/material'
// Framer Motion
import { motion, AnimatePresence, useInView } from 'framer-motion'
// Date-fns
import { format, startOfDay, isEqual, isSameDay, subDays, eachDayOfInterval, startOfWeek } from 'date-fns';
// Component
import { AddNewButton } from '../AddNewButton'
import ExerciseHistory from '../ExerciseHistory'
import AddNew from './AddNew';
import AlertPopup from './AlertPopup';
import PopupShell from './PopupShell';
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
         const lastSession = new Date(FetchedStreak?.dateStreak?.[lastSessionLength - 1] ?? new Date())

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

      const error = await upsert('streak', 
         {  
            user_id,
            currentStreak: getStreak('currentStreak'), 
            longestStreak: getStreak('longestStreak'), 
            totalWorkouts: getStreak('totalWorkouts'), 
            thisWeek: getStreak('thisWeek'), 
            dateStreak: getDateStreak(),
            restDay: getStreak('restDay')
         }
         , 'user_id')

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
         const lastSession = new Date(FetchedStreak?.dateStreak?.[lastSessionLength - 1] ?? new Date())
         if( isEqual(startOfDay(lastSession), startOfDay(new Date())) ){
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
      <PopupShell key='manage' onDismiss={() => setVisible(false)} title={exerciseName} className='max-w-3xl h-[85dvh]'>
         <Box className='flex-1 min-h-0 overflow-y-auto overflow-x-hidden custom-scrollbar px-3 md:px-4'>
            {isLoading?(
               <Box className='flex h-full justify-center place-items-center'>
                  <CircularProgress/>
               </Box>
            ): recordList.length > 0 ? (
               <Box className='flex flex-col pb-3'>
                  <AnimatePresence>
                     {recordList.map((list) => (
                        <motion.div
                           layout
                           key={list.id}
                           initial={{ opacity: 0, y: 6 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: 6 }}
                           transition={{ duration: 0.2 }}
                        >
                           <ExerciseHistory removeList={handleRemove} upDateList={handleUpdate} key={list.id} exercise_id={list.id} rep={list.rep} weight={list.weight}
                                             date={list.date} time={list.time} note={list.note} unit_measure={FetchedUserSetting?.unit_measure}/>
                        </motion.div>
                     ))}
                  </AnimatePresence>
               </Box>
            ) : (
               <Box className='flex h-full flex-col items-center justify-center text-center px-6'>
                  <p className='text-ls-ink font-medium'>No sets logged yet</p>
                  <p className='mt-1 text-sm text-ls-muted'>Log your first set to start tracking progress.</p>
               </Box>
            )}
            <Box ref={bottomRef} className='flex justify-center'>
               {isFetchingNextPage && <CircularProgress size={24} />}
            </Box>
         </Box>
         <Box className='px-5 py-4 md:px-6 border-t border-white/[0.06] flex justify-center'>
            <Box className='w-full sm:w-72'>
               <AddNewButton handleClick={handleOpenNewRecord} buttonTitle='New Record'/>
            </Box>
         </Box>
      </PopupShell>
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
