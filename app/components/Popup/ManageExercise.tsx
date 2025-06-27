'use client'
// React
import { useEffect, useState } from 'react';
// Supabase
import { supabase } from '@/supabase/client';
// Mui
import { Box } from '@mui/material'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Date-fns
import { format } from 'date-fns';
// Component
import { AddNewButton } from '../AddNewButton'
import ExerciseHistory from '../ExerciseHistory'
import AddNew from './AddNew';
// Lib
import { hoverScaleMui } from '../../lib/hoverScaleMui'
import { Timestamp } from 'next/dist/server/lib/cache-handlers/types';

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

export default function ManageExercise({exerciseName, exercise_id, vis, onClose}: check) {

    const [visAddNew, setVisAddNew] = useState<boolean>(false)
    const [visible, setVisible] = useState<boolean>(vis)
    const [recordList, setRecordList] = useState<checkRecordList[]>([])
    const [userId, setUserId] = useState<string>()

    const fetchSession =  async () => {
        const CurrentSession = await supabase.auth.getSession()
        const userSession = CurrentSession.data.session

        setUserId(userSession?.user.id)
    }

    const fetchData = async () => {
        const { error, data } = await supabase
          .from("exercise_log")
          .select(`
                id,
                exercise_id,
                created_at,
                rep,
                weight,
                note

            `)
          .eq("exercise_id", exercise_id)
          .order("id", {ascending: false})
    
        if (error) {
          console.error(error.message)
          return
        }
        else {
          const converted = data.map(raw => ({...raw, created_at: convertDate(raw.created_at), time: convertTimeFormat(raw.created_at)}))
          const seen = new Set()
          const finalLog = converted.map(raw => {
            if (seen.has(raw.created_at)) {
                return { ...raw, date: "" };
            }else {
                seen.add(raw.created_at)
                return {...raw, date: raw.created_at}
            }
            }
          )
          setRecordList(finalLog)
        }
    }

    const convertTimeFormat = (time: Timestamp) => {
        const converted =  format(time, "HH:mm")
        return(converted)
    }

    const convertDate = (time: Timestamp) => {
        const converted =  format(time, 'd MMMM yyyy')
        return(converted)
    }

    const handleNewLogs = async (rep: number, weight: number, note: string) => {

        if (!rep && !weight) return

        const { error } = await supabase
            .from("exercise_log")
            .insert({exercise_id: exercise_id, user_id: userId, rep, weight, note})

        if (error) {
            console.log(error)
        }
    }

    const handleRemove = async (id: number) => {
        const { error } = await supabase
            .from("exercise_log")
            .delete()
            .eq("id", id)

        if (error) {
            console.error(error.message)
            return
        }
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

        if (error){
            console.log(error)
            return
        }

    }

    useEffect(() => {
        const channel = supabase.channel(`exercise_log-channel-${exercise_id}`)
        channel
            .on(
            "postgres_changes", 
            {event: "*", schema: "public", table: "exercise_log"}, 
            (payload) => {
            if(payload.eventType === "INSERT"){

                const newLog = {
                    ...payload.new as checkRecordList,
                    created_at: convertDate(payload.new.created_at),
                    time: convertTimeFormat(payload.new.created_at)
                };
                
                setRecordList((prevRecordList) => {
                    const list = [newLog, ...prevRecordList];
                    const seen = new Set();
                    const finalLog = list.map(raw => {
                        if (seen.has(raw.created_at)) {
                            return { ...raw, date: "" };
                        }else {
                            seen.add(raw.created_at);
                            return { ...raw, date: raw.created_at };
                        }
                    });
                    return finalLog;
                });

                }
                else if(payload.eventType === "DELETE"){
                    const oldList = payload.old
                    setRecordList((prev) => {
                        const filteredList = prev.filter(exercise => exercise.id !== oldList.id);
                        const seen = new Set();
                        const finalLog = filteredList.map(raw => {
                        if (seen.has(raw.created_at)) {
                            return { ...raw, date: "" };
                        }else {
                            seen.add(raw.created_at);
                            return { ...raw, date: raw.created_at };
                        }
                    });
                    return finalLog;
                        
                    });
                }
                else if(payload.eventType === "UPDATE"){
                    const updatedId = payload.new.id
                    const updatedRep= payload.new.rep
                    const updatedWeight = payload.new.weight
                    const upadtedNote = payload.new.note
                    setRecordList((prev) => prev.map( exercise => 
                    exercise.id === updatedId ? 
                    { ...exercise, rep: updatedRep, weight: updatedWeight, note: upadtedNote }
                    : exercise
                    ))
                }
            })
            .subscribe()

        return () => {
            channel.unsubscribe();
        };
    },[exercise_id]);

    useEffect(() => {
        fetchSession();
        fetchData();
    }, []);

  return (
    <>
    <AnimatePresence onExitComplete={onClose}>
    {visible && (
        <Box onClick={() => {setVisible(false)}} className='fixed inset-0 z-50 h-screen flex place-items-center justify-center text-white bg-transparent'>
            <motion.div
                layout
                onClick={(e) => {e.stopPropagation()}}
                className="md:h-[80%] relative bg-gray-800 rounded-xl w-[90%] h-[80%] flex flex-col shadow-md shadow-gray-700"
                key='manage'
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                <Box className='flex gap-3 mt-9 m-5 place-items-center'>
                    <button onClick={() => {setVisible(false)}}>
                        <ArrowBackIosIcon sx={{fontSize:28, ...hoverScaleMui(1.2)}}/>
                    </button>
                    <h1 className='text-[1.5rem] font-bold'>{exerciseName}</h1>
                </Box>
                <Box className='md:justify-center flex gap-5 px-5'>
                    
                    <button className='md:w-[50%] absolute bottom-0 left-1/2 -translate-x-1/2 py-5' onClick={() => setVisAddNew(true)}>
                        <AddNewButton title='Record New Exercise'/>
                    </button>
                </Box>               
                <Box className='bg-transparent rounded-xl w-full h-full flex flex-col overflow-auto scrollbar-hide pb-24 px-6 py-2'>
                    <Box className='flex flex-col h-full w-full overflow-auto scrollbar-hide gap-3'>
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
                                                    date={list.date} time={list.time} note={list.note}/>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </Box>
                </Box>
            </motion.div>
        </Box>
    )}
   </AnimatePresence>

    {visAddNew && (
        <AddNew vis={visAddNew} title="Set New Record" onClose={() => setVisAddNew(false)} handleNewRecord={handleNewLogs}
        />
    )}
    </>
  )
}
