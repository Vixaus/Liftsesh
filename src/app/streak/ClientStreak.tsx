'use client'

// React
import { useState, useEffect } from 'react'
// Framer Motion
import { motion } from 'framer-motion'
// Mui
import { Box, FormControl, Select, MenuItem, SelectChangeEvent } from '@mui/material'
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
// Icons
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
// Component
import NavBar from '../../components/Navbar/NavBar'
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


const Page = ({ user_id }: any) => {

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
    const error = await upsert('streak', { user_id, restDay: Number(event.target.value) }, 'user_id')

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

  const stats = [
    { label: 'Current Streak', value: streakData?.currentStreak ?? 0, caption: `+${streakData?.thisWeek ?? 0} days this week`, Icon: LocalFireDepartmentIcon, tone: 'bg-ls-streak/10 text-ls-streak' },
    { label: 'Longest Streak', value: streakData?.longestStreak ?? 0, caption: 'Personal Best', Icon: EmojiEventsIcon, tone: 'bg-amber-400/10 text-amber-300' },
    { label: 'Total Workouts', value: streakData?.totalWorkouts ?? 0, caption: 'All time', Icon: TrendingUpIcon, tone: 'bg-ls-accent/15 text-ls-accent-ink' },
    { label: 'This Week', value: streakData?.thisWeek ?? 0, caption: `${streakData?.thisWeek ?? 0}/${7 - Number(restDay)} days`, Icon: CalendarTodayIcon, tone: 'bg-ls-success/10 text-ls-success' },
  ]

  return (
    <>
      <NavBar/>
      <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
      <motion.main
         className='ls-page select-none'
         key='streak'
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ duration: 0.25 }}
      >
        <Box className='w-full max-w-6xl mx-auto flex flex-col gap-4 md:gap-5'>
           {/* Header */}
           <Box className='mb-2'>
             <h1 className='ls-page-title'>Workout Streak</h1>
             <p className='ls-page-subtitle'>Keep grinding!</p>
           </Box>

           {/* Main Stats Grid */}
           <Box className='grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4'>
             {stats.map(({ label, value, caption, Icon, tone }) => (
               <Box key={label} className='ls-card p-4 md:p-5 flex flex-col'>
                 <Box className={`grid place-items-center size-10 rounded-xl ${tone}`}>
                   <Icon sx={{ fontSize: 22 }} />
                 </Box>
                 <p className='mt-4 text-[28px] md:text-[34px] leading-none font-semibold tabular-nums text-ls-ink'>{value}</p>
                 <p className='mt-2 text-sm font-medium text-ls-ink'>{label}</p>
                 <p className='text-[13px] text-ls-muted'>{caption}</p>
               </Box>
             ))}
           </Box>

           {/* Rest Day and Calendar */}
           <Box className='flex flex-col md:flex-row gap-4 md:gap-5'>
            {/* Rest Day */}
            <Box component='section' className='ls-card md:w-[300px] shrink-0 p-5 flex flex-col'>
               <h2 className='ls-section-title'>Select Rest Day</h2>
               <p className='mt-1 text-sm leading-relaxed text-ls-muted'>
                  Customize your rest day by selecting the number of days you want to rest in a week. The default is 2 days.
               </p>

               <FormControl fullWidth sx={{ mt: 2.5 }}>
                 <Select
                   id="rest-day-select"
                   value={restDay}
                   onChange={handleRestDayChange}
                   inputProps={{ 'aria-label': 'Rest days per week' }}
                   renderValue={(v) => `${v} rest ${v === '1' ? 'day' : 'days'} per week`}
                   sx={{ '& .MuiSelect-select': { fontSize: 15, fontWeight: 500 } }}
                 >
                   {restDayOptions.map((option) => (
                     <MenuItem key={option.value} value={option.value}>
                       {option.label}
                     </MenuItem>
                   ))}
                 </Select>
               </FormControl>

               <p className='mt-3 text-[13px] text-ls-muted'>
                 Training target: <span className='font-medium text-ls-ink tabular-nums'>{7 - Number(restDay)} days</span> a week
               </p>
            </Box>

            {/* Calendar */}
            <Box component='section' aria-label='Workout calendar' className='ls-card flex-1 min-w-0 p-3 md:p-6'>
               <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DateCalendar
                  value={selectedDate}
                  onChange={(newValue) => setSelectedDate(newValue || new Date())}
                  onMonthChange={(newValue) => setCurrentViewDate(newValue || new Date())}
                  sx={{
                     width: '100%',
                     maxWidth: 640,
                     height: 'auto',
                     maxHeight: 'none',
                     mx: 'auto',
                     '& .MuiPickersCalendarHeader-root': {
                        px: { xs: 1.5, md: 1 },
                        mb: { xs: 1, md: 2 },
                     },
                     '& .MuiPickersCalendarHeader-label': {
                        fontSize: { xs: '1rem', md: '1.125rem' },
                        fontWeight: 600,
                     },
                     '& .MuiDayCalendar-header, & .MuiDayCalendar-weekContainer': {
                        justifyContent: 'space-between',
                     },
                     '& .MuiDayCalendar-slideTransition': {
                        minHeight: { xs: 260, md: 340 },
                     },
                     '& .MuiDayCalendar-weekDayLabel': {
                        width: { xs: 40, md: 56 },
                        color: 'rgb(var(--ls-subtle))',
                        fontSize: 12.5,
                        fontWeight: 500,
                     },
                     '& .MuiPickersDay-root': {
                        width: { xs: 40, md: 56 },
                        height: { xs: 40, md: 52 },
                        borderRadius: '10px',
                        fontSize: { xs: 14, md: 15 },
                        fontWeight: 500,
                        position: 'relative',
                        '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.06)' },
                        '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected:focus': {
                           backgroundColor: 'rgb(var(--ls-accent))',
                           color: '#fff',
                        },
                        '&.MuiPickersDay-today:not(.Mui-selected)': {
                           borderColor: 'rgba(255, 255, 255, 0.24)',
                        },
                     },
                  }}
                  />
               </LocalizationProvider>
               <Box className='flex items-center gap-2 px-3 md:px-1 mt-2 text-[13px] text-ls-muted'>
                  <span className='size-1.5 rounded-full bg-ls-streak' aria-hidden='true'></span>
                  Workout logged
               </Box>
            </Box>
           </Box>
        </Box>
      </motion.main>
    </>
  )
}

export default Page
