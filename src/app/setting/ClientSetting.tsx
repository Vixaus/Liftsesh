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
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import LogoutIcon from '@mui/icons-material/Logout';
// import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import { Select, SelectChangeEvent } from '@mui/material';
import { MenuItem } from '@mui/material';
// // Component
import ConfirmPopup from '../../components/Popup/ConfirmPopup'
import NavBar from '../../components/NavBar';
import ProfileDetail from '../../components/ProfileDetail';
import AlertPopup from '@/src/components/Popup/AlertPopup';
import UpdateLog from '@/src/components/Popup/UpdateLog';
import SendEmail from '@/src/components/Popup/SendEmail';
// Hooks
import { useAuthListener } from '../hooks/useAuthListener';
import { useFetchUserProfile } from '../hooks/useFetchData';
import { useFetchImage } from '../hooks/useFetchImage';
// Server Action
import { upload, upsert } from '@/src/app/action/supabaseAction';
import { format } from 'date-fns';
import { useQueryClient } from '@tanstack/react-query';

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
}

const Page = ({currentUserId, currentUserEmail, createdAt}: any) => {

   const [editUsername, setEditUsername] = useState<boolean>(false)
   const [oldUsername, setOldUsername] = useState<string>('')
   const [newUsername, setNewUsername] = useState<string>('')
   const [imageUrl, setImageUrl] = useState<string>(``)
   const [moreDetail, setMoreDetail] = useState<boolean>(false)
   const [startInterval, setStartInterval] = useState<boolean>(false)
   const [alertTable, setAlertTable] = useState<checkAlert[]>([])
   const [visibleConfirm, setVisibleConfirm] = useState<boolean>(false)
   const [confirmTitle, setConfirmTitle] = useState<string>('')
   const [confirmMessage, setConfirmMessage] = useState<string>('')
   const [confirmButtonTitle, setConfirmButtonTitle] = useState<string>('')
   const [visibleUpdateLog, setVisibleUpdateLog] = useState<boolean>(false)
   const [visibleSendEmail, setVisibleSendEmail] = useState<boolean>(false)
   const [emailSubject, setEmailSubject] = useState<string>('')
   
   const queryClient = useQueryClient()

   const { data: userData, isLoading } = useFetchUserProfile<userData>({currentUserId, currentUserEmail, createdAt})

   useEffect(()=>{
      if(userData){
         setOldUsername(userData?.oldUsername)
         setNewUsername(userData?.oldUsername)
      }
   },[userData])

   const url = useFetchImage({userId: currentUserId})

   useEffect(()=>{
      setImageUrl(url)
   },[url])

  const handleUploadPfp = async (file: File) => {

   const { error, data } = await upload('the-system-storage', `profile/${userData?.currentUserId}`, file)

   if(data && !error){
      const errorUpsert = await upsert('user_profile', {email: userData?.currentUserEmail, user_id: userData?.currentUserId, image_url: data}, 'email')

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

    const error = await upsert('user_profile', {username: newUsername, email: userData?.currentUserEmail, user_id: userData?.currentUserId}, 'email')

   if(error){
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to update a new user name', alertType: 'error'}])
   }
   else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully updated a new username', alertType: 'success'}])
   }

   queryClient.invalidateQueries({ queryKey: ['user_profile'] })

   setStartInterval(true)
   setOldUsername(newUsername)
   setEditUsername(false)
}

const handleLogout = async () => {
   setConfirmTitle('Logout')
   setConfirmMessage('Are you sure you want to logout?')
   setConfirmButtonTitle('Logout')
   setAlertTable([])
   setVisibleConfirm(true) 
}

const handleRemoveAllRoutine = async () => {
   setConfirmTitle('Delete All Routines')
   setConfirmMessage('Are you sure you want to delete all your workout routines? This action cannot be undone and will permanently remove all your routine data.')
   setConfirmButtonTitle('Delete All')
   setVisibleConfirm(true) 
   queryClient.invalidateQueries({ queryKey: ['routine', userData?.currentUserId] })
}

const handleResetStreak = async () => {
   setConfirmTitle('Reset Streak')
   setConfirmMessage('Are you sure you want to reset your streak? This action cannot be undone and will permanently reset your streak.')
   setConfirmButtonTitle('Reset Streak')
   setVisibleConfirm(true) 
   queryClient.invalidateQueries({ queryKey: ['streak'] })
}

const handleUpdateUnitMeasurement = async (e: React.ChangeEvent<HTMLInputElement> | SelectChangeEvent<string>) => {
   const error = await upsert('user_setting', {unit_measure: e.target.value, user_id: userData?.currentUserId}, 'user_id')

   if(error){
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to update unit measurement', alertType: 'error'}])
   }
   else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully updated a new unit measurement', alertType: 'success'}])
   }
   queryClient.invalidateQueries({ queryKey: ['user_setting'] })
   setStartInterval(true)
}

const handleSendEmail = (e: any) => {
   setVisibleSendEmail(true)
   if(e.currentTarget.id === 'feedback'){
      setEmailSubject('Liftsesh Feedback')
   }
   else if(e.currentTarget.id === 'request'){   
      setEmailSubject('Liftsesh Feature Request')
   }
}

useEffect(()=>{
   const channel = supabase.channel(`user-profile-channel`)
   channel
   .on(
      "postgres_changes", 
      {event: "*", schema: "public", table: "user_profile"}, 
      (payload) => {
         if(payload.eventType !== 'DELETE' && payload.new?.image_url) {
            setImageUrl(`${payload.new.image_url}?v=${Date.now()}`)
            const localImageUrl = {url: `?v=${Date.now()}`}
            localStorage.setItem('imageUrl', JSON.stringify(localImageUrl))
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
            <Box className='flex flex-col h-full w-full glass-blue rounded-2xl p-3 overflow-auto custom-scrollbar shadow-modern gap-4'>
              <Box className='md:h-[200px] md:justify-start flex place-items-center justify-center glass h-[150px] w-full rounded-xl p-4'>
                <Box className='md:ml-[50px] relative'>
                  <Skeleton variant='circular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 110, md: 150}, height: {xs: 110, md: 150} }} />
                </Box>
                <Box className='md:ml-10 md:gap-3 flex flex-col ml-7 gap-2'>
                  <Skeleton variant='text' width={130} height={50} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Skeleton variant='text' width={100} height={30} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                </Box>
              </Box>

              <Box className='w-full flex flex-col glass p-3 rounded-xl'>
                  <Skeleton variant='text' width={130} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Box className='md:flex-row md:gap-2 flex-col flex w-full'>
                    <Skeleton variant='text' width={'100%'} height={60} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                    <Skeleton variant='text' width={'100%'} height={60} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                    <Skeleton variant='text' width={'100%'} height={60} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  </Box>
              </Box>

              <Box className='w-full flex flex-col glass p-3 rounded-xl'>
                  <Skeleton variant='text' width={130} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Box className='md:flex-row md:place-items-center  flex-col flex gap-2'>
                    <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: 130, height: {xs: 40, md: 60} }} />
                    <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: '100%', md: 130}, height: 60 }} />
                  </Box>
              </Box>

              <Box className='w-full flex flex-col glass p-3 rounded-xl'>
                  <Skeleton variant='text'sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: 130, height: {xs: 60, md: 40} }} />
                  <Box className='md:flex-row md:gap-2 flex-col flex place-items-center w-full'>
                    <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: '100%', md: 130}, height: 60 }} />
                    <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: '100%', md: 130}, height: 60 }} />
                    <Skeleton variant='text' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: '100%', md: 130}, height: 60}} />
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
         <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
         <AnimatePresence>
         <motion.div
            className='md:ml-[75px] h-[calc(100vh-130px)] px-7 py-2 text-white
                        md:h-[calc(100vh-100px)] select-none'
            key='page'
            initial={{ x: 0, opacity: 0 , transition: { duration: 0 }}}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
         >
            <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Setting</h1>
            <Box className='flex flex-col h-full w-full glass-blue rounded-2xl p-3 overflow-auto custom-scrollbar shadow-modern '>
               <Box className={`md:h-[200px] md:justify-start flex place-items-center justify-center glass h-[150px] w-full ${moreDetail? "rounded-t-xl" : "rounded-xl"} py-4`}>

                  <Box className='md:ml-[50px] relative'>
                     <Box className='rounded-[50%] bg-gradient-to-r from-blue-400 to-cyan-400 p-1 shadow-lg'>
                     <Image
                        width='150' 
                        height='150' 
                        className='md:size-[150px] size-[100px] rounded-[50%] z-10 object-cover shadow-modern' 
                        src={imageUrl || transparent} 
                        alt="pfp"
                     />
                     </Box>
                     
                     <Box component='label' htmlFor='uploadPfp' className='md:right-2 absolute bottom-0 right-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[50%] p-[4px] z-20 cursor-pointer hover-scale-105 transition-all duration-200 shadow-lg'>
                        <EditIcon sx={{ color: 'white', fontSize: {xs: 20, md: 24} }}/>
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
                        <h2 className='md:text-3xl text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>{oldUsername}</h2>
                        <button 
                           onClick={() => setMoreDetail(!moreDetail)} 
                           className='group flex items-center gap-2 px-3 py-2 w-[130px] rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 backdrop-blur-sm'
                        >
                           <span className='text-sm font-medium text-white/80 group-hover:text-white transition-colors'>
                              {moreDetail ? 'Hide details' : 'View profile'}
                           </span>
                           <motion.div
                              className='flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/20 group-hover:bg-blue-500/30 transition-colors'
                              animate={{ rotate: moreDetail ? 180 : 0 }}
                              transition={{ duration: 0.2, ease: "easeInOut" }}
                           >
                              <KeyboardArrowDownIcon sx={{ fontSize: 16, color: 'white' }} />
                           </motion.div>
                        </button>
                     </Box>
                  </Box>
               
               <AnimatePresence>
               {moreDetail && (
                  <motion.div
                     className='w-full'
                     key='detailDropDown'
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: 'auto', opacity: 1 }}
                     exit={{ height: 0, opacity: 0 }}
                     transition={{ duration: 0.15, ease: "easeInOut" }}
                  >
                     <Box className='glass w-full rounded-b-xl px-4 py-4 flex flex-col gap-4 border-t border-white/10'>
                        <Box className='flex items-center gap-2 mb-2'>
                           <Box className='w-1 h-6 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full'></Box>
                           <h3 className='text-lg font-semibold text-white'>Profile Information</h3>
                        </Box>
                        
                        <ProfileDetail 
                           editUsername={editUsername} 
                           oldUsername={oldUsername} 
                           userEmail={userData?.currentUserEmail} 
                           joinDate={format(createdAt, 'd MMMM yyyy')}
                           setNewUsername={setNewUsername} 
                           handleEditUser={handleEditUser} 
                           setEditUsername={setEditUsername}
                        />
                     </Box>
                  </motion.div>
               )}
               </AnimatePresence>
               
               {/* Setting Menu */}
               <Box className='flex flex-col w-full gap-4 mt-4'>
                  
                  {/* Account Settings */}
                  <Box className='glass w-full rounded-xl px-4 py-4 flex flex-col gap-4 border border-white/10'>
                     <Box className='flex items-center gap-2 mb-2'>
                        <Box className='w-1 h-6 bg-gradient-to-b from-red-400 to-red-500 rounded-full'></Box>
                        <h3 className='text-lg font-semibold text-white'>Account Management</h3>
                     </Box>
                     <Box className='grid grid-cols-1 md:grid-cols-3 gap-3'>
                        <button onClick={() => handleRemoveAllRoutine()} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-br from-red-500/10 to-red-600/10 hover:from-red-500/20 hover:to-red-600/20 border border-red-500/20 hover:border-red-500/40 transition-all duration-200 backdrop-blur-sm'>
                           <FormatListNumberedIcon sx={{ fontSize: 20, color: '#ef4444' }} />
                           <span className='text-sm font-medium text-white/90 group-hover:text-white transition-colors'>
                              Remove All Routine
                           </span>
                        </button>
                        <button onClick={() => handleResetStreak()} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 hover:from-yellow-500/20 hover:to-yellow-600/20 border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-200 backdrop-blur-sm'>
                           <RestartAltIcon sx={{ fontSize: 20, color: '#f59e0b' }} />
                           <span className='text-sm font-medium text-white/90 group-hover:text-white transition-colors'>
                              Reset Streak
                           </span>
                        </button>
                        <button onClick={() => handleLogout()} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-br from-green-500/10 to-green-600/10 hover:from-green-500/20 hover:to-green-600/20 border border-green-500/20 hover:border-green-500/40 transition-all duration-200 backdrop-blur-sm'>
                           <LogoutIcon sx={{ fontSize: 20, color: '#10b981' }} />
                           <span className='text-sm font-medium text-white/90 group-hover:text-white transition-colors'>
                              Sign Out
                           </span>
                        </button>
                     </Box>
                  </Box>

                  {/* Preferences */}
                  <Box className='glass w-full rounded-xl px-4 py-4 flex flex-col gap-4 border border-white/10'>
                     <Box className='flex items-center gap-2 mb-2'>
                        <Box className='w-1 h-6 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full'></Box>
                        <h3 className='text-lg font-semibold text-white'>Preferences</h3>
                     </Box>
                     <Box className='flex flex-col md:flex-row md:items-center gap-4'>
                        <h5 className='text-white text-base font-medium'>Unit Measurement</h5>
                        <Select
                           onChange={(e) => {
                              handleUpdateUnitMeasurement(e)
                           }}
                           sx={{
                              backgroundColor: 'rgba(255, 255, 255, 0.05)',
                              borderRadius: '12px',
                              border: '1px solid rgba(255, 255, 255, 0.1)',
                              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                              minWidth: 150,
                              '& .MuiOutlinedInput-notchedOutline': {
                                 borderColor: 'rgba(255, 255, 255, 0.2)',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                 borderColor: 'rgba(255, 255, 255, 0.3)',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                 borderColor: '#42a5f5',
                              },
                              '& .MuiSvgIcon-root': {
                                 color: 'white',
                              },
                              '& .MuiSelect-select': {
                                 padding: '12px 14px',
                                 color: 'white',
                                 fontSize: '14px',
                                 fontWeight: '500'
                              }
                           }}
                           defaultValue='kg'
                           MenuProps={{
                              PaperProps: {
                                 sx: {
                                    backgroundColor: 'rgba(30, 30, 30, 0.95)',
                                    backdropFilter: 'blur(20px)',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                                    '& .MuiMenuItem-root': {
                                       color: 'white',
                                       fontSize: '14px',
                                       fontWeight: '500',
                                       padding: '12px 16px',
                                       borderRadius: '8px',
                                       margin: '4px 8px',
                                       transition: 'all 0.3s ease',
                                       '&:hover': {
                                          backgroundColor: 'rgba(66, 165, 245, 0.15)',
                                          transform: 'translateY(-1px)',
                                       },
                                       '&.Mui-selected': {
                                          backgroundColor: 'rgba(66, 165, 245, 0.25)',
                                          color: '#42a5f5',
                                          fontWeight: '600',
                                       }
                                    }
                                 }
                              }
                           }}
                        >
                           <MenuItem value='kg'>Kilograms (kg)</MenuItem>
                           <MenuItem value='lbs'>Pounds (lbs)</MenuItem>
                        </Select>
                     </Box>
                  </Box>

                  {/* Support */}
                  <Box className='glass w-full rounded-xl px-4 py-4 flex flex-col gap-4 border border-white/10'>
                     <Box className='flex items-center gap-2 mb-2'>
                        <Box className='w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full'></Box>
                        <h3 className='text-lg font-semibold text-white'>Support & Help</h3>
                     </Box>
                     <Box className='flex flex-col md:flex-row gap-3'>
                        <button onClick={() => setVisibleUpdateLog(true)} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-200 backdrop-blur-sm'>
                           <TipsAndUpdatesIcon sx={{ fontSize: 20, color: '#06b6d4' }} />
                           <span className='text-sm font-medium text-white/90 group-hover:text-white transition-colors'>
                              What&apos;s New
                           </span>
                        </button>
                        <button id='feedback' onClick={(e) => handleSendEmail(e)} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10 hover:from-purple-500/20 hover:to-purple-600/20 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-200 backdrop-blur-sm'>
                           <SettingsSuggestIcon sx={{ fontSize: 20, color: '#8b5cf6' }} />
                           <span className='text-sm font-medium text-white/90 group-hover:text-white transition-colors'>
                              Feedback
                           </span>
                        </button>
                        <button id='request' onClick={(e) => handleSendEmail(e)} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-br from-orange-500/10 to-orange-600/10 hover:from-orange-500/20 hover:to-orange-600/20 border border-orange-500/20 hover:border-orange-500/40 transition-all duration-200 backdrop-blur-sm'>
                           <SettingsSuggestIcon sx={{ fontSize: 20, color: '#f97316' }} />
                           <span className='text-sm font-medium text-white/90 group-hover:text-white transition-colors'>
                              Request Feature
                           </span>
                        </button>
                     </Box>
                  </Box>

               </Box>
            </Box>
         </motion.div>
         </AnimatePresence>

         {visibleConfirm &&
            <ConfirmPopup title={confirmTitle} message={confirmMessage} onConfirm={() => handleRemoveAllRoutine()} onClose={() => setVisibleConfirm(false)} buttonTitle={confirmButtonTitle}
            setAlertTable={setAlertTable} setStartInterval={setStartInterval} />
         }
         {visibleUpdateLog &&
            <UpdateLog onClose={() => setVisibleUpdateLog(false)} />
         }
         {visibleSendEmail &&
            <SendEmail onClose={() => setVisibleSendEmail(false)} subject={emailSubject} email={userData?.currentUserEmail || ''} 
            setAlertTable={setAlertTable} setStartInterval={setStartInterval} />
         }
      </>
      )
   }
}

export default Page