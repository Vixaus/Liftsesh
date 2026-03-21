'use client'

import { Box } from "@mui/material"
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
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


  return (
   <AnimatePresence onExitComplete={() =>setTimeout(() => {onClose()}, 200)}>
     { visible && (
      <Box onClick={() => setVisible(false)} className='fixed inset-0 z-50 min-h-screen grid place-items-center backdrop-blur-md'>
         <motion.div
            layout
            onClick={(e) => {e.stopPropagation()}}
            className='relative 2xl:w-[500px] md:w-[450px] w-[90%] p-8 rounded-2xl bg-[#0E1E37] border border-white/10 shadow-2xl select-none' 
            key='New'
            initial={{ y: 40, opacity: 0, scale: 0.95}}
            animate={{ y: 0, opacity: 1, scale: 1}}
            exit={{ y: 40, opacity: 0, scale: 0.95}}
            transition={{ duration: 0.1, ease: "easeOut" }}
         >
            {/* Header */}
            <Box className='flex items-center gap-4 mb-6'>
               <Box className='bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-full flex items-center justify-center p-3 border border-red-500/30'>
                  <PriorityHighIcon sx={{fontSize: 24, color: '#ef4444'}}/>
               </Box>
               <h1 className='text-xl font-bold text-white'>{title}</h1>
            </Box>

            {/* Message */}
            <Box className='mb-8'>
               <p className='text-white/80 text-base leading-relaxed'>
                 {message}
               </p>
            </Box>

            {/* Actions */}
            <Box className='flex gap-3 justify-end'>
               <button onClick={() => handleCancel()} className='group px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-all duration-200 backdrop-blur-sm'>
                  <span className='text-sm font-medium group-hover:text-white/90 transition-colors'>Cancel</span>
               </button>
               <button onClick={() => handleConfirm()} className='group px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold shadow-lg transition-all duration-200 transform hover:scale-105'>
                  <span className='text-sm font-medium'>{buttonTitle}</span>
               </button>
            </Box>
         </motion.div>
      </Box>
      ) }
   </AnimatePresence>
    
  )
}

export default Page