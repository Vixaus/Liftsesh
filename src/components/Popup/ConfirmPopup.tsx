'use client'

import { Box } from "@mui/material"
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import { AnimatePresence } from "framer-motion";
import PopupShell from "./PopupShell";
import { useState } from 'react';
import { removeAll, upsert } from "@/src/app/action/supabaseAction";
import { supabase } from "@/src/supabase/client";
import { useRouter } from "next/navigation";

type alert = 'success' | 'info' | 'warning' | 'error'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

interface check{
   title: string
   message: string
   onConfirm: () => void
   onClose: () => void
   buttonTitle: string
   setAlertTable: (e: checkAlert[]) => void
   setStartInterval: (e: boolean) => void
   user_id: any
}

const Page = ({message, title, onClose, buttonTitle, setStartInterval, setAlertTable, user_id}: check) => {

  const [visible, setVisible] = useState(true)
  const router = useRouter()

  const handleLogout = async () => {
   await supabase.auth.signOut()
   router.push('/')
}

const handleRemoveAllRoutine = async () => {
   const error = await removeAll("routine")
   if(error){
      setAlertTable([{id: Date.now(), message: 'Failed to delete all routines', alertType: 'error'}])
   }
   else{
      setAlertTable([{id: Date.now(), message: 'Successfully deleted all routines', alertType: 'success'}])
   }
   setStartInterval(true)
}

const handleResetStreak = async () => {
   const error = await upsert("streak", {user_id, currentStreak: 0, longestStreak: 0, totalWorkouts: 0, thisWeek: 0, dateStreak: []}, "user_id")
   if(error){
      setAlertTable([{id: Date.now(), message: 'Failed to reset streak', alertType: 'error'}])
   }
   else{
      setAlertTable([{id: Date.now(), message: 'Successfully reset streak', alertType: 'success'}])
   }
   setStartInterval(true)
}
  
  const handleConfirm = () => {
    if(title === 'Delete All Routines'){
      handleRemoveAllRoutine()
    }
    else if(title === 'Logout'){
      handleLogout()
    }
    else if(title === 'Reset Streak'){
      handleResetStreak()
    }
    setVisible(false)
  }
  
  const handleCancel = () => {
    setVisible(false)
  }


  const isDestructive = title !== 'Logout'

  return (
   <AnimatePresence onExitComplete={() =>setTimeout(() => {onClose()}, 200)}>
     { visible && (
      <PopupShell key='confirm' onDismiss={handleCancel} hideClose className='max-w-[440px]'>
         <Box className='px-6 pt-6 pb-6'>
            <Box className={`size-10 rounded-full grid place-items-center mb-4 ${isDestructive ? 'bg-ls-danger/10 text-ls-danger' : 'bg-white/[0.06] text-ls-muted'}`}>
               <PriorityHighIcon sx={{fontSize: 22}}/>
            </Box>
            <h2 className='text-lg font-semibold text-ls-ink'>{title}</h2>
            <p className='mt-2 text-[15px] leading-relaxed text-ls-muted'>
              {message}
            </p>

            <Box className='mt-7 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end'>
               <button type='button' onClick={() => handleCancel()} className='ls-btn-secondary'>
                  Cancel
               </button>
               <button type='button' autoFocus onClick={() => handleConfirm()}
                  className={isDestructive ? 'ls-btn bg-red-600 text-white hover:bg-red-700' : 'ls-btn-primary'}>
                  {buttonTitle}
               </button>
            </Box>
         </Box>
      </PopupShell>
      ) }
   </AnimatePresence>
    
  )
}

export default Page