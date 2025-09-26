'use client'

// React
import { useState, useEffect } from 'react'
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { Box, Typography, FormControl, Select, MenuItem, SelectChangeEvent } from '@mui/material'
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
// Icons
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
// Component
import NavBar from '../../components/NavBar'
import AlertPopup from '../../components/Popup/AlertPopup';
// Hooks
import { useAuthListener } from '../hooks/useAuthListener'
import { useFetchStreak } from '../hooks/useFetchData'
import { upsert } from '@/src/app/action/supabaseAction'

type alert = 'success' | 'info' | 'warning' | 'error'
interface checkAlert {
   id: any, 
   message: string, 
   alertType: alert
}

interface checkStreak {
  currentStreak: number
  longestStreak: number
  totalWorkouts: number
  thisWeek: number
  dateStreak: string[]
}


const Page = () => {

  useAuthListener()

  const {data: streakData} = useFetchStreak<checkStreak>()

  const [alertTable, setAlertTable] = useState<checkAlert[]>([])
  const [startInterval, setStartInterval] = useState<boolean>(false)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [currentViewDate, setCurrentViewDate] = useState(new Date())
  const [restDay, setRestDay] = useState('2')
  
  // Add workout indicators to calendar days
  useEffect(() => {

   if(!streakData?.dateStreak) return
    // Mock workout data for calendar - เปลี่ยนวันที่ตรงนี้
    const workoutDates = streakData?.dateStreak?.flatMap(date => new Date(date))

    const addWorkoutIndicators = () => {
      // Clear existing workout indicators first
      const existingIndicators = document.querySelectorAll('.workout-day')
      existingIndicators.forEach(indicator => {
        indicator.classList.remove('workout-day')
      })

      const dayElements = document.querySelectorAll('.MuiPickersDay-root')
      dayElements.forEach(dayElement => {
        const dayText = dayElement.textContent
        const dayNumber = parseInt(dayText || '0')
        
          if (dayNumber > 0) {
            // Create date for current calendar month/year with this day
            const currentCalendarDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth(), dayNumber)
          
          // Check if this date matches any workout date
          const isWorkoutDay = workoutDates.some(workoutDate => {
            return currentCalendarDate.getFullYear() === workoutDate.getFullYear() &&
                   currentCalendarDate.getMonth() === workoutDate.getMonth() &&
                   currentCalendarDate.getDate() === workoutDate.getDate()
          })
          
          if (isWorkoutDay) {
            dayElement.classList.add('workout-day')
          }
        }
      })
    }

    // Add indicators after calendar renders and when selection changes
    const timer = setTimeout(addWorkoutIndicators, 10)
    
    // Re-add indicators when selection changes
    const reAddIndicators = () => {
      setTimeout(addWorkoutIndicators, 10)
    }
    
    // Listen for calendar changes
    const calendarElement = document.querySelector('.MuiDateCalendar-root')
    if (calendarElement) {
      calendarElement.addEventListener('click', reAddIndicators)
    }
    
    return () => {
      clearTimeout(timer)
      if (calendarElement) {
        calendarElement.removeEventListener('click', reAddIndicators)
      }
    }
  }, [currentViewDate, streakData?.dateStreak, selectedDate])

  const handleRestDayChange = async (event: SelectChangeEvent) => {
    setRestDay(event.target.value)
    const error = await upsert('streak', { restDay: Number(event.target.value) }, 'user_id')

    if(error){
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to update a new rest day', alertType: 'error'}])
    }
    else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully updated a new rest day', alertType: 'success'}])
    }
    setStartInterval(true)
  }

  const restDayOptions = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
    { value: '5', label: '5' },
    { value: '6', label: '6' },
    { value: '7', label: '7' },
  ]

  return (
    <>
      <NavBar/>
      <AnimatePresence>
         <Box className='w-screen flex justify-center'>
            <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
         </Box>
         <motion.div
            className='md:ml-[75px] md:h-screen h-[calc(100vh-80px)] md:p-4 md:px-7 flex flex-col text-white select-none p-6 overflow-y-auto custom-scrollbar'
            key='streak'
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
         >
           {/* Header */}
           <Box className='mb-4 md:mb-6'>
             <Typography variant='h3' className='text-3xl md:text-5xl font-bold mb-2 text-white'>
               Workout Streak
             </Typography>
             <Typography variant='body1' className='text-white/70 text-base md:text-xl'>
               Keep grinding! 🔥
             </Typography>
           </Box>

           {/* Main Stats Grid */}
           <Box className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6'>
             {/* Current Streak */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern group relative overflow-hidden'
               transition={{ duration: 0.3, ease: "easeOut" }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <motion.div
                   className='relative cursor-pointer'
                   whileHover={{ 
                     scale: 1.15,
                     rotate: [0, -5, 5, -5, 0],
                     transition: { duration: 0.4, ease: "easeInOut" }
                   }}
                 >
                   <LocalFireDepartmentIcon 
                     sx={{ 
                       fontSize: { xs: 32, md: 48 }, 
                       color: '#ff6b35',
                       filter: 'drop-shadow(0 4px 12px rgba(255, 107, 53, 0.4))',
                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                     }} 
                   />
                   <motion.div
                     className='absolute inset-0 rounded-full bg-orange-500/30'
                     initial={{ scale: 0, opacity: 0 }}
                     whileHover={{ 
                       scale: 2.5, 
                       opacity: [0, 0.4, 0],
                       transition: { duration: 0.6, ease: "easeOut" }
                     }}
                   />
                 </motion.div>
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white group-hover:text-orange-200 transition-colors duration-300'>
                   {streakData?.currentStreak ?? 0}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70 group-hover:text-white/90 transition-colors duration-300'>
                 Current Streak
               </Typography>
               <Typography variant='caption' className='text-green-400 group-hover:text-green-300 transition-colors duration-300'>
                 +{streakData?.thisWeek ?? 0} days this week
               </Typography>
             </motion.div>

             {/* Longest Streak */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern group relative overflow-hidden'
               transition={{ duration: 0.3, ease: "easeOut" }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <motion.div
                   className='relative cursor-pointer'
                   whileHover={{ 
                     scale: 1.15,
                     rotate: [0, 8, -8, 8, 0],
                     transition: { duration: 0.4, ease: "easeInOut" }
                   }}
                 >
                   <EmojiEventsIcon 
                     sx={{ 
                       fontSize: { xs: 32, md: 48 }, 
                       color: '#ffd700',
                       filter: 'drop-shadow(0 4px 12px rgba(255, 215, 0, 0.4))',
                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                     }} 
                   />
                   <motion.div
                     className='absolute inset-0 rounded-full bg-yellow-500/30'
                     initial={{ scale: 0, opacity: 0 }}
                     whileHover={{ 
                       scale: 2.5, 
                       opacity: [0, 0.4, 0],
                       transition: { duration: 0.6, ease: "easeOut" }
                     }}
                   />
                 </motion.div>
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white group-hover:text-yellow-200 transition-colors duration-300'>
                   {streakData?.longestStreak ?? 0}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70 group-hover:text-white/90 transition-colors duration-300'>
                 Longest Streak
               </Typography>
               <Typography variant='caption' className='text-blue-400 group-hover:text-blue-300 transition-colors duration-300'>
                 Personal Best
               </Typography>
             </motion.div>

             {/* Total Workouts */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern group relative overflow-hidden'
               transition={{ duration: 0.3, ease: "easeOut" }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <motion.div
                   className='relative cursor-pointer'
                   whileHover={{ 
                     scale: 1.15,
                     rotate: [0, -10, 10, -10, 0],
                     transition: { duration: 0.4, ease: "easeInOut" }
                   }}
                 >
                   <TrendingUpIcon 
                     sx={{ 
                       fontSize: { xs: 32, md: 48 }, 
                       color: '#42a5f5',
                       filter: 'drop-shadow(0 4px 12px rgba(66, 165, 245, 0.4))',
                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                     }} 
                   />
                   <motion.div
                     className='absolute inset-0 rounded-full bg-blue-500/30'
                     initial={{ scale: 0, opacity: 0 }}
                     whileHover={{ 
                       scale: 2.5, 
                       opacity: [0, 0.4, 0],
                       transition: { duration: 0.6, ease: "easeOut" }
                     }}
                   />
                 </motion.div>
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white group-hover:text-blue-200 transition-colors duration-300'>
                   {streakData?.totalWorkouts ?? 0}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70 group-hover:text-white/90 transition-colors duration-300'>
                 Total Workouts
               </Typography>
               <Typography variant='caption' className='text-purple-400 group-hover:text-purple-300 transition-colors duration-300'>
                 All time
               </Typography>
             </motion.div>

             {/* This Week */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern group relative overflow-hidden'
               transition={{ duration: 0.3, ease: "easeOut" }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <motion.div
                   className='relative cursor-pointer'
                   whileHover={{ 
                     scale: 1.15,
                     rotate: [0, 6, -6, 6, 0],
                     transition: { duration: 0.4, ease: "easeInOut" }
                   }}
                 >
                   <CalendarTodayIcon 
                     sx={{ 
                       fontSize: { xs: 32, md: 48 }, 
                       color: '#66bb6a',
                       filter: 'drop-shadow(0 4px 12px rgba(102, 187, 106, 0.4))',
                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                     }} 
                   />
                   <motion.div
                     className='absolute inset-0 rounded-full bg-green-500/30'
                     initial={{ scale: 0, opacity: 0 }}
                     whileHover={{ 
                       scale: 2.5, 
                       opacity: [0, 0.4, 0],
                       transition: { duration: 0.6, ease: "easeOut" }
                     }}
                   />
                 </motion.div>
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white group-hover:text-green-200 transition-colors duration-300'>
                   {streakData?.thisWeek ?? 0}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70 group-hover:text-white/90 transition-colors duration-300'>
                 This Week
               </Typography>
               <Typography variant='caption' className='text-green-400 group-hover:text-green-300 transition-colors duration-300'>
                 {streakData?.thisWeek ?? 0}/{7 - Number(restDay)} days
               </Typography>
             </motion.div>
           </Box>

           {/* Select Rest Dat and Calendar */}
           <Box className='md:flex-row md:h-full flex gap-5 flex-col'>
            {/* Select Rest Date */}
            <Box>
               <Box className='2xl:py-10 md:w-[300px] w-full h-full p-5 glass-blue rounded-2xl shadow-modern flex-1 flex flex-col'>
                 <h5 className='md:mx-auto text-white text-2xl font-bold mb-6'>
                   Select Rest Day
                 </h5>
                 
                 <FormControl 
                   fullWidth 
                   sx={{
                     '& .MuiOutlinedInput-root': {
                       backgroundColor: 'rgba(255, 255, 255, 0.05)',
                       borderRadius: '16px',
                       border: '1px solid rgba(255, 255, 255, 0.1)',
                       backdropFilter: 'blur(10px)',
                       color: 'white',
                       fontSize: { xs: '1rem', md: '1.1rem' },
                       fontWeight: '600',
                       padding: { md: '2px' },
                       marginTop: '10px',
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
                       fontSize: { xs: '1rem', md: '1.1rem' },
                       fontWeight: '600',
                       marginBottom: '8px',
                       '&.Mui-focused': {
                         color: '#42a5f5',
                       }
                     },
                     '& .MuiSelect-icon': {
                       color: 'rgba(255, 255, 255, 0.7)',
                       fontSize: { xs: '1.5rem', md: '1.8rem' },
                       right: '12px',
                       transition: 'all 0.3s ease',
                     },
                     '&:hover .MuiSelect-icon': {
                       color: '#42a5f5',
                       transform: 'scale(1.1)',
                     }
                   }}
                 >
                   
                   <Select
                     labelId="rest-day-label"
                     id="rest-day-select"
                     value={restDay}
                     label="Choose your rest day"
                     onChange={handleRestDayChange}
                     MenuProps={{
                       PaperProps: {
                         sx: {
                           backgroundColor: 'rgba(30, 30, 30, 0.95)',
                           backdropFilter: 'blur(20px)',
                           borderRadius: '16px',
                           border: '1px solid rgba(255, 255, 255, 0.1)',
                           boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                           marginTop: '8px',
                           '& .MuiMenuItem-root': {
                             color: 'white',
                             fontSize: { xs: '1rem', md: '1.1rem' },
                             fontWeight: '500',
                             padding: { xs: '8px 16px', md: '12px 20px' },
                             borderRadius: '12px',
                             margin: '4px 8px',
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
                       }
                     }}
                   >
                     {restDayOptions.map((option) => (
                       <MenuItem key={option.value} value={option.value}>
                         {option.label}
                       </MenuItem>
                     ))}
                   </Select>
                 </FormControl>

                  <span className='text-white/70 text-sm mt-3 p-1'> 
                     Customize your rest day by selecting the number of days you want to rest in a week.
                      <br className='md:hidden block'/> 
                      <span className='text-blue-400 font-semibold'> The default is 2 days. </span>
                  </span>

                 {restDay && (
                   <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.3, ease: "easeOut" }}
                     className='mt-6 p-4 glass-blue rounded-xl border border-blue-500/30'
                   >
                     <Typography variant='body2' className='text-white/80 text-center'>
                       Your rest day is set to: <span className='text-blue-400 font-semibold capitalize'>{restDay}</span>
                     </Typography>
                   </motion.div>
                 )}
               </Box>
            </Box>
            {/* Calendar */}
               <Box className='2xl:p-10 p-5 h-full glass-blue rounded-2xl shadow-modern flex-1'>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                     <DateCalendar
                     value={selectedDate}
                     onChange={(newValue) => setSelectedDate(newValue || new Date())}
                     onMonthChange={(newValue) => setCurrentViewDate(newValue || new Date())}
                     sx={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'transparent',
                        // เพิ่มขนาดให้ MuiDateCalendar-root
                        '&.MuiDateCalendar-root': {
                           minHeight: { xs: '320px', md: '400px' },
                           height: 'auto',
                           overflow: 'visible',
                        },
                        '& .MuiDayCalendar-container': {
                           minHeight: { xs: '240px', md: '300px' },
                        },
                        '& .MuiPickersCalendarHeader-labelContainer': {
                           marginBottom: { xs: '8px', md: '12px' },
                        },
                        '& .MuiPickersArrowSwitcher-root': {
                           marginBottom: { xs: '8px', md: '12px' },
                        },
                        '& .MuiPickersCalendarHeader-root': {
                           color: 'white',
                           padding: { xs: '8px 0', md: '20px 0' },
                           '& .MuiPickersCalendarHeader-label': {
                           color: 'white',
                           fontSize: { xs: '1.1rem', md: '1.5rem' },
                           fontWeight: 'bold',
                           marginBottom: { xs: '8px', md: '12px' },
                           },
                           '& .MuiIconButton-root': {
                           color: 'white',
                           backgroundColor: 'rgba(255, 255, 255, 0.05)',
                           borderRadius: '12px',
                           padding: { xs: '6px', md: '8px' },
                           margin: { xs: '0 2px', md: '0 12px' },
                           transition: 'all 0.3s ease',
                           '&:hover': {
                              backgroundColor: 'rgba(66, 165, 245, 0.2)',
                              transform: 'scale(1.05)',
                              boxShadow: '0 4px 12px rgba(66, 165, 245, 0.3)'
                           }
                           }
                        },
                        '& .MuiDayCalendar-weekContainer': {
                           '& .MuiPickersDay-root': {
                           color: 'white',
                           fontSize: { xs: '0.9rem', md: '1.1rem' },
                           fontWeight: '600',
                           position: 'relative',
                           minHeight: { xs: '40px', md: '52px' },
                           minWidth: { xs: '40px', md: '52px' },
                           padding: { xs: '8px', md: '12px' },
                           marginBottom: { xs: '3px', md: '5px' },
                           marginRight: { xs: '3px', md: '30px' },
                           borderRadius: { xs: '12px', md: '16px' },
                           border: '1px solid rgba(255, 255, 255, 0.1)',
                           background: 'rgba(255, 255, 255, 0.03)',
                           backdropFilter: 'blur(10px)',
                           transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                           '&:hover': {
                              backgroundColor: 'rgba(66, 165, 245, 0.15)',
                              borderColor: 'rgba(66, 165, 245, 0.3)',
                              transform: 'translateY(-2px)',
                              boxShadow: '0 8px 25px rgba(66, 165, 245, 0.2)',
                           },
                           '&.Mui-selected': {
                              background: 'linear-gradient(135deg, #42a5f5 0%, #1976d2 100%)',
                              color: 'white',
                              borderColor: '#42a5f5',
                              boxShadow: '0 8px 25px rgba(66, 165, 245, 0.4)',
                              transform: 'translateY(-2px)',
                              zIndex: 20,
                              '&:hover': {
                                 background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                                 transform: 'translateY(-3px)',
                                 boxShadow: '0 12px 35px rgba(66, 165, 245, 0.5)'
                              },
                           }
                           }
                        },
                        '& .MuiDayCalendar-weekDayLabel': {
                           color: 'rgb(255, 255, 255)',
                           fontSize: { xs: '0.8rem', md: '1rem' },
                           fontWeight: '700',
                           minHeight: { xs: '40px', md: '52px' },
                           minWidth: { xs: '40px', md: '52px' },
                           padding: { xs: '8px', md: '12px' },
                           marginBottom: { xs: '3px', md: '20px' },
                           marginRight: { xs: '3px', md: '30px' },
                           borderRadius: { xs: '12px', md: '16px' },
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                           textTransform: 'uppercase',
                           letterSpacing: '0.5px'
                        },
                        '& .workout-day': {
                           '&::after': {
                              content: '""',
                              position: 'absolute',
                              bottom: '0px',
                              left: '70%',
                              transform: 'translateX(-50%)',
                              width: '8px',
                              height: '8px',
                              backgroundColor: '#ff6b35',
                              borderRadius: '50%',
                              zIndex: 10
                           }
                        }
                     }}
                     />
                  </LocalizationProvider>
               </Box>
           </Box>
         </motion.div>
      </AnimatePresence>
    </>
  )
}

export default Page