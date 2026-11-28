// React
import React, { useState } from 'react'
// Mui
import { Box } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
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
  const [newNote, setNewNote] = useState<any>(note ?? "")

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpenEdit(false)
    upDateList(exercise_id, newRep, newWeight, newNote)
  }

  const compactField = {
    ...muiTextArea,
    '& input': { paddingBlock: '6px', paddingInline: '10px', textAlign: 'center' },
    '& input[type=number]': { MozAppearance: 'textfield' },
    '& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button': { WebkitAppearance: 'none', margin: 0 },
  }

  return (
    <>
      {date? (
        <h3 className='mt-3 mb-2 px-1 text-sm font-semibold text-ls-muted'>{date}</h3>
      ) : null}
      <Box component='form' onSubmit={(e) => handleEdit(e)} className='ls-row mb-2 px-3 py-2.5 md:px-4'>
        <Box className='flex items-center gap-3 md:gap-6'>
          <span className='w-11 shrink-0 text-sm tabular-nums text-ls-subtle'>{time}</span>

          {openEdit ? (
            <Box className='flex flex-1 items-center gap-2'>
              <TextField
                id='editWeight'
                aria-label={`Weight (${unit_measure})`}
                onChange={(e) => setNewWeight(e.target.value)}
                placeholder='0'
                slotProps={{ htmlInput:{ type:'number', inputMode: 'decimal', step: "any", defaultValue: newWeight, min: 0, max: 9999 } }}
                sx={{ width: { xs: '72px', md: '110px' }, ...compactField }}
              />
              <span className='text-sm text-ls-subtle'>{unit_measure}</span>
              <TextField
                id='editRep'
                aria-label='Reps'
                onChange={(e) => setNewRep(e.target.value)}
                placeholder='0'
                slotProps={{ htmlInput:{ type:'number', inputMode: 'numeric', step: "any", defaultValue: newRep, min: 0, max: 9999 } }}
                sx={{ width: { xs: '64px', md: '96px' }, ...compactField }}
              />
              <span className='text-sm text-ls-subtle'>reps</span>
            </Box>
          ) : (
            <Box className='flex flex-1 items-baseline gap-4 md:gap-8 tabular-nums'>
              <span className='text-[15px] md:text-base font-semibold text-ls-ink'>{weight} <span className='text-sm font-normal text-ls-subtle'>{unit_measure}</span></span>
              <span className='text-[15px] md:text-base font-semibold text-ls-ink'>{rep} <span className='text-sm font-normal text-ls-subtle'>reps</span></span>
            </Box>
          )}

          <Box className='flex items-center gap-1 -mr-1'>
            {openEdit? (
              <button type='submit' aria-label='Save set' className='ls-icon-btn text-ls-success hover:text-ls-success hover:bg-ls-success/10'>
                <CheckIcon sx={{ fontSize: 20 }}/>
              </button>
            ):(
              <button type='button' aria-label='Edit set' onClick={() => {setOpenEdit(true)}} className='ls-icon-btn'>
                <EditIcon sx={{ fontSize: 18 }}/>
              </button>
            )}
            <button type='button' aria-label='Delete set' onClick={() => removeList(exercise_id)} className='ls-icon-btn-danger'>
              <DeleteOutlineIcon sx={{ fontSize: 20 }}/>
            </button>
          </Box>
        </Box>

        {openEdit ? (
          <TextField
            id='editNote'
            aria-label='Note'
            fullWidth
            onChange={(e) => setNewNote(e.target.value)}
            placeholder='Add a note'
            slotProps={{ htmlInput:{ type:'text', defaultValue: note } }}
            sx={{ mt: 1.5, ...muiTextArea, '& input': { paddingBlock: '8px' } }}
          />
        ) : note ? (
          <p className='mt-1 pl-14 md:pl-[68px] text-sm text-ls-muted break-words'>{note}</p>
        ) : null}
      </Box>
    </>
  )
}

export default ExerciseHistory
