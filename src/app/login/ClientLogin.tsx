'use client'
// React
import React, { FormEvent, useEffect, useState } from 'react'
// Next
import { useRouter } from 'next/navigation'
// Framer motion
import { motion } from 'framer-motion'
// Mui
import { Box, CircularProgress } from '@mui/material'
import { TextField, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import GoogleIcon from '@mui/icons-material/Google';
// Components
import NotiPopup from '../../components/Popup/NotiPopup'
import LandingNavBar from '../../components/Navbar/LandingNavbar'
import AlertPopup from '@/src/components/Popup/AlertPopup'
// Lib
import { muiTextArea } from '../../lib/muiTextArea';
import { validateEmail, validatePassword } from '../../lib/validation'
import AddNew from '../../components/Popup/AddNew'
// API
import { googleLogin, resetPassword, signIn, signUp }  from '../action/Auth'

type alert = 'success' | 'info' | 'warning' | 'error'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

const Page = ( { session }: any) => {

   const [AuthCheck, setAuthCheck] = useState<boolean>(true)
   const [email, setEmail] = useState<string>("")
   const [password, setPassword] = useState<string>("")
   const [loadPopup, setLoadPopup] = useState<boolean>(false)
   const [msg, setMsg] = useState<any>(null)
   const [popupType, setPopupType] = useState<any>(null)
   const [fetchSes, setFetchSes] = useState<boolean>(false)
   const [isLoading, setIsLoading] = useState<boolean>(true)
   const [showPassword, setShowPassword] = useState<boolean>(true)
   const [forgotPassword, setForgotPassword] = useState<boolean>(false)
   const [validatedEmail, setValidatedEmail] = useState<boolean>(true)
   const [validatedPass, setValidatedpass] = useState<boolean>(true)
   const [emailMessage, setEmailMessage] = useState<string>("")
   const [passwordMessage, setPasswordMessage] = useState<string>("")
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])

  const router = useRouter()

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if(validatedPass && password && email && validatedEmail){
      setPopupType(null)
      setMsg(null)
      setLoadPopup(true)
    }
    else{
      return
    }
  
    if (AuthCheck){
      const signUpError = await signUp(email, password)

      if (signUpError){
        setPopupType('x')
        setMsg(signUpError)

      }
      else{
        setPopupType('check')
        setMsg("Successfully signed up. Redirecting to home page...")
        setFetchSes(true)
      }
    }
    else{
      const signInError = await signIn(email, password)

      if (signInError){
        setPopupType('x')
        setMsg("Incorrect username or password")

      }
      else{
        setPopupType('check')
        setMsg("Successfully logged in. Redirecting to home page...")
        setFetchSes(true)
      }
    }

  }

   const handlePasswordOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newPassword = e.target.value
      setPassword(newPassword)

      const validation = validatePassword(newPassword)
      setValidatedpass(validation.isValid)
      setPasswordMessage(validation.message)
   }

   const handleEmailOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newEmail = e.target.value
      setEmail(newEmail)

      const validation = validateEmail(newEmail)
      setValidatedEmail(validation.isValid)
      setEmailMessage(validation.message)
   }

   const handleForgotPassword = async (email: string) => {
     const error = await resetPassword(email)

      if(error){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to send reset password request', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully send a password request, please check email on this device', alertType: 'success'}])
      }

      setStartInterval(true)
   }

   const handleAuth = () => {
      setAuthCheck(!AuthCheck)
      setEmail("")
      setPassword("")
   }

  const handleGoogleLogin = async  (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault()

      const error = await googleLogin()
      if (error){
         throw error
      }
  }


   useEffect(() => {
      const fetchSession = async () => {
         if(session || fetchSes){
            const timer = setTimeout(() => {
               setLoadPopup(false)
               router.push('/auth/callback_default')
            }, 2000)
            return () => clearTimeout(timer)
         }
         else{
            setIsLoading(false)
         }
      }
      
      fetchSession()
   }, [AuthCheck, router, session, fetchSes])

  
  if(isLoading){
   return (
      <Box className='min-h-dvh grid place-items-center' aria-busy='true'>
         <CircularProgress/>
      </Box>
   )
  }
  else{
   return (
   <>
      <LandingNavBar/>
      <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval} intervalDelay={7500}/>
      <main className="min-h-dvh flex items-center justify-center px-4 pt-24 pb-10 select-none">
         <motion.div
            key='page'
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className='w-full max-w-[440px]'
         >
            <Box className='sm:ls-card sm:p-8 sm:shadow-modern text-ls-ink'>
               <h1 className='text-2xl md:text-[28px] font-semibold tracking-tight'>{AuthCheck? "Sign Up":"Login"}</h1>
               <p className="mt-1.5 text-[15px] text-ls-muted">
                  {AuthCheck? "Already have an account?" : "Don't have an account?"}{' '}
                  <button type='button' className="ls-link" onClick={() => handleAuth()}>
                     {AuthCheck? "Login" : "Sign Up"}
                  </button>
               </p>

               <Box component='form' className="flex flex-col gap-1 mt-8" onSubmit={handleSubmit} noValidate>
                  <label htmlFor="email" className="ls-label mb-1">Email</label>
                  <TextField
                     error={!validatedEmail}
                     helperText={validatedEmail? " " : emailMessage}
                     id="email"
                     type='email'
                     autoComplete='email'
                     placeholder='Enter Your Email'
                     onChange={(e) => handleEmailOnChange(e)}
                     value={email}
                     sx={muiTextArea}
                  />

                  <Box className='flex items-baseline justify-between mt-2 mb-1'>
                     <label htmlFor="password" className="ls-label">Password</label>
                     <button type='button' onClick={() => {setForgotPassword(true)}} className='text-sm font-medium text-ls-muted hover:text-ls-ink transition-colors'>
                        Forgot password?
                     </button>
                  </Box>
                  <TextField
                     error={!validatedPass}
                     helperText={validatedPass? " " : passwordMessage}
                     id="password"
                     type= {showPassword ? 'password' : 'text'}
                     autoComplete={AuthCheck ? 'new-password' : 'current-password'}
                     placeholder='Enter Your Password'
                     onChange={(e) => handlePasswordOnChange(e)}
                     value={password}
                     sx={muiTextArea}
                     slotProps={{
                        input: {
                           endAdornment: (
                              <InputAdornment position="end">
                                 <button type='button' onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Show password' : 'Hide password'} className='ls-icon-btn -mr-2'>
                                    {showPassword?
                                       <VisibilityIcon sx={{ fontSize: 20 }}/>
                                       :
                                       <VisibilityOffIcon sx={{ fontSize: 20 }}/>
                                    }
                                 </button>
                              </InputAdornment>
                           ),
                        }
                     }}
                  />

                  <button type="submit" className='ls-btn-primary w-full mt-4'>
                     {AuthCheck?"Sign Up":"Sign In"}
                  </button>
               </Box>

               <Box className='flex items-center gap-3 my-5 text-[13px] text-ls-subtle' aria-hidden='true'>
                  <span className='h-px flex-1 bg-white/10'></span>
                  or
                  <span className='h-px flex-1 bg-white/10'></span>
               </Box>

               <button type='button' onClick={(e) => handleGoogleLogin(e)} className='ls-btn-secondary w-full'>
                  <GoogleIcon sx={{ fontSize: 19 }}/>
                  Sign in with Google
               </button>
            </Box>
         </motion.div>
      </main>
      {loadPopup &&
         <NotiPopup vis={loadPopup} message={msg}  type={popupType} onClose={() => {setLoadPopup(false)}}/>
      }
      {forgotPassword &&
         <AddNew onClose={() => setForgotPassword(false)} vis={forgotPassword} handleAddNew={(e) => handleForgotPassword(e as string)}
         section='Enter an email ' title='Reset Password' placeholder='send request to this email' buttonTitle='Send Request'/>
      }
   </>
   )
   }
}

export default Page
