'use client'

// React
import { useState } from 'react'
// Mui
import { Box, Button, TextField, RadioGroup, FormControlLabel, Radio, FormControl } from '@mui/material'
// Framer motion
import { motion, AnimatePresence } from 'framer-motion'
// Icons
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
// Server Action
import { upsert } from '@/src/app/action/supabaseAction'
// Components
import AlertPopup from '@/src/components/Popup/AlertPopup'
// Next
import { useRouter } from 'next/navigation'


type alert = 'success' | 'info' | 'warning' | 'error'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

const Page = ({ user_id }: { user_id: any }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [alertTable, setAlertTable] = useState<checkAlert[]>([])
  const [startInterval, setStartInterval] = useState(false)

  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    rest_day: '2',
    goal_weight: '',
    unit_measure: 'kg'
  })

  const restDayOptions = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
    { value: '5', label: '5' },
  ]

  const validateUser = () => {
      return formData.name.length >= 3 && formData.name.length <= 15 && !formData.name.includes(' ')
   }

  const steps = [
    {
      title: "Welcome to Liftsesh!",
      subtitle: "Let's get to know you better",
      content: (
        <div className='text-center space-y-4'>
          <div className='w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-blue-800 rounded-full flex items-center justify-center mb-6'>
            <FitnessCenterIcon sx={{ fontSize: 40, color: 'white' }} />
          </div>
          <p className='text-white/80 text-lg max-w-md mx-auto'>
            We&apos;ll ask you a few quick questions to personalize your fitness journey
          </p>
        </div>
      )
    },
    {
      title: "What's your name?",
      subtitle: "What do you want us to call you?",
      content: (
        <div className='space-y-4'>
          <TextField
            error={formData.name.length > 0 && !validateUser()}
            helperText={formData.name.length > 0 && !validateUser() ? 'Name must be between 3 and 15 characters and cannot contain spaces' : ''}
            fullWidth
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#3b82f6',
                },
                '& input': {
                  color: 'white',
                  fontSize: '16px',
                  padding: '12px 16px'
                }
              }
            }}
          />
        </div>
      )
    },
    {
      title: "How many rest day do you take in a week?",
      subtitle: "Choose what you want to achieve",
      content: (
        <div className='space-y-4'>
          <FormControl component="fieldset" className='w-full'>
            <RadioGroup
              value={formData.rest_day}
              onChange={(e) => setFormData({...formData, rest_day: e.target.value})}
              className='space-y-1'
            >
               {restDayOptions.map((option, index) => (
                <FormControlLabel
                  key={index}
                  value={option.value} 
                  control={<Radio sx={{ color: 'rgba(255, 255, 255, 0.7)', '&.Mui-checked': { color: '#3b82f6' } }} />} 
                  label={option.label} 
                  className='text-white hover:bg-white/10 rounded-lg p-2 transition-colors'
                />
               ))}
            </RadioGroup>
          </FormControl>
        </div>
      )
    },{
      title: "What's your goal weight?",
      subtitle: "Choose what you want to achieve",
      content: (
        <div className='space-y-4'>
          <TextField
            type="number"
            placeholder="Enter your goal weight"
            value={formData.goal_weight}
            onChange={(e) => setFormData({...formData, goal_weight: e.target.value})}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#3b82f6',
                },
                '& input': {
                  color: 'white',
                  fontSize: '16px',
                  padding: '12px 16px'
                },
                '& input[type=number]': {
                  MozAppearance: 'textfield',
                },
                '& input[type=number]::-webkit-outer-spin-button': {
                  WebkitAppearance: 'none',
                  margin: 0,
                },
                '& input[type=number]::-webkit-inner-spin-button': {
                  WebkitAppearance: 'none',
                  margin: 0,
                },
              }
            }}
          />
        </div>
      )
    },
    {
      title: "Almost done!",
      subtitle: "Choose your preferred unit of measurement",
      content: (
        <div className='space-y-4'>
          <FormControl component="fieldset" className='w-full'>
            <RadioGroup
              value={formData.unit_measure}
              onChange={(e) => setFormData({...formData, unit_measure: e.target.value})}
              className='space-y-3'
            >
              <FormControlLabel 
                value="kg" 
                control={<Radio sx={{ color: 'rgba(255, 255, 255, 0.7)', '&.Mui-checked': { color: '#3b82f6' } }} />} 
                label="Kilograms (kg)" 
                className='text-white hover:bg-white/10 rounded-lg p-2 transition-colors'
              />
              <FormControlLabel 
                value="lbs" 
                control={<Radio sx={{ color: 'rgba(255, 255, 255, 0.7)', '&.Mui-checked': { color: '#3b82f6' } }} />} 
                label="Pounds (lbs)" 
                className='text-white hover:bg-white/10 rounded-lg p-2 transition-colors'
              />
            </RadioGroup>
          </FormControl>
        </div>
      )
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFinish = async () => {
    const errorPfp = await upsert('user_profile', {user_id, username: formData.name, goal_weight: formData.goal_weight}, 'user_id')
    const errorSetting = await upsert('user_setting', {user_id, unit_measure: formData.unit_measure}, 'user_id')
    const errorStreak = await upsert('streak', {user_id, restDay: formData.rest_day}, 'user_id')

    if(errorPfp?.code === '23505'){
      setAlertTable([{id: Date.now(), message: "Username already exists", alertType: 'error'}])
      setStartInterval(true)
      return
    }
    
    if(errorPfp || errorSetting || errorStreak){
      console.log(errorPfp, errorSetting, errorStreak)
      setAlertTable([{id: Date.now(), message: "Fail to save data but that's ok you can change them in setting", alertType: 'error'}])
      setStartInterval(true)
      return
    }
    else{
      setAlertTable([{id: Date.now(), message: 'Saved data successfully. Redirecting to overview...', alertType: 'success'}])
      setStartInterval(true)
      const timer = setTimeout(() => {
        router.push('/overview')
      }, 2000)
      return () => clearTimeout(timer)
    }

  }

  const isStepValid = () => {
    switch(currentStep) {
      case 0: return true
      case 1: return validateUser()
      case 2: return formData.rest_day !== ''
      case 3: return formData.unit_measure !== ''
      default: return false
    }
  }

  return (
   <>
   <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
    <div className='w-screen h-screen bg-[#111827] flex items-center justify-center p-4'>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className='w-full max-w-md'
      >
        <Box className='bg-[#0E1E37] rounded-2xl p-8 shadow-modern border border-white/10'>
          {/* Progress Bar */}
          <div className='mb-8'>
            <div className='flex justify-between items-center mb-2'>
              <span className='text-white/60 text-sm'>Step {currentStep + 1} of {steps.length}</span>
              <span className='text-white/60 text-sm'>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>
            <div className='w-full bg-white/10 rounded-full h-2'>
              <motion.div
                className='bg-gradient-to-r from-blue-500 to-blue-700 h-2 rounded-full'
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <h1 className='text-2xl font-bold text-white mb-2'>{steps[currentStep].title}</h1>
              <p className='text-white/70 mb-6'>{steps[currentStep].subtitle}</p>
              {steps[currentStep].content}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className='flex justify-between mt-8'>
            <Button
              onClick={handleBack}
              disabled={currentStep === 0}
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                textTransform: 'none',
                fontSize: '16px',
                '&:disabled': {
                  color: 'rgba(255, 255, 255, 0.3)'
                }
              }}
            >
              Back
            </Button>
            
            {currentStep === steps.length - 1 ? (
              <Button
                onClick={handleFinish}
                disabled={!isStepValid()}
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  background: 'linear-gradient(45deg, #3b82f6 30%, #1d4ed8 90%)',
                  borderRadius: '12px',
                  px: 3,
                  py: 1,
                  textTransform: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  '&:disabled': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'rgba(255, 255, 255, 0.3)'
                  }
                }}
              >
                Get Started
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  background: 'linear-gradient(45deg, #3b82f6 30%, #1d4ed8 90%)',
                  borderRadius: '12px',
                  px: 3,
                  py: 1,
                  textTransform: 'none',
                  fontSize: '16px',
                  fontWeight: '600',
                  '&:disabled': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'rgba(255, 255, 255, 0.3)'
                  }
                }}
              >
                Next
              </Button>
            )}
          </div>
        </Box>
      </motion.div>
    </div>
   </>
  )
}

export default Page