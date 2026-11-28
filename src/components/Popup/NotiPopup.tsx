'use client'
// React
import { useState } from 'react'
// Framer Motion
import { AnimatePresence } from 'framer-motion'
// Mui
import { CircularProgress, Box } from '@mui/material'
import Check from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close';
// Component
import PopupShell from './PopupShell'

interface Popup {
  vis?: boolean
  message?: string
  type?: string
  onClose?: () => void
}

export default function NotiPopup({vis=false, message="progressing", type = "progress", onClose = () => {}}: Popup) {

   const [visible, setVisible] = useState<boolean>(vis)

   message = message?? "progressing"
   type = type?? "progress"

 const handleIcon = () => {
  switch (type) {
    case 'progress':
      return <CircularProgress size={40}/>
    case 'check' :
      return (
        <Box className='size-14 rounded-full grid place-items-center bg-ls-success/10 text-ls-success'>
          <Check sx={{fontSize: 30}}/>
        </Box>
      )
    case 'x' :
      return (
        <Box className='size-14 rounded-full grid place-items-center bg-ls-danger/10 text-ls-danger'>
          <CloseIcon sx={{fontSize: 30}}/>
        </Box>
      )
    default: return
  }
 }

 const heading = type === 'check' ? 'Success' : type === 'x' ? 'Something went wrong' : 'Checking, please wait'

  return (
    <AnimatePresence onExitComplete={onClose}>
    {visible && (
      <PopupShell key='noti' onDismiss={() => setVisible(false)} hideClose className='max-w-[380px]'>
        <Box className='flex flex-col items-center text-center px-6 pt-8 pb-6' aria-live='polite'>
          <Box className='h-14 grid place-items-center mb-5'>
            {handleIcon()}
          </Box>
          <h2 className='text-lg font-semibold text-ls-ink'>{heading}</h2>
          {type !== 'progress' && <p className='mt-2 text-[15px] leading-relaxed text-ls-muted'>{message}</p>}

          <button type='button' onClick={() => setVisible(false)} className='ls-btn-secondary w-full mt-7'>
            OK
          </button>
        </Box>
      </PopupShell>
    )}
   </AnimatePresence>
  )
}
