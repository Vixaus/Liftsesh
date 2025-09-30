'use client'
// React
import { useEffect, useState } from 'react';
// Next
import Image from 'next/image';
import transparent from '@/public/images/transparent.png';
// Supabase
import { supabase } from '@/src/supabase/client';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box, Skeleton } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';
// import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// import { Select } from '@mui/material';
// import { MenuItem } from '@mui/material';
// // Component
// import Setting from '../../components/Setting'
import NavBar from '../../components/NavBar';
import ProfileDetail from '../../components/ProfileDetail';
import AlertPopup from '@/src/components/Popup/AlertPopup';
// Hooks
import { useAuthListener } from '../hooks/useAuthListener';
import { useFetchUserProfile } from '../hooks/useFetchData';
// Server Action
import { upload, upsert } from '@/src/app/action/supabaseAction';
import { format } from 'date-fns';
import { useQueryClient } from '@tanstack/react-query';

// const muiSelectSetting = {
//   color: 'white',
//   width: 150,
//   '& .MuiSelect-select': {
//     padding: {
//         xs: "8px",
//         md: "10px"
//     }
//   },
//   '& .MuiOutlinedInput-notchedOutline': {
//     borderColor: 'white',
//   },
//   '&:hover .MuiOutlinedInput-notchedOutline': {
//     borderColor: 'white', 
//   },
//   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//     borderColor: 'white', 
//   },
//   '& .MuiSvgIcon-root': {
//     color: 'white',
//   },
// }

type alert = 'success' | 'info' | 'warning' | 'error'

interface checkAlert {
   id: any
   message: string
   alertType: alert
}

interface userData {
   currentUserId: string
   currentUserEmail: string
   username: string
   oldUsername: string
   imageUrl: string
}

const Page = ({currentUserId, currentUserEmail, createdAt}: any) => {
   const [editUsername, setEditUsername] = useState<boolean>(false)
   const [oldUsername, setOldUsername] = useState<string>('')
   const [newUsername, setNewUsername] = useState<string>('')
   const [imageUrl, setImageUrl] = useState<string>('')
   const [moreDetail, setMoreDetail] = useState<boolean>(false)
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])
   const queryClient = useQueryClient()


   const { data: userData, isLoading } = useFetchUserProfile<userData>({currentUserId, currentUserEmail, createdAt})

   useEffect(()=>{
      if(userData){
         setOldUsername(userData?.oldUsername)
         setNewUsername(userData?.oldUsername)
         setImageUrl(userData?.imageUrl)
      }
   },[userData])

  const handleUploadPfp = async (file: File) => {

   const { error, data } = await upload('the-system-storage', `profile/${userData?.currentUserId}`, file)

   if(data && !error){
      const errorUpsert = await upsert('user_profile', {email: userData?.currentUserEmail, user_id: userData?.currentUserId, image_url: userData?.imageUrl}, 'email')

      if(errorUpsert){
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to upload a new profile', alertType: 'error'}])
      }
      else{
         setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully uploaded a new profile', alertType: 'success'}])
      }

      setStartInterval(true)
   }
   else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to upload a new profile', alertType: 'error'}])
      setStartInterval(true)
   }

}

const ValidateUsername = (newUsername: string) => {
   if (oldUsername == newUsername) {
      setAlertTable((e) => [...e, {id: Date.now(), message: 'You cannot update the same username', alertType: 'error'}])
      setStartInterval(true)
      setEditUsername(false)
      return false
   }

   if(newUsername.length < 3 || newUsername.length > 15 || newUsername.includes(' ')){
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Username must be between 3 and 15 characters and cannot contain spaces', alertType: 'error'}])
      setStartInterval(true)
      setEditUsername(false)
      return false
   }
   return true
}

const handleEditUser = async () => {

   if(!ValidateUsername(newUsername)) return

    const error = await upsert('user_profile', {username: newUsername, email: userData?.currentUserEmail, user_id: userData?.currentUserId, image_url: imageUrl}, 'email')

   if(error){
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to update a new user name', alertType: 'error'}])
   }
   else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully upadated a new username', alertType: 'success'}])
   }

   queryClient.invalidateQueries({ queryKey: ['user_profile'] })

   setStartInterval(true)
   setOldUsername(newUsername)
   setEditUsername(false)
}

useEffect(()=>{
   const channel = supabase.channel(`user-profile-channel`)
   channel
   .on(
      "postgres_changes", 
      {event: "*", schema: "public", table: "user_profile"}, 
      (payload) => {
         if (payload.eventType !== 'DELETE' && payload.new?.image_url) {
         setImageUrl(`${payload.new.image_url}?t=${Date.now()}`)
         }
      }
   )
   .subscribe()

   return () => {
      channel.unsubscribe();
   };

   },[])

   useAuthListener()

  if (isLoading) {
    return (
      <>
        <NavBar/>
        <AnimatePresence>
          <motion.div
            className='md:ml-[75px] h-[calc(100vh-130px)] px-7 py-2 text-white
                        md:h-[calc(100vh-70px)] select-none'
            key='loading'
            initial={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0 } }}
          >
            <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Setting</h1>
            <Box className='flex flex-col h-full w-full glass-blue rounded-2xl p-3 overflow-auto custom-scrollbar shadow-modern'>
              <Box className='md:h-[200px] md:justify-start flex place-items-center justify-center glass h-[150px] w-full rounded-xl'>
                <Box className='md:ml-[50px] relative'>
                  <Skeleton variant='circular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 110, md: 150}, height: {xs: 110, md: 150} }} />
                </Box>
                <Box className='md:ml-10 md:gap-3 flex flex-col ml-7 gap-2'>
                  <Skeleton variant='text' width={130} height={50} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Skeleton variant='text' width={100} height={30} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                </Box>
              </Box>
            </Box>
          </motion.div>
        </AnimatePresence>
      </>
    )
  }
   else {
      return (
      <>
         <NavBar/>
         <AnimatePresence>
            <Box className='w-screen flex justify-center'>
               <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
            </Box>
         <motion.div
            className='md:ml-[75px] h-[calc(100vh-130px)] px-7 py-2 text-white
                        md:h-[calc(100vh-100px)] select-none'
            key='page'
            initial={{ x: 0, opacity: 0 , transition: { duration: 0 }}}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
         >
            <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Setting</h1>
            <Box className='flex flex-col h-full w-full glass-blue rounded-2xl p-3 overflow-auto custom-scrollbar shadow-modern'>
               <Box className={`md:h-[200px] md:justify-start flex place-items-center justify-center glass h-[150px] w-full ${moreDetail? "rounded-t-xl" : "rounded-xl"}`}>

                  <Box className='md:ml-[50px] relative'>
                     <Box className='rounded-[50%] bg-gradient-to-r from-primary-200 to-secondary-100 p-1'>
                        <Image priority width='150' height='150' className='md:size-[150px] size-[100px] rounded-[50%] z-10 object-cover shadow-modern' src={imageUrl || transparent} alt="pfp" />
                     </Box>
                     
                     <Box component='label' htmlFor='uploadPfp' className='md:right-2 absolute bottom-0 right-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-[50%] p-[2px] z-20 cursor-pointer hover-scale-105 transition-all duration-200'>
                        <EditIcon sx={{ color: 'white' }}/>
                     </Box>

                     <Box 
                     component='input'
                     id='uploadPfp'
                     type='file' 
                     accept='image/*' 
                     onChange={(e) => {
                           const file = e.target.files?.[0]
                           if (file) handleUploadPfp(file)
                        }}
                        className="hidden"
                     />
                  </Box>
                  <Box className='md:ml-10 md:gap-3 flex flex-col ml-7 gap-2'>
                     <h2 className='md:text-3xl text-2xl font-bold bg-gradient-to-r from-primary-200 to-secondary-100 bg-clip-text text-transparent'>{oldUsername}</h2>
                     <button onClick={() => setMoreDetail(!moreDetail)} className='flex gap-1 hover-scale-105 transition-all duration-200'>
                        <span className='md:text-lg text-md text-white/70'>See more detail</span>
                        <motion.div
                           className='z-20'
                           animate={{ rotate: moreDetail ? 0 : -90 }}
                           transition={{ duration: 0.15 }}
                        >
                           <Box className='text-white/70'>
                           <KeyboardArrowDownIcon/>
                           </Box>
                        </motion.div>
                     </button>
                  </Box>
               </Box>
               
               <AnimatePresence>
               {moreDetail && (
                  <motion.div
                     className={`pt-5 glass w-full rounded-b-xl px-3 flex flex-col gap-3`}
                     key='detailDropDown'
                     initial={{ y: -20, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     exit={{ y: -20, opacity: 0 }}
                     transition={{ duration: 0.15 }}
                  >

                  <ProfileDetail editUsername={editUsername} oldUsername={oldUsername} userEmail={userData?.currentUserEmail} joinDate={format(createdAt, 'd MMMM yyyy')}
                  setNewUsername={setNewUsername} handleEditUser={handleEditUser} setEditUsername={setEditUsername}
                  />
                     
                  </motion.div>
               )}
               </AnimatePresence>
            
         { /*    <Setting toggle={setMeasureDD} toggleVar={MeasureDD} icon={MonitorWeightIcon} title='Units'>
               <Box className='flex flex-col gap-5 ml-8'>
                     <Box className='md:text-lg flex gap-10 place-items-center'>
                     <h4>Weight Units</h4>
                     <Select
                        value={unitWeight}
                        onChange={(e) => {setUnitWeight(e.target.value)}}
                        variant="outlined"
                        sx={{...muiSelectSetting}}
                     >
                        <MenuItem value="Kilograms">Kilograms</MenuItem>
                        <MenuItem value="Pounds">Pounds</MenuItem>
                     </Select>
                     </Box>
                  <Box className='md:text-lg flex gap-7 place-items-center'>
                     <h4>Distance Units</h4>
                     <Select
                        value={unitDistance}
                        onChange={(e) => {setUnitDistance(e.target.value)}}
                        variant="outlined"
                        sx={{...muiSelectSetting}}
                     >
                        <MenuItem value="Kilograms">Meters</MenuItem>
                        <MenuItem value="Pounds">Miles</MenuItem>
                     </Select>
                  </Box>
               </Box>
               </Setting> */}
            </Box>
         </motion.div>
         </AnimatePresence>
      </>
      )
   }
}

export default Page