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
  upDateList: (id: number, rep: number, weight: number, note: string) => void
  exercise_id: number
  rep: number
  weight: number
  date: string
  time: string
  note: string
}

const ExerciseHistory = ({ removeList,  upDateList, exercise_id, rep, weight, date, time, note}: check) => {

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
        <h4 className='md:text-xl ml-1 mb-2'>{date}</h4>
      ) : null}
      <Box className={`md:text-xl md:px-5 md:py-3 flex place-items-center bg-gray-700/50 rounded-t-lg py-2 px-3`}>
          <span>{time}</span>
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
                <span>{weight}</span>
                <span className='mr-3'>kg</span>
              </Box>
              <Box className='flex gap-1'>
                <span>{rep}</span>
                <span className='mr-2'>rep</span>
              </Box>
              </>
            )}
          </Box>
      </Box>
      <Box className={`bg-gray-700/50 rounded-b-lg flex flex-row-reverse border-b-2 border-white/20`}>
      {openEdit? (
        <TextField
          id='editWeight'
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
            marginBottom: '10px',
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