'use client'

// React
import { useState } from 'react';
// supabase
import { supabase } from '@/supabase/client';
// Mui
import { Box } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// Lib
import { hoverScale } from '../lib/hoverScale';
// Components
import Exercise from './Popup/Exercise'
import ManageExercise from './Popup/ManageExercise'
import AddNew from './Popup/AddNew';

interface workout{
    handleRemove?: (id: number) => void
    exercise_id?: number
    remove_key?: number
    title?: string
    edit?: string
    page?: number
    time?: string
}

const IconBg = "size-[30px] rounded-lg flex place-items-center justify-center"

const WorkoutList = ({handleRemove = () => null, exercise_id = 0, remove_key = 0, title='Leg day', edit='Manage', page=1, time}: workout) => {

    const [visPage1, setPage1] = useState<boolean>(false)
    const [visPage2, setPage2] = useState<boolean>(false)
    const [visAddNew1, setvisAddNew1] = useState<boolean>(false)
    const [visAddNew2, setvisAddNew2] = useState<boolean>(false)

    const handleManage = () => {
    if (page === 1) {
        setPage1(true);
    } else {
        setPage2(true);
    }
    }


    const handleEdit = () => {
    if (page === 1) {
        setvisAddNew1(true);
    } else {
        setvisAddNew2(true);
    }
    }

    const handleEditRoutine = async (name: string) => {
        if(title === name) return

        const { error } = await supabase
            .from("routine")
            .update({routine_name: name})
            .eq("id" , remove_key)
            .single()

        if (error){
            console.log(error)
            return
        }
    }

    const handleEditExercise = async (name: string) => {
        if(title === name) return

        const { error } = await supabase
            .from("exercise")
            .update({exercise_name: name})
            .eq("id" , remove_key)
            .single()

        if (error){
            console.log(error)
            return
        }
    }

  return (
    <>
        <Box onClick={handleManage} className='flex flex-col gap-10 border-b-2 border-white/25 py-2 place-items-center cursor-pointer'>
            <Box className='md:gap-4 w-full h-[70px] flex gap-2 place-items-center ml-7 mr-7 bg-black/10 p-5 rounded-lg'>
                    <h1 className='text-lg truncate max-w-full overflow-hidden whitespace-nowrap'>{title}</h1>
                <Box className='md:gap-3 w-full flex flex-1 flex-row-reverse place-items-center gap-2'>
                    {page !== 0? (
                        <>
                        <Box className='-rotate-90'>
                            <KeyboardArrowDownIcon 
                                sx={{
                                    color:'white', 
                                    opacity: 0.8,
                                    fontSize: {
                                        xs: 26,
                                        md: 30
                                    }
                                }}/>
                        </Box>

                        <button onClick={(e) => {
                                handleRemove(remove_key),
                                e.stopPropagation()
                            }}
                            className={`bg-red-600 ${IconBg} ${hoverScale}`}>
                            <CloseIcon sx={{color:'white'}}/>
                        </button>

                       <button onClick={(e) => {
                                handleEdit(),
                                e.stopPropagation()
                            }} 
                            className={`bg-yellow-500 ${IconBg} ${hoverScale}`}>

                            <EditIcon sx={{color: 'white'}}/>
                        </button>

                        </>
                    ):(
                        <Box className='flex gap-2 text-white/70'>
                            <h1 className='font-normal'>{time}</h1>
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>

        {page === 1 && visPage1 ? (
            <Exercise routine_id={remove_key} vis={visPage1} onClose={() => setPage1(false)}/>
        ): page === 2 && visPage2 ? (
            <ManageExercise exerciseName={title} exercise_id={exercise_id} vis={visPage2} onClose={() => setPage2(false)} />
        ): page === 1 && visAddNew1 ? (
            <AddNew vis={visAddNew1} title="Edit Routine Name" section="Routine Name" placeholder="New Routine Name" 
                    onClose={() => setvisAddNew1(false)} handleAddNew={handleEditRoutine}
            />
        ): page === 2 && visAddNew2 ? (
            <AddNew vis={visAddNew2} title="Edit Exercise Name" section="Exercise Name" placeholder="New Exercise Name" 
                    onClose={() => setvisAddNew2(false)} handleAddNew={handleEditExercise}
            />
        ):(
            null
        )
        }
    </>
  )
}

export default WorkoutList