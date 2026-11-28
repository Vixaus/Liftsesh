'use client'

// React
import { useEffect, useState, useLayoutEffect } from "react";
// Supabase
import { supabase } from "@/src/supabase/client";
// Next
import { useRouter } from "next/navigation";
// Mui
import { Box, CircularProgress } from "@mui/material"
import { TextField, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
// Lib
import { muiTextArea } from "@/src/lib/muiTextArea";
import { validatePassword, validateConfirmPassword } from "@/src/lib/validation";
// Component
import NotiPopup from "@/src/components/Popup/NotiPopup";

const PasswordReset = () => {

   const [password,setPassword] = useState<string>("")
   const [confirmPass, setConfirmPass] = useState<string>("")
   const [showPassword, setShowPassword] = useState<boolean>(true)
   const [showConfirmPass, setShowConfirmPass] = useState<boolean>(true)
   const [passIsTheSame, setPassIsTheSame] = useState<boolean>(true)
   const [loadPopup, setLoadPopup] = useState<boolean>(false)
   const [msg, setMsg] = useState<any>(null)
   const [popupType, setPopupType] = useState<any>(null)
   const [validatedPass, setValidatedpass] = useState<boolean>(true)
   const [passwordMessage, setPasswordMessage] = useState<string>("")
   const [confirmPasswordMessage, setConfirmPasswordMessage] = useState<string>("")
   const [isLoading, setIsLoading] = useState<boolean>(true)
   const router = useRouter()

   const checkPassword = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newPassword = e.target.value
      setPassword(newPassword)

      const validation = validatePassword(newPassword)
      setValidatedpass(validation.isValid)
      setPasswordMessage(validation.message)

      // Also check confirm password match
      const confirmValidation = validateConfirmPassword(newPassword, confirmPass)
      setPassIsTheSame(confirmValidation.isValid)
      setConfirmPasswordMessage(confirmValidation.message)
   }

   const checkConfirmPass = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newConfirmPass = e.target.value
      setConfirmPass(newConfirmPass)

      const validation = validateConfirmPassword(password, newConfirmPass)
      setPassIsTheSame(validation.isValid)
      setConfirmPasswordMessage(validation.message)
   }

   const setNewPassword = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      if(passIsTheSame && validatedPass){
         setLoadPopup(true)
         setPopupType('progress')
         setMsg("Updating password")

         const { error } = await supabase.auth.updateUser({
            password
         })

         if(!error){
            setPopupType('check')
            setMsg("The password has been updated. Redirecting to home page...")
            const timer = setTimeout(() => {
               router.push('/overview')
            }, 2000)
            return () => clearTimeout(timer)
         }
         else{
            setPopupType('x')
            setMsg("Failed to update password, please try again")
         }
      }
   }

   useEffect(() => {
      const fetchSession = async () => {
         const code = new URLSearchParams(window.location.search).get('code')

         if(!code){
            router.push('/login')
            return
         }
         else{
            setIsLoading(false)
         }

         await supabase.auth.exchangeCodeForSession(code)
      }

      fetchSession()
   }, [router])

   useLayoutEffect(() => {
      document.title = "Liftsesh - Password Reset"

      const metaDescription = document.querySelector('meta[name="description"]')
      if (metaDescription) {
        metaDescription.setAttribute('content', 'Reset your password with our password reset page.')
      }
   }, [])

  const revealButton = (shown: boolean, toggle: () => void) => (
     <InputAdornment position="end">
        <button type='button' onClick={toggle} aria-label={shown ? 'Show password' : 'Hide password'} className='ls-icon-btn -mr-2'>
           {shown ? <VisibilityIcon sx={{ fontSize: 20 }}/> : <VisibilityOffIcon sx={{ fontSize: 20 }}/>}
        </button>
     </InputAdornment>
  )

  if(isLoading){
     return (
        <Box className='min-h-dvh grid place-items-center' aria-busy='true'>
           <CircularProgress />
        </Box>
     )
    }
    else{
      return (
         <>
            <main className='min-h-dvh flex items-center justify-center px-4 py-10'>
               <Box component='form' onSubmit={(e) => setNewPassword(e)} className='w-full max-w-[440px] flex flex-col sm:ls-card sm:p-8 sm:shadow-modern'>
                  <h1 className="text-2xl md:text-[28px] font-semibold tracking-tight text-ls-ink">Reset your password</h1>
                  <p className='mt-1.5 text-[15px] text-ls-muted'>Choose a new password for your Liftsesh account.</p>

                  <Box className='flex flex-col gap-1 mt-8'>
                     <label htmlFor="newPass" className="ls-label mb-1">New Password</label>
                     <TextField
                        error={!validatedPass}
                        helperText={validatedPass? " " : passwordMessage}
                        id="newPass"
                        type= {showPassword ? 'password' : 'text'}
                        placeholder='Enter Your Password'
                        autoComplete='new-password'
                        onChange={(e) => checkPassword(e)}
                        value={password}
                        sx={muiTextArea}
                        slotProps={{ input: { endAdornment: revealButton(showPassword, () => setShowPassword(!showPassword)) } }}
                     />
                     <label htmlFor="confirmPass" className="ls-label mt-2 mb-1">Confirm New Password</label>
                     <TextField
                        error={!passIsTheSame}
                        helperText={passIsTheSame? " " : confirmPasswordMessage}
                        id="confirmPass"
                        type= {showConfirmPass ? 'password' : 'text'}
                        placeholder='Confirm your password'
                        autoComplete='new-password'
                        onChange={(e) => checkConfirmPass(e)}
                        value={confirmPass}
                        sx={muiTextArea}
                        slotProps={{ input: { endAdornment: revealButton(showConfirmPass, () => setShowConfirmPass(!showConfirmPass)) } }}
                     />

                     <button type="submit" className='ls-btn-primary w-full mt-4'>
                        Submit
                     </button>
                  </Box>
               </Box>
            </main>
            {loadPopup &&
               <NotiPopup vis={loadPopup} message={msg}  type={popupType} onClose={() => {setLoadPopup(false)}}/>
            }
         </>
      )
   }
}

export default PasswordReset
