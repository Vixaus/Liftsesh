'use client'

// React
import { useEffect, useState, useLayoutEffect } from "react";
// Supabase
import { supabase } from "@/src/supabase/client";
// Next
import { useRouter } from "next/navigation";
// Mui
import { Box, Button } from "@mui/material"
import { grey } from "@mui/material/colors";
import { TextField, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
// Lib
import { muiTextArea } from "@/src/lib/muiTextArea";
import { hoverMui } from "@/src/lib/hoverMui";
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
               router.push('/home')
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

  if(isLoading){
     return (
        <Box className='bg-[#111827] w-screen h-screen flex'>
           <h1 className='md:text-[5rem] mx-auto my-auto text-[2rem] text-white/30 '>Loading...</h1>
        </Box>
     )
    }
    else{
      return (
         <>
            <Box className='w-screen h-screen bg-[#111827] flex place-items-center justify-center'>
               <Box component='form' onSubmit={(e) => setNewPassword(e)} className='md:border-gray-200/10 md:border-2 md:p-10 md:size-[520px] md:bg-[#0E1E37] md:rounded-xl flex flex-col w-full p-[50px] md:shadow-modern'>
                  <h1 className="md:text-3xl md:mx-auto max-md:mb-10 text-xl font-bold text-white">Liftsesh - Password Reset</h1>
                  <Box className='flex flex-col md:my-[85px]'>
                     <label htmlFor="newPass" className="md:text-xl md:mb-3 text-lg text-white mb-2">Enter New Password</label>
                     <TextField
                        error={!validatedPass}
                        helperText={validatedPass? " " : passwordMessage}
                        id="newPass"
                        type= {showPassword ? 'password' : 'text'}
                        placeholder='Enter Your Password'
                        size='small'
                        onChange={(e) => checkPassword(e)}
                        value={password}
                        sx={{...muiTextArea}}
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
                              )
                           }
                        }}
                     />
                     <label htmlFor="confirmPass" className=" md:text-xl md:my-3 text-lg text-white my-3">Confirm New Password</label>
                     <TextField
                        error={!passIsTheSame}
                        helperText={passIsTheSame? " " : confirmPasswordMessage}
                        id="confirmPass"
                        type= {showConfirmPass ? 'password' : 'text'}
                        placeholder='Confirm your password'
                        size='small'
                        onChange={(e) => checkConfirmPass(e)}
                        value={confirmPass}
                        sx={{...muiTextArea, fontSize:{
                           xs: '10px'
                        }}}
                        slotProps={{
                           input: {
                              endAdornment: (
                              <InputAdornment position="end">
                                 <Box onClick={() => setShowConfirmPass(!showConfirmPass)} className='cursor-pointer'>
                                    {showConfirmPass? 
                                      <VisibilityIcon sx={{color: 'white'}}/> 
                                       : 
                                       <VisibilityOffIcon sx={{color: 'white'}}/>
                                    }
                                 </Box>
                              </InputAdornment>
                              )
                           }
                        }}
                        FormHelperTextProps={{
                           sx: { 
                              margin: '8px 0 0 0',
                              fontSize: '0.75rem',
                              color: !passIsTheSame ? '#f44336' : 'rgba(255, 255, 255, 0.7)'
                           }
                        }}
                     />
                    
                     <Button
                        variant="contained"
                        type="submit"
                        sx={{
                           fontSize: {
                              xs: '14px',
                              md: '18px'
                           },
                           mt: {
                              xs: '30px',
                              md: '50px'
                           },
                           backgroundColor: grey[100],
                           color: 'black',
                           borderRadius: '0.5rem',
                           px: '1rem',
                           py: '0.4rem',
                           ...hoverMui(grey[400], grey[500])
                        }}
                        >
                           Submit
                     </Button>

                  </Box>
               </Box>
            </Box>
            {loadPopup && 
               <NotiPopup vis={loadPopup} message={msg}  type={popupType} onClose={() => {setLoadPopup(false)}}/>
            }
         </>
      )
   }
}

export default PasswordReset