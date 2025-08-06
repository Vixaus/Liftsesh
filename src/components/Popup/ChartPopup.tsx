'use client'

// React
import { useState } from "react"
// Mui
import { Box } from "@mui/material"
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
// Framer Motion
import { AnimatePresence, motion } from "framer-motion"

interface check {
   vis: boolean
   onClose: () => void
}

const ChartPopup = ({ vis, onClose } :check) => {

   const [visible, setVisble] = useState<boolean>(vis)

   return (
     <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={onClose} className={`fixed inset-0 z-50 min-h-screen grid place-items-center bg-black/30 backdrop-blur-sm`}>
                  <motion.div
                     layout
                     onClick={(e) => {e.stopPropagation()}}
                     className='md:size-[500px] w-[325px] h-[400px] p-3 rounded-xl bg-gray-800 flex flex-col text-white shadow-md shadow-gray-700' 
                     key='New'
                     initial={{ y: 40, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     exit={{ y: 40, opacity: 0 }}
                     transition={{ duration: 0.25 }}
                  >
                     <Box className='md:my-7 gap-3 text-xl mb-7 mt-5 ml-5 flex place-items-center'>
                        <button onClick={() => setVisble(false)}>
                           <ArrowBackIosIcon sx={{fontSize:28}}/>
                        </button>
                        <h2 className='md:text-[2rem] text-2xl font-bold '>Place Holder</h2>
                     </Box>

                     <Box>
                        
                     </Box>

                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
  )
}

export default ChartPopup