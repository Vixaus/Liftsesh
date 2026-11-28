'use client'

// React
import { useState } from 'react'
// Mui
import { Box, TextField, RadioGroup, FormControlLabel, Radio, FormControl } from '@mui/material'
// Framer motion
import { motion, AnimatePresence } from 'framer-motion'
// Icons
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

const Page = ({ user_id, email }: { user_id: any, email: any }) => {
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

  const optionRow = 'w-full rounded-xl border border-white/10 bg-white/[0.03] pr-3 py-1 text-ls-ink transition-colors hover:bg-white/[0.06] has-[:checked]:border-ls-accent-ink/60 has-[:checked]:bg-ls-accent/10'

  const validateUser = () => {
      return formData.name.length >= 3 && formData.name.length <= 15 && !formData.name.includes(' ')
   }

  const steps = [
    {
      title: "Welcome to Liftsesh!",
      subtitle: "Let's get to know you better",
      content: (
        <div className='space-y-4'>
          <p className='text-ls-muted text-[15px] leading-relaxed max-w-md'>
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
            autoFocus
            placeholder="Enter your name"
            slotProps={{ htmlInput: { 'aria-label': 'Name' } }}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            variant="outlined"
            sx={{ '& input': { fontSize: 16, padding: '12px 16px' } }}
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
              className='!grid grid-cols-1 gap-2'
            >
               {restDayOptions.map((option, index) => (
                <FormControlLabel
                  key={index}
                  value={option.value} 
                  control={<Radio size='small' sx={{ color: 'rgb(var(--ls-subtle))', '&.Mui-checked': { color: 'rgb(var(--ls-accent-ink))' } }} />} 
                  label={option.label} 
                  sx={{ m: 0 }}
                  className={optionRow}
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
            slotProps={{ htmlInput: { min: 0, max: 1000, step: 0.1, inputMode: 'decimal', 'aria-label': 'Goal weight' }, input: { endAdornment: <span className='text-sm text-ls-subtle'>{formData.unit_measure}</span> } }}
            placeholder="Enter your goal weight"
            value={formData.goal_weight}
            onChange={(e) => {
              const value = e.target.value;
              if (value === '' || (parseFloat(value) >= 0 && parseFloat(value) <= 1000)) {
                setFormData({...formData, goal_weight: value});
              }
            }}
            variant="outlined"
            sx={{
              width: '100%',
              '& input': { fontSize: 16, padding: '12px 16px' },
              '& input[type=number]': { MozAppearance: 'textfield' },
              '& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button': { WebkitAppearance: 'none', margin: 0 },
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
              className='!grid grid-cols-1 gap-2'
            >
              <FormControlLabel 
                value="kg" 
                control={<Radio size='small' sx={{ color: 'rgb(var(--ls-subtle))', '&.Mui-checked': { color: 'rgb(var(--ls-accent-ink))' } }} />} 
                label="Kilograms (kg)" 
                sx={{ m: 0 }}
                  className={optionRow}
              />
              <FormControlLabel 
                value="lbs" 
                control={<Radio size='small' sx={{ color: 'rgb(var(--ls-subtle))', '&.Mui-checked': { color: 'rgb(var(--ls-accent-ink))' } }} />} 
                label="Pounds (lbs)" 
                sx={{ m: 0 }}
                  className={optionRow}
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
    const errorPfp = await upsert('user_profile', {email, user_id, username: formData.name, goal_weight: formData.goal_weight}, 'user_id')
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
      setAlertTable([{id: Date.now(), message: 'Everything is set!. Redirecting to overview...', alertType: 'success'}])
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
    <main className='min-h-dvh flex items-center justify-center p-4'>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className='w-full max-w-md'
      >
        <Box className='ls-card p-6 md:p-8 shadow-modern'>
          {/* Progress Bar */}
          <div className='mb-8'>
            <div className='flex justify-between items-center mb-2'>
              <span className='text-ls-muted text-[13px]'>Step {currentStep + 1} of {steps.length}</span>
              <span className='text-ls-muted text-[13px] tabular-nums'>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>
            <div className='w-full bg-white/[0.08] rounded-full h-1.5'>
              <motion.div
                className='bg-ls-accent-ink h-1.5 rounded-full'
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
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              <h1 className='text-2xl font-semibold tracking-tight text-ls-ink mb-1.5 text-balance'>{steps[currentStep].title}</h1>
              <p className='text-ls-muted mb-6'>{steps[currentStep].subtitle}</p>
              {steps[currentStep].content}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className='flex items-center justify-between mt-8'>
            <button type='button' onClick={handleBack} disabled={currentStep === 0} className='ls-btn h-10 px-3 -ml-3 text-ls-muted hover:text-ls-ink disabled:opacity-0'>
              Back
            </button>
            
            {currentStep === steps.length - 1 ? (
              <button type='button' onClick={handleFinish} disabled={isStepValid()} className='ls-btn-primary'>
                Get Started
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </button>
            ) : (
              <button type='button' onClick={handleNext} disabled={!isStepValid()} className='ls-btn-primary'>
                Next
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </button>
            )}
          </div>
        </Box>
      </motion.div>
    </main>
   </>
  )
}

export default Page