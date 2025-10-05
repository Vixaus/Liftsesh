'use client'

// React
import { useState } from 'react';
// Mui
import { Box, IconButton } from "@mui/material"
import CloseIcon from '@mui/icons-material/Close';
import ScienceIcon from '@mui/icons-material/Science';
// Framer motion
import { motion, AnimatePresence } from "framer-motion";
// Action
import { sendEmail } from '@/src/app/action/resendAction'

interface check{
   onClose: () => void
   email: string
   subject: string
   setAlertTable: (e: any) => void
   setStartInterval: (e: any) => void
}

const Page = ({ onClose, email, subject, setAlertTable, setStartInterval }: check) => {

  const [visible, setVisible] = useState(true)
  const [message, setMessage] = useState<string>("")
  
  const handleCancel = () => {
    setVisible(false)
  }

  const handleSend = async () => {
      const { error } = await sendEmail(subject, message, email)
      if(error){
        setAlertTable([{id: Date.now(), message: 'Failed to send email', alertType: 'error'}])
      }
      else{
        setAlertTable([{id: Date.now(), message: 'Successfully sent email', alertType: 'success'}])
      }
      setStartInterval(true)
  }

  return (
   <AnimatePresence onExitComplete={() =>setTimeout(() => {onClose()}, 200)}>
     { visible && (
      <Box onClick={() => setVisible(false)} className='fixed inset-0 z-50 min-h-screen grid place-items-center backdrop-blur-md'>
         <motion.div
            layout
            onClick={(e) => {e.stopPropagation()}}
            className='relative md:w-[900px] md:h-[700px] w-[90%] h-[600px] md:p-8 px-4 max-md:py-10 rounded-2xl bg-[#0E1E37] border border-white/10 shadow-modern select-none overflow-hidden flex flex-col' 
            key='New'
            initial={{ y: 40, opacity: 0, scale: 0.95}}
            animate={{ y: 0, opacity: 1, scale: 1}}
            exit={{ y: 40, opacity: 0, scale: 0.95}}
            transition={{ duration: 0.15, ease: "easeOut" }}
         >
            {/* Close Button */}
            <IconButton
               onClick={handleCancel}
               sx={{
                  position: 'absolute',
                  top: 32,
                  right: 40,
                  zIndex: 10,
                  width: 40,
                  height: 40,
                  color: 'rgba(255, 255, 255, 0.7)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                     color: 'white',
                     backgroundColor: 'rgba(255, 255, 255, 0.1)',
                     borderColor: 'rgba(255, 255, 255, 0.2)',
                     transform: 'scale(1.05)',
                  }
               }}
            >
               <CloseIcon sx={{ fontSize: 20 }} />
            </IconButton>

            {/* Background Gradient */}
            <Box className='absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none' />
            {/* Header Section */}
            <Box className='flex items-center justify-between mb-6'>
               <Box className='flex items-center gap-3'>
                  <Box className='p-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30'>
                     <ScienceIcon sx={{ color: '#42a5f5', fontSize: 24 }} />
                  </Box>
                  <Box>
                     <h1 className='text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                        Liftsesh
                     </h1>
                     <p className='text-white/60 text-sm'>Send {subject.split('h')[1]}</p>
                  </Box>
               </Box>
            </Box>

          

            {/* Content Area */}
            <Box className='md:px-0 flex-1 flex flex-col gap-4 px-2 overflow-y-auto custom-scrollbar min-h-0'>
               {/* To Field */}
               <Box className='flex items-center gap-3'>
                  <span className='text-white/80 font-medium'>To:</span>
                  <input 
                     readOnly
                     type="text" 
                     value='feedback@liftsesh.com'
                     className='flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500/50 transition-colors' 
                  />
               </Box>

               {/* From Field */}
               <Box className='flex items-center gap-3'>
                  <span className='text-white/80 font-medium'>From:</span>
                  <input 
                     readOnly
                     type="text" 
                     value={email}
                     className='flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500/50 transition-colors' 
                  />
               </Box>

               {/* Subject Field */}
               <Box className='flex items-center gap-3'>
                  <span className='text-white/80 font-medium'>Subject:</span>
                  <input 
                     readOnly
                     type="text" 
                     value={subject}
                     className='flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500/50 transition-colors' 
                  />
               </Box>

               {/* Message Field */}
               <Box className='flex-1 flex flex-col gap-2'>
                  <span className='text-white/80 font-medium'>Message:</span>
                  <textarea 
                     placeholder="Tell us about your experience with Liftsesh..."
                     rows={8}
                     onChange={(e) => setMessage(e.target.value)}
                     className='flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500/50 transition-colors resize-none'
                  />
               </Box>
            </Box>
            {/* Send Button */}
            <Box className='flex justify-end gap-3 pt-2'>
               <button 
                  onClick={handleCancel}
                  className='px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 transition-colors'
               >
                  Cancel
               </button>
               <button 
                  onClick={handleSend}
                  className='px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 shadow-lg'
               >
                  Send
               </button>
            </Box>
         </motion.div>
      </Box>
      )}
   </AnimatePresence>
    
  )
}

export default Page