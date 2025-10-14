'use client'
// React
import React, { FormEvent, useEffect, useState } from 'react'
// Next
import { useRouter } from 'next/navigation'
// Framer motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import Button from '@mui/material/Button'
import { Box, CircularProgress } from '@mui/material'
import { TextField, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { grey, lightBlue } from '@mui/material/colors';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockIcon from '@mui/icons-material/Lock';
import GoogleIcon from '@mui/icons-material/Google';
// Components
import NotiPopup from '../../components/Popup/NotiPopup'
import LandingNavBar from '../../components/Navbar/LandingNavbar'
import AlertPopup from '@/src/components/Popup/AlertPopup'
// Lib
import { muiTextArea } from '../../lib/muiTextArea';
import { hoverMui } from '../../lib/hoverMui'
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
        setMsg("Failed to sign up")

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
      <Box className='bg-gray-900 w-screen h-screen flex select-none place-items-center justify-center'>
         <CircularProgress/>
      </Box>
   )
  }
  else{
   return (
   <>
      <LandingNavBar/>
      <Box className="flex flex-col justify-center place-items-center bg-[#111827] select-none h-screen w-screen">
         <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval} intervalDelay={7500}/>
         <AnimatePresence>
            <motion.div
               layout
               key='page'
               initial={{ y: 0, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: 0, opacity: 0 }}
               transition={{ duration: 0.25 }}
               className='will-change-transform'
            >
               <Box className='md:w-[600px] md:h-[650px] md:mt-16 md:px-10 md:py-0 md:bg-[#0E1E37] md:backdrop-blur-xl md:shadow-xl md:shadow-gray-800 md:border-2 md:border-gray-200/10
                        p-10 w-screen flex flex-col rounded-xl overflow-hidden text-white'>
                  <Box className="my-10">
                     <h1 className='md:mb-2 text-[2rem] md:text-[40px] font-semibold bg-customBlue'>{AuthCheck? "Sign Up":"Login"}</h1>
                     <Box className="flex flex-row gap-3">
                        <span className='md:text-[20px] flex flex-row'>{AuthCheck? "Already have an account?" : " Don't have an account?"}</span>
                        <button className="md:text-[20px] underline hover:cursor-pointer transition duration-100 ease-in-out hover:text-white/80 active:text-white/70"
                           onClick={() => handleAuth()}
                        >
                           {AuthCheck? "Login" : "Sign Up"}
                        </button>
                     </Box>
                  </Box>

                  <Box component='form' className=" flex flex-col gap-3" onSubmit={handleSubmit}>
                     <Box className="flex flex-col">
                        <label htmlFor="email" className="md:text-[23px] mb-[0.5rem]"><AccountCircle sx={{fontSize:{md:'30px'}, marginBottom:'5px'}}></AccountCircle> Email</label>
                        <TextField
                           error={!validatedEmail}
                           helperText={validatedEmail? " " : emailMessage}
                           id="email"
                           placeholder='Enter Your Email'
                           size='small'
                           onChange={(e) => handleEmailOnChange(e)}
                           value={email}
                           sx={{...muiTextArea}}
                           FormHelperTextProps={{
                              sx: { 
                                 margin: '8px 0 0 0',
                                 fontSize: '0.75rem'
                              }
                           }}
                        />
                     </Box>

                     <Box className="flex flex-col">
                     <label htmlFor="password" className="md:text-[23px] mb-[0.5rem]"><LockIcon sx={{ marginBottom:'5px'}}></LockIcon> Password</label>
                     <TextField
                        error={!validatedPass}
                         helperText={validatedPass? " " : passwordMessage}
                        id="password"
                        type= {showPassword ? 'password' : 'text'}
                        placeholder='Enter Your Password'
                        size='small'
                        onChange={(e) => handlePasswordOnChange(e)}
                        value={password}
                        sx={{...muiTextArea}}
                        FormHelperTextProps={{
                           sx: { 
                              margin: '8px 0 0 0',
                              fontSize: '0.75rem'
                           }
                        }}
                        slotProps={{
                           input: {
                              endAdornment: (
                                 <InputAdornment position="end">
                                    <Box onClick={() => setShowPassword(!showPassword)} className='cursor-pointer'>
                                       {showPassword? 
                                          <VisibilityIcon sx={{color: 'white'}}/> 
                                          : 
                                          <VisibilityOffIcon sx={{color: 'white'}}/>
                                       }
                                    </Box>
                                 </InputAdornment>
                              ),
                           }
                        }}
                     />
                  </Box>

                  <Box className='w-full flex flex-row-reverse'>
                     <Box onClick={() => {setForgotPassword(true)}}
                        className='font-semibold underline transition duration-100 ease-in-out hover:text-white/80 active:text-white/70 inline-block md:text-[18px] cursor-pointer'>
                        Forgot password?
                     </Box>
                  </Box>
                     <Button 
                        variant="contained"
                        type="submit"
                        sx={{
                           fontSize: {
                              xs: '14px',
                              md: '18px'
                           },
                           backgroundColor: grey[100],
                           color: 'black',
                           borderRadius: '0.5rem',
                           px: '1rem',
                           py: '0.4rem',
                           ...hoverMui(grey[400], grey[500])
                        }}
                        >
                           {AuthCheck?"Sign Up":"Sign In"}
                     </Button>
                     
                  </Box>

                  <span className='md:text-[1.2rem] mx-auto m-2 text-white/80'>or</span>
                  <Button 
                        onClick={(e) => handleGoogleLogin(e)}
                        variant="contained"
                        type="submit"
                        sx={{
                           fontSize: {
                              xs: '14px',
                              md: '18px'
                           },
                           backgroundColor: lightBlue[700],
                           color: 'white',
                           borderRadius: '0.5rem',
                           px: '1rem',
                           py: '0.4rem',
                           ...hoverMui(lightBlue[800], lightBlue[900])
                        }}
                     > 
                        <GoogleIcon sx={{
                           fontSize:{
                              xs: '20px',
                              md: '26px'
                           },
                           marginRight: 1
                        }}/>
                        Sign in with Google
                  </Button>
                  <br />
               </Box>
            </motion.div>
         </AnimatePresence>
      </Box>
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