// React
import React, { useState } from 'react'
// Mui
import { Box } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import TextField from '@mui/material/TextField';
import CheckIcon from '@mui/icons-material/Check';
// Lib
import { hoverScale } from '../lib/hoverScale';
import { muiTextArea } from '../lib/muiTextArea';


interface check{
  removeList: (id: number) => void
  upDateList: (id: number, rep: number, weight: number) => void
  exercise_id: number
  rep: number
  weight: number
  date: string
  time: string
}

const ExerciseHistory = ({ removeList,  upDateList, exercise_id, rep, weight, date, time}: check) => {

  const [openEdit, setOpenEdit] = useState<boolean>(false)
  const [newRep, setNewRep] = useState<any>(rep)
  const [newWeight, setNewWeight] = useState<any>(weight)

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpenEdit(false)
    upDateList(exercise_id, newRep, newWeight)
  }

  return (
    <>
      {date? (
        <h1 className='md:text-xl ml-1 mb-2'>{date}</h1>
      ) : null}
      <Box className='md:text-xl md:px-10 md:py-3 flex place-items-center bg-gray-700/50 rounded-lg py-2 px-3 border-b-2 border-white/20'>
          <h1>{time}</h1>
          <Box component='form' onSubmit={(e) => handleEdit(e)} className='md:gap-10 flex flex-1 flex-row-reverse place-items-center font-bold'>
              <Box className='flex gap-2'>
                {openEdit? (
                  <button type='submit' className={`bg-green-500 size-[30px] rounded-lg flex place-items-center justify-center ${hoverScale}
                      hover:scale-110`}>
                  <CheckIcon sx={{color:'white'}}/>
                </button>
                ):(
                  <Box onClick={() => {setOpenEdit(true)}} className={`bg-yellow-500 size-[30px] rounded-lg flex place-items-center justify-center cursor-pointer ${hoverScale}
                      hover:scale-110`}>
                  <EditIcon sx={{color:'white'}}/>
                </Box>
                )  
                }
                <Box onClick={() => removeList(exercise_id)} className={`bg-red-600 size-[30px] rounded-lg flex place-items-center justify-center cursor-pointer ${hoverScale}
                        hover:scale-110`}>
                  <CloseIcon sx={{color:'white'}}/>
                </Box>
              </Box>
            {openEdit ? (
              <>

                <TextField
                  id='editWeight'
                  onChange={(e) => setNewWeight(e.target.value)}
                  placeholder='0'
                  slotProps={{
                    htmlInput:{
                      type:'number',
                      step: "any",
                      defaultValue: newWeight,
                      min: 0,
                      max: 9999
                    }
                  }}
                  sx={{
                    width:{
                      xs: '55px',
                      md: '200px'
                    },
                    '& input': {
                    padding: '4px',
                    textAlign: 'center', 
                    },
                    ...muiTextArea
                  }}
                />
                
                <TextField
                  id='editRep'
                  onChange={(e) => setNewRep(e.target.value)}
                  placeholder='0'
                  slotProps={{
                    htmlInput:{
                      type:'number',
                      step: "any",
                      defaultValue: newRep,
                      min: 0,
                      max: 9999
                    }
                  }}
                  sx={{
                    width:{
                      xs: '55px',
                      md: '200px'
                    },
                    '& input': {
                    padding: '4px',
                    textAlign: 'center', 
                    },
                    ...muiTextArea
                  }}
                />
              </>
            ):(
              <>
              <Box className='flex gap-1'>
                <h1>{weight}</h1>
                <h1 className='mr-3'>kg</h1>
              </Box>
              <Box className='flex gap-1'>
                <h1>{rep}</h1>
                <h1 className='mr-2'>rep</h1>
              </Box>
              </>
            )}
          </Box>
      </Box>
    </>
  )
}

export default ExerciseHistory