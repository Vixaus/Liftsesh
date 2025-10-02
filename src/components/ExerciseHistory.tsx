// React
import React, { useState } from 'react'
// Mui
import { Box } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import TextField from '@mui/material/TextField';
import CheckIcon from '@mui/icons-material/Check';
// Lib
import { muiTextArea } from '../lib/muiTextArea';


interface check{
  removeList: (id: number) => void
  upDateList: (id: number, rep: number, weight: number, note: string) => void
  exercise_id: number
  rep: number
  weight: number
  date: string
  time: string
  note: string
  unit_measure: string
}

const ExerciseHistory = ({ removeList,  upDateList, exercise_id, rep, weight, date, time, note, unit_measure}: check) => {

  const [openEdit, setOpenEdit] = useState<boolean>(false)
  const [newRep, setNewRep] = useState<any>(rep)
  const [newWeight, setNewWeight] = useState<any>(weight)
  const [newNote, setNewNote] = useState<any>("")

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpenEdit(false)
    upDateList(exercise_id, newRep, newWeight, newNote)
  }

  return (
    <>
      {date? (
        <h4 className='md:text-xl ml-1 mb-2 text-white font-semibold'>{date}</h4>
      ) : null}
      <Box className={`md:text-xl md:px-5 md:py-3 flex place-items-center glass-dark rounded-t-lg py-2 px-3 shadow-modern`}>
          <span className='text-white'>{time}</span>
          <Box component='form' onSubmit={(e) => handleEdit(e)} className='md:gap-10 flex flex-1 flex-row-reverse place-items-center font-bold'>
              <Box className='flex gap-2'>
                {openEdit? (
                  <button type='submit' className={`bg-gradient-to-r from-green-500 to-green-600 size-[30px] rounded-lg flex place-items-center justify-center hover-scale-110 shadow-modern transition-all duration-200`}>
                  <CheckIcon sx={{color:'white'}}/>
                </button>
                ):(
                  <Box onClick={() => {setOpenEdit(true)}} className={`bg-gradient-to-r from-yellow-500 to-yellow-600 size-[30px] rounded-lg flex place-items-center justify-center cursor-pointer hover-scale-110 shadow-modern transition-all duration-200`}>
                  <EditIcon sx={{color:'white'}}/>
                </Box>
                )  
                }
                <Box onClick={() => removeList(exercise_id)} className={`bg-gradient-to-r from-red-500 to-red-600 size-[30px] rounded-lg flex place-items-center justify-center cursor-pointer hover-scale-110 shadow-modern transition-all duration-200`}>
                  <CloseIcon sx={{color:'white'}}/>
                </Box>
              </Box>
            {openEdit ? (
              <Box className='flex gap-2 mr-2'>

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
                      xs: '60px',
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
                      xs: '60px',
                      md: '200px'
                    },
                    '& input': {
                    padding: '4px',
                    textAlign: 'center', 
                    },
                    ...muiTextArea
                  }}
                />
                
              </Box>
            ):(
              <>
              <Box className='flex gap-1'>
                <span className='text-white'>{weight}</span>
                <span className='mr-3 text-white/70'>{unit_measure}</span>
              </Box>
              <Box className='flex gap-1'>
                <span className='text-white'>{rep}</span>
                <span className='mr-2 text-white/70'>rep</span>
              </Box>
              </>
            )}
          </Box>
      </Box>
      <Box className={`glass-dark rounded-b-lg flex flex-row-reverse border-b border-white/10`}>
      {openEdit? (
        <TextField
          id='editNote'
          onChange={(e) => setNewNote(e.target.value)}
          placeholder='Edit note'
          slotProps={{
            htmlInput:{
              type:'string',
              defaultValue: note,
              min: 0,
              max: 9999
            }
          }}
          sx={{
            marginRight: {
              xs:'14px',
              md: '20px'
            },
            margin: '10px',
            width:{
              xs: '205px',
              md: '525px'
            },
            '& input': {
            padding: '4px',
            textAlign: 'center', 
            },
            ...muiTextArea
          }}
        />
        ):(
          <p className='md:mr-5 mr-3 text-white/70'>{note ? `${note}` : "-" }</p>
        )}
      </Box>
    </>
  )
}

export default ExerciseHistory