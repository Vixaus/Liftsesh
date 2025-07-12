'use client'
// React
import { useEffect, useState } from 'react'
// Next
import { useRouter } from 'next/navigation'
// Supabase 
import { supabase } from '@/supabase/client'
// Mui
import { Box } from '@mui/material'


export default function AuthCallback() {

   const [loading, setLoading] = useState<boolean>(true)
   const router = useRouter()

   useEffect(() => {
      const handleAuth = async () => {
         const { data : {session}} = await supabase.auth.getSession()
         if (session?.user) {
            setLoading(false)
            setTimeout(() => {
               router.replace('/home')
            }, 1500)
         } else {
            router.replace('/login')
         }
      }
      handleAuth()
   }, [])

   if(!loading){
      return (
         <Box className="flex flex-col items-center justify-center h-screen text-center bg-gray-900">
            <h1 className="md:text-[2rem] text-white/30 text-[1.3rem]">Successfully signed in.<br />Redirecting to your home page...</h1>
         </Box>
      )
   }
   else{
      return(
          <Box className="flex flex-col items-center justify-center h-screen text-center bg-gray-900">
            <h1 className="md:text-[2rem] text-white/30 text-[1.3rem]">Fetching data...</h1>
         </Box>
      )
   }
}
