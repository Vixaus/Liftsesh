'use client'

// React
import { useState } from "react"
// Mui
import { Box } from "@mui/material"
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
// Framer Motion
import { AnimatePresence, motion } from "framer-motion"

interface check {
   vis: boolean
   onClose: () => void
}

const ChartPopup = ({ vis, onClose } :check) => {

   const [visible, setVisble] = useState<boolean>(vis)
   const [timestamp, setTimestamp] = useState<string>('1m')
   const [chartType, setChartType] = useState<string>('repNweight')


   const handleChangeTime = ( e: React.MouseEvent<HTMLElement>, time: string,) => {
      e.preventDefault()
      setTimestamp(time)
   }  

    const handleChangeChart = ( e: React.MouseEvent<HTMLElement>, chart: string,) => {
      e.preventDefault()
      setChartType(chart)
   }  

   return (
     <AnimatePresence onExitComplete={onClose}>
         {visible && (
               <Box onClick={() => setVisble(false)} className={`fixed inset-0 z-50 min-h-screen grid place-items-center bg-black/30 backdrop-blur-sm`}>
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
                     <Box className='md:my-7 gap-3 text-xl m-5 ml-5 flex place-items-center'>
                        <button onClick={() => setVisble(false)}>
                           <ArrowBackIosIcon sx={{fontSize:28}}/>
                        </button>
                        <h2 className='md:text-[2rem] text-2xl font-bold '>Place Holder</h2>
                     </Box>

                     <Box className='flex flex-col place-items-center gap-5'>
                        <ToggleButtonGroup
                           color="primary"
                           value={timestamp}
                           exclusive
                           onChange={handleChangeTime}
                           aria-label="timestamp"
                        >
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value="1m"> 
                              1M 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value="3m"> 
                              3M 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value="6m"> 
                              6M 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 60, md: 100}, py: {xs: 0.2, md: 0.5} }} value="all"> 
                              All 
                           </ToggleButton>
                        </ToggleButtonGroup>

                        <Box className='md:px-[150px] md:py-[125px] flex justify-center bg-white w-[90%] px-[100px] py-[85px] rounded-xl bg-gray-500/20'>
                           <p className='text-nowrap'>this is {timestamp} and {chartType}</p>
                        </Box>

                        <ToggleButtonGroup
                           color="primary"
                           value={chartType}
                           exclusive
                           onChange={handleChangeChart}
                           aria-label="chartType"
                        >
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 130, md: 200}, py: {xs: 0.2, md: 0.5} }} value="repNweight"> 
                              Rep & Weight 
                           </ToggleButton>
                           <ToggleButton sx={{ color: 'white', borderColor: 'white', textWrap: 'nowrap', width: {xs: 130, md: 200}, py: {xs: 0.2, md: 0.5} }} value="volume"> 
                              Volume
                           </ToggleButton>
                        </ToggleButtonGroup>

                     </Box>

                  </motion.div>
               </Box>
         )}
      </AnimatePresence>
  )
}

export default ChartPopup