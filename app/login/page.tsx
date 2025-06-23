'use client'
// React
import React, { FormEvent, useEffect, useState } from 'react'
// Next
import { useRouter } from 'next/navigation'
// Supabase
import { supabase } from '@/supabase/client';
// Mui
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import TextField from '@mui/material/TextField';
import { grey } from '@mui/material/colors';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockIcon from '@mui/icons-material/Lock';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
// Components
import NotiPopup from '../components/Popup/NotiPopup'
import LandingNavBar from '../components/LandingNavbar'
// Lib
import { muiTextArea } from '../lib/muiTextArea';
import { hoverScaleMui } from '../lib/hoverScaleMui'
const Page = () => {

  const [AuthCheck, setAuthCheck] = useState<boolean>(true)
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(true)
  const [loadPopup, setLoadPopup] = useState<boolean>(false)
  const [msg, setMsg] = useState<any>(null)
  const [popupType, setPopupType] = useState<any>(null)
  const router = useRouter()

  const fetchSession =  async () => {
    const CurrentSession = await supabase.auth.getSession()
    const userSession = CurrentSession.data.session

    setLoading(false)

    if (userSession){
      router.push('/home')
    }
    else{
      router.push('/login')
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setPopupType(null)
    setMsg(null)
    setLoadPopup(true)
  
    if (AuthCheck){
      const { error: signUpError  } = await supabase.auth.signUp({email, password})

      if (signUpError ){
        console.log(signUpError.message)
        setPopupType('x')
        setMsg("Failed to sign up")

      }else{
        addUserProfile()
        setPopupType('check')
        setMsg("Successfully signed up")
        setTimeout(() => {
          router.push('/home')
        }, 2000)
      }
    }
    else{
      const { error: signInError  } = await supabase.auth.signInWithPassword({email, password})

      if (signInError ){
        console.log(signInError.message)
        setPopupType('x')
        setMsg("Incorrect username or password")

      }else{
        setPopupType('check')
        setMsg("Logged in")
        setTimeout(() => {
          router.push('/home')
        }, 2000)
      }
    }
  }

  const addUserProfile = async () => {
    const { error } = await supabase
    .from('user_profile')
    .upsert(
      [{email: email, username: `user_${Date.now()}`}],
      {onConflict: 'email'}
    )

    if(error) {
      console.log(error)
      return
    }
  }


  const handleAuth = () => {
    setAuthCheck(!AuthCheck)
    setEmail("")
    setPassword("")
  }

  useEffect(() => {
    fetchSession()
  },[])

  if(loading){
    return(
    <Box className='grid place-items-center min-h-screen bg-gray-900'>
      <Box className="flex flex-col">
          <h1 className=' text-white text-[40px] opacity-50'>Loading...</h1>
      </Box>
    </Box>
    )
  }else {
    return (
    <>
      <LandingNavBar/>
      <Box className="md:h-[calc(100vh-70px)] grid place-items-center h-[calc(100vh-65px)] bg-gray-900">
        <Box className='md:size-[600px] md:px-10 md:py-0 md:backdrop-blur-xl md:bg-gray-800 md:shadow-xl md:shadow-gray-800 md:border-2 md:border-gray-600 
                        p-10 w-screen flex flex-col rounded-2xl overflow-hidden text-white'>
        <Box className="my-10">
          <h1 className='md:mb-2 text-[2rem] md:text-[40px] font-semibold bg-customBlue'>{AuthCheck? "Sign Up":"Login"}</h1>
          <Box className="flex flex-row gap-3">
            <h2 className='md:text-[20px] flex flex-row'>{AuthCheck? "Already have an account?" : " Don't have an account?"}</h2>
            <button className="md:text-[20px] underline hover:cursor-pointer transition duration-100 ease-in-out hover:scale-110"
              onClick={() => handleAuth()}
            >
              {AuthCheck? "Login" : "Sign Up"}
            </button>
          </Box>
        </Box>

        <Box component='form' className="md:gap-8 flex flex-col gap-5" onSubmit={handleSubmit}>
          <Box className="flex flex-col">
            <label htmlFor="email" className="md:text-[23px] mb-[0.5rem]"><AccountCircle sx={{fontSize:{md:'30px'}, marginBottom:'5px'}}></AccountCircle> Email</label>
            <TextField
              id="email"
              placeholder='Enter Your Email'
              size='small'
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              sx={{...muiTextArea}}
            />
          </Box>

          <Box className="flex flex-col">
            <label htmlFor="password" className="md:text-[23px] mb-[0.5rem]"><LockIcon sx={{ marginBottom:'5px'}}></LockIcon> Password</label>
            <TextField
              id="password"
              type='password'
              placeholder='Enter Your Password'
              size='small'
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              sx={{...muiTextArea}}
            />
          </Box>

        <Box>
          <FormControlLabel 
            control={
              <Checkbox 
              defaultChecked
              icon={<CheckBoxOutlineBlankIcon 
                sx={{
                  border:'1px solid white',
                  borderRadius:'3px'
                }} 
              />}
              checkedIcon={<CheckBoxIcon 
                sx={{
                  backgroundColor:'white',
                  borderRadius:'3px',
                }} 
              />}
              sx={{
                '&.Mui-checked':{color: grey[900]},
                ...hoverScaleMui(1.1),
              }}
              />
            } 
            label="Remember me"
            sx={{fontSize:'20px'}}
            slotProps={{
              typography: {
                fontWeight: 'semibold',
              },
            }}
          />
          <a href="" className='font-semibold underline transition duration-100 ease-in-out hover:scale-105 inline-block md:text-[18px]'>Forgot password?</a>
        </Box>

          <Button 
            variant="contained"
            type="submit"
            sx={{
              fontSize: {
                xs: '14px',
                md: '16px'
              },
              backgroundColor: grey[100],
              color: 'black',
              borderRadius: '0.5rem',
              px: '1rem',
              py: '0.5rem',
              mt: '0.5rem',
              mb: '2rem',
              ...hoverScaleMui(1.1)
              }}
            >
              {AuthCheck?"Sign Up":"Sign In"}
          </Button>

        </Box>

        </Box>
      </Box>
      <NotiPopup vis={loadPopup} message={msg}  type={popupType} onClose={() => {setLoadPopup(false)}}/>
    </>
    )
  }
}

export default Page