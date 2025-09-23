'use client'

// React
import { useState, useEffect } from 'react'
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { Box, Typography } from '@mui/material'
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
// Hooks
import { useAuthListener } from '../hooks/useAuthListener'


const Page = () => {

  useAuthListener()

  // Mock data for streak
  const [streakData] = useState({
    currentStreak: 5,
    longestStreak: 15,
    totalWorkouts: 42,
    thisWeek: 3,
  })

  const [selectedDate, setSelectedDate] = useState(new Date())
  const [currentViewDate, setCurrentViewDate] = useState(new Date())
  
  // Add workout indicators to calendar days
  useEffect(() => {
    // Mock workout data for calendar - เปลี่ยนวันที่ตรงนี้
    const workoutDates = [
      new Date(2025, 8, 15), // Jan 15, 2024
      new Date(2025, 8, 22), // Jan 17, 2024
      new Date(2025, 8, 29), // Jan 18, 2024
      new Date(2025, 9, 19), // Jan 19, 2024
    ]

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

    // Add indicators after calendar renders
    const timer = setTimeout(addWorkoutIndicators, 100)
    return () => clearTimeout(timer)
  }, [currentViewDate])

  return (
    <>
      <NavBar/>
      <AnimatePresence>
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
               Keep the momentum going! 🔥
             </Typography>
           </Box>

           {/* Main Stats Grid */}
           <Box className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6'>
             {/* Current Streak */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern'
               whileHover={{ scale: 1.02 }}
               transition={{ duration: 0.2 }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <LocalFireDepartmentIcon sx={{ fontSize: { xs: 32, md: 48 }, color: '#ff6b35' }} />
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white'>
                   {streakData.currentStreak}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70'>
                 Current Streak
               </Typography>
               <Typography variant='caption' className='text-green-400'>
                 +2 days this week
               </Typography>
             </motion.div>

             {/* Longest Streak */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern'
               whileHover={{ scale: 1.02 }}
               transition={{ duration: 0.2 }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <EmojiEventsIcon sx={{ fontSize: { xs: 32, md: 48 }, color: '#ffd700' }} />
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white'>
                   {streakData.longestStreak}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70'>
                 Longest Streak
               </Typography>
               <Typography variant='caption' className='text-blue-400'>
                 Personal Best
               </Typography>
             </motion.div>

             {/* Total Workouts */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern'
               whileHover={{ scale: 1.02 }}
               transition={{ duration: 0.2 }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <TrendingUpIcon sx={{ fontSize: { xs: 32, md: 48 }, color: '#42a5f5' }} />
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white'>
                   {streakData.totalWorkouts}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70'>
                 Total Workouts
               </Typography>
               <Typography variant='caption' className='text-purple-400'>
                 All time
               </Typography>
             </motion.div>

             {/* This Week */}
             <motion.div 
               className='glass-blue p-4 md:p-8 rounded-2xl shadow-modern'
               whileHover={{ scale: 1.02 }}
               transition={{ duration: 0.2 }}
             >
               <Box className='flex items-center justify-between mb-3 md:mb-6'>
                 <CalendarTodayIcon sx={{ fontSize: { xs: 32, md: 48 }, color: '#66bb6a' }} />
                 <Typography variant='h2' className='text-2xl md:text-4xl font-bold text-white'>
                   {streakData.thisWeek}
                 </Typography>
               </Box>
               <Typography variant='body2' className='text-white/70'>
                 This Week
               </Typography>
               <Typography variant='caption' className='text-green-400'>
                 {streakData.thisWeek}/7 days
               </Typography>
             </motion.div>
           </Box>

           {/* Calendar */}
           <Box className='md:p-10 p-5 glass-blue h-full rounded-2xl shadow-modern'>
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
                   }
                 }}
               />
             </LocalizationProvider>
         </Box>
         </motion.div>
      </AnimatePresence>
    </>
  )
}

export default Page