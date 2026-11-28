'use client'

// React
import { useState } from 'react';
// Mui
import { Box } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ShowChartIcon from '@mui/icons-material/ShowChart';
// Components
import Exercise from './Popup/Exercise'
import ManageExercise from './Popup/ManageExercise'
import AddNew from './Popup/AddNew';
import ChartPopup from './Popup/ChartPopup';
// Action
import { update } from '@/src/app/action/supabaseAction';


type AlertType = 'success' | 'info' | 'warning' | 'error'
interface AlertItem {
  id: number
  message: string
  alertType: AlertType
}


interface workout{
    handleRemove?: (id: number) => void
    exercise_id?: number
    remove_key?: number
    title?: string
    page?: number
    time?: string
    setAlertTable?: (updater: (prev: AlertItem[]) => AlertItem[]) => void
    setStartInterval?: (arg: any) => void
}

const WorkoutList = ({handleRemove = () => null, exercise_id = 0, remove_key = 0, title='Leg day', page=1, time, setStartInterval, setAlertTable}: workout) => {

   const [visPage1, setPage1] = useState<boolean>(false)
   const [visPage2, setPage2] = useState<boolean>(false)
   const [visAddNew1, setVisAddNew1] = useState<boolean>(false)
   const [visAddNew2, setVisAddNew2] = useState<boolean>(false)
   const [visChart, setVisChart] = useState<boolean>(false)

   const handleManage = () => {
   if (page === 1) {
      setPage1(true);
   } else {
      setPage2(true);
      }
   }


   const handleEdit = () => {
      if (page === 1) {
         setVisAddNew1(true);
      } else {
         setVisAddNew2(true);
      }
   }

   const handleEditRoutine = async (name: string) => {
      if(title === name) return

      const error = await update("routine", {routine_name: name}, "id", remove_key)

      if(error){
         setAlertTable?.((e) => [...e, {id: Date.now(), message: 'Failed to update the exercise name', alertType: 'error'}])
      }
      else{
         setAlertTable?.((e) => [...e, {id: Date.now(), message: 'Successfully updated the routine name', alertType: 'success'}])
      }

      setStartInterval?.(true)
   }

   const handleEditExercise = async (name: string) => {
      if(title === name) return

      const error = await update("exercise", {exercise_name: name}, "id", remove_key)

      if(error){
         setAlertTable?.((e) => [...e, {id: Date.now(), message: 'Failed to update the exercise name', alertType: 'error'}])
      }
      else{
         setAlertTable?.((e) => [...e, {id: Date.now(), message: 'Successfully updated the exercise name', alertType: 'success'}])
      }

      setStartInterval?.(true)
   }

  return (
    <>
        <Box
            {...(page !== 0 && {
                role: 'button',
                tabIndex: 0,
                onClick: handleManage,
                onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleManage() } },
            })}
            className={`group ls-row flex items-center gap-2 min-h-[56px] md:min-h-[60px] pl-4 pr-2
                        ${page !== 0 ? 'cursor-pointer transition-colors duration-150 hover:bg-ls-raised hover:border-white/[0.1]' : ''}`}
        >
            <h3 className='flex-1 min-w-0 truncate text-[15px] md:text-base font-medium text-ls-ink'>{title}</h3>
            {page !== 0? (
                <Box className='flex items-center gap-0.5'>
                    {page === 2 && (
                        <button type='button' aria-label={`Progress chart for ${title}`} title='Progress chart'
                            onClick={(e) => { setVisChart(true); e.stopPropagation(); }}
                            className='ls-icon-btn'>
                            <ShowChartIcon sx={{ fontSize: 20 }}/>
                        </button>
                    )}
                    <button type='button' aria-label={`Rename ${title}`} title='Rename'
                        onClick={(e) => { handleEdit(); e.stopPropagation(); }}
                        className='ls-icon-btn'>
                        <EditIcon sx={{ fontSize: 18 }}/>
                    </button>
                    <button type='button' aria-label={`Delete ${title}`} title='Delete'
                        onClick={(e) => { handleRemove(remove_key); e.stopPropagation(); }}
                        className='ls-icon-btn-danger'>
                        <DeleteOutlineIcon sx={{ fontSize: 20 }}/>
                    </button>
                    <ChevronRightIcon sx={{ fontSize: 22 }} className='ml-1 text-ls-subtle transition-transform duration-150 group-hover:translate-x-0.5'/>
                </Box>
            ):(
                time ? <span className='pr-2 text-sm text-ls-muted'>{time}</span> : null
            )}
        </Box>
        {page === 1 && visPage1 ? (
            <Exercise routine_id={remove_key}  routineName={title} vis={visPage1} onClose={() => setPage1(false)}/>
        ): page === 2 && visPage2 ? (
            <ManageExercise exerciseName={title} exercise_id={exercise_id} vis={visPage2} onClose={() => setPage2(false)} />
        ): page === 1 && visAddNew1 ? (
            <AddNew vis={visAddNew1} title="Edit Routine Name" buttonTitle='Change' section="Routine Name" placeholder="New Routine Name" 
                    onClose={() => setVisAddNew1(false)} handleAddNew={(name) => handleEditRoutine(String(name))}
            />
        ): page === 2 && visAddNew2 ? (
            <AddNew vis={visAddNew2} title="Edit Exercise Name" section="Exercise Name" buttonTitle='Change' placeholder="New Exercise Name" 
                    onClose={() => setVisAddNew2(false)} handleAddNew={(name) => handleEditExercise(String(name))}
            />
        ): page === 2 && visChart?(
            <ChartPopup vis={visChart} exercise_id={remove_key} exerciseName={title} onClose={() => setVisChart(false)}/>
        ):(
         null
        )
        }
    </>
  )
}

export default WorkoutList