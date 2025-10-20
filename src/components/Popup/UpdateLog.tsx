'use client'

// React
import { useState } from 'react';
// Mui
import { Box, IconButton } from "@mui/material"
import {Select, MenuItem, FormControl, SelectChangeEvent} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ScienceIcon from '@mui/icons-material/Science';
import UpdateIcon from '@mui/icons-material/Update';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
// Framer motion
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";


interface check{
   onClose: () => void
}

const Page = ({ onClose }: check) => {

  const [visible, setVisible] = useState(true)
  const [version, setVersion] = useState<string>("2.10")
  
  const handleCancel = () => {
    setVisible(false)
  }

  const updateLogs = [
   {
      version: "2.10",
      date: '2025-01-15',
      title: 'New Features',
      description: 'Liftsesh version 2.10 is out with the new bodyweight tracking system.',
      features: ['New Bodyweight Tracking System', 'UI Changes', 'UX Enhancements', 'Performance Improvements']
   },
      {
         version: "2.00",
         date: '2025-01-15',
         title: 'Full Release',
         description: 'Liftsesh version 2.00 is now fully released with new features and improvements.',
         features: ['New Streak System', 'Overhaul UI Changes', 'UX Enhancements', 'You Now Can Create Your Own Exercise']
      },
   ]


   const handleVersionChange = (event: SelectChangeEvent<string>) => {
      setVersion(event.target.value);
   };

  return (
   <AnimatePresence onExitComplete={() =>setTimeout(() => {onClose()}, 200)}>
     { visible && (
      <Box onClick={() => setVisible(false)} className='fixed inset-0 z-50 min-h-screen grid place-items-center backdrop-blur-md'>
         <motion.div
            layout
            onClick={(e) => {e.stopPropagation()}}
            className='relative md:w-[900px] md:h-[700px] w-[90%] h-[600px] md:p-8 p-6 max-md:py-10 rounded-2xl bg-[#0E1E37] border border-white/10 shadow-modern select-none overflow-hidden flex flex-col' 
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
           <Box className='flex items-center justify-between mb-8'>
              <Box className='flex items-center gap-4'>
                 <motion.div
                    className='p-3 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30'
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 >
                    <ScienceIcon sx={{ color: '#42a5f5', fontSize: 28 }} />
                 </motion.div>
                 <Box>
                    <h1 className='md:text-3xl text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                       Liftsesh
                    </h1>
                    <p className='text-white/60 text-sm'>Update Logs & Version History</p>
                 </Box>
              </Box>
           </Box>

           {/* Version Selector */}
           <Box
              className='flex items-center gap-5 mb-8'
           >
              <Box className='flex items-center gap-3'>
                 <UpdateIcon sx={{ color: '#42a5f5', fontSize: { xs: 20, sm: 22, md: 24 } }} />
                 <span className='text-white/80 font-medium text-sm md:text-base'>Version:</span>
              </Box>
               <FormControl  
                  sx={{
                     width: { xs: 150, sm: 180, md: 200 },
                     minWidth: 120,
                     '& .MuiOutlinedInput-root': {
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: { xs: '12px', md: '16px' },
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                        fontWeight: '600',
                        height: { xs: 40, md: 48 },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                           backgroundColor: 'rgba(255, 255, 255, 0.08)',
                           borderColor: 'rgba(66, 165, 245, 0.3)',
                           transform: 'translateY(-2px)',
                           boxShadow: '0 8px 25px rgba(66, 165, 245, 0.2)',
                        },
                        '&.Mui-focused': {
                           backgroundColor: 'rgba(255, 255, 255, 0.1)',
                           borderColor: '#42a5f5',
                           boxShadow: '0 8px 25px rgba(66, 165, 245, 0.4)',
                           transform: 'translateY(-2px)',
                        },
                        '& fieldset': {
                           border: 'none',
                        }
                     },
                     '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                        fontWeight: '600',
                        marginBottom: '8px',
                        '&.Mui-focused': {
                           color: '#42a5f5',
                        }
                     },
                     '& .MuiSelect-icon': {
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.6rem' },
                        right: { xs: '8px', md: '12px' },
                        transition: 'all 0.3s ease',
                     },
                     '&:hover .MuiSelect-icon': {
                        color: '#42a5f5',
                        transform: 'scale(1.1)',
                     }
                     }}
                  >
                     
                  <Select
                     onChange={handleVersionChange}
                     labelId="rest-day-label"
                     id="rest-day-select"
                     value={version}
                     label="Choose your rest day"
                     MenuProps={{
                        PaperProps: {
                           sx: {
                              backgroundColor: 'rgba(30, 30, 30, 0.95)',
                              backdropFilter: 'blur(20px)',
                              borderRadius: { xs: '12px', md: '16px' },
                              border: '1px solid rgba(255, 255, 255, 0.1)',
                              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                              marginTop: '8px',
                              maxHeight: { xs: '200px', md: '240px' }, // จำกัดความสูง
                              overflow: 'auto',
                              '& .MuiMenuItem-root': {
                                 color: 'white',
                                 fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                                 fontWeight: '500',
                                 padding: { xs: '8px 12px', sm: '10px 16px', md: '12px 20px' },
                                 borderRadius: { xs: '8px', md: '12px' },
                                 margin: { xs: '2px 6px', md: '4px 8px' },
                                 minHeight: { xs: '36px', md: '44px' },
                                 transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                 '&:hover': {
                                    backgroundColor: 'rgba(66, 165, 245, 0.15)',
                                    boxShadow: '0 4px 12px rgba(66, 165, 245, 0.2)',
                                 },
                                 '&.Mui-selected': {
                                    backgroundColor: 'rgba(66, 165, 245, 0.2)',
                                    color: '#42a5f5',
                                    fontWeight: '600',
                                    '&:hover': {
                                       backgroundColor: 'rgba(66, 165, 245, 0.25)',
                                    }
                                 }
                              }
                           }
                        },
                        // จำกัดจำนวน items ที่แสดงได้
                        anchorOrigin: {
                           vertical: 'bottom',
                           horizontal: 'left',
                        },
                        transformOrigin: {
                           vertical: 'top',
                           horizontal: 'left',
                        },
                     }}
                  >
                     {updateLogs.map((option) => (
                        <MenuItem key={option.version} value={option.version}>
                           {option.version}
                        </MenuItem>
                     ))}
                  </Select>
               </FormControl>
            </Box>

            {/* Content Area */}
            <Box className='flex-1 overflow-y-auto custom-scrollbar min-h-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30'>
               {updateLogs.find((log) => log.version === version) && (
                  <Box className='p-6 pb-4'>
                     {/* Version Header */}
                     <Box className='flex items-center gap-4 mb-6'>
                        <Box className='p-2 '>
                           <CalendarTodayIcon sx={{ color: '#42a5f5', fontSize: 20 }} />
                        </Box>
                        <Box>
                           <h2 className='text-2xl font-bold text-white mb-1'>
                              {updateLogs.find((log) => log.version === version)?.title}
                           </h2>
                           <Box className='flex items-center gap-4 text-sm text-white/60'>
                              <span>Version {version}</span>
                              <span>•</span>
                              <span>{updateLogs.find((log) => log.version === version)?.date}</span>
                           </Box>
                        </Box>
                     </Box>

                     {/* Description */}
                     <p className='text-white/80 text-base leading-relaxed mb-6'>
                        {updateLogs.find((log) => log.version === version)?.description}
                     </p>

                     {/* Features List */}
                     <Box>
                        <h3 className='text-lg font-semibold text-white mb-4 flex items-center gap-2'>
                           <Box className='w-1 h-5 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full'></Box>
                           Key Features
                        </h3>
                        <Box className='grid gap-3'>
                           {updateLogs.find((log) => log.version === version)?.features.map((feature, index) => (
                              <motion.div
                                 key={index}
                                 initial={{ opacity: 0, x: -10 }}
                                 animate={{ opacity: 1, x: 0 }}
                                 transition={{ delay: 0.1 * index, duration: 0.3 }}
                                 className='flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200'
                              >
                                 <Box className='w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400'></Box>
                                 <span className='text-white/90 text-sm'>{feature}</span>
                              </motion.div>
                           ))}
                        </Box>
                     </Box>
                  </Box>
               )}
            </Box>
         </motion.div>
      </Box>
      )}
   </AnimatePresence>
    
  )
}

export default Page