'use client'
// React
import { useEffect, useState } from 'react';
// Next
import Image from 'next/image';
// Supabase
import { supabase } from '@/src/supabase/client';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box, Skeleton, TextField, IconButton, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import LogoutIcon from '@mui/icons-material/Logout';
// import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
// // Component
import ConfirmPopup from '../../components/Popup/ConfirmPopup'
import NavBar from '../../components/Navbar/NavBar';
import ProfileDetail from '../../components/Setting/ProfileDetail';
import AlertPopup from '@/src/components/Popup/AlertPopup';
import UpdateLog from '@/src/components/Popup/UpdateLog';
import SendEmail from '@/src/components/Popup/SendEmail';
import MuiSelect from '@/src/components/MuiSelect';
import SettingCard from '@/src/components/Setting/SettingCard';
// Hooks
import { useAuthListener } from '../hooks/useAuthListener';
import { useFetchUserProfile, useFetchUserSetting } from '../hooks/useFetchData';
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
   username: string
   oldUsername: string
   goal_weight: number
   unit_measure: string
}

interface userSetting {
   unit_measure: string
}

const Page = ({currentUserId, currentUserEmail, createdAt, imgUrl}: any) => {

   const [editUsername, setEditUsername] = useState<boolean>(false)
   const [oldUsername, setOldUsername] = useState<string>('')
   const [newUsername, setNewUsername] = useState<string>('')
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
   const [imageUrl, setImageUrl] = useState<string>(imgUrl)
   const [goalWeight, setGoalWeight] = useState<number>(0)
   const [editGoalWeight, setEditGoalWeight] = useState<boolean>(false)
   const [tempGoalWeight, setTempGoalWeight] = useState<number>(0)
   
   const queryClient = useQueryClient()

   const { data: userData, isLoading } = useFetchUserProfile<userData>({currentUserId, createdAt})
   const { data: userSetting, isLoading: isLoadingUserSetting } = useFetchUserSetting<userSetting>()

   useEffect(()=>{
      if(userData){
         setOldUsername(userData?.oldUsername || currentUserEmail.split("@")[0])
         setNewUsername(userData?.oldUsername || currentUserEmail.split("@")[0])
         setGoalWeight(userData?.goal_weight || 0)
         setTempGoalWeight(userData?.goal_weight || 0)
      }
   },[userData, currentUserEmail])

  const handleUploadPfp = async (file: File) => {

   const { error, data } = await upload('the-system-storage', `profile/${currentUserId}`, file)

   if(data && !error){
      const errorUpsert = await upsert('user_profile', {email: currentUserEmail, user_id: currentUserId, image_url: data, image_version: Date.now()}, 'email')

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

    const error = await upsert('user_profile', {username: newUsername, email: currentUserEmail, user_id: currentUserId}, 'email')

   if(error){
      setAlertTable((e) => [...e, {id: Date.now(), message: error.code === '23505' ? 'Username already exists' : 'Failed to update a new username', alertType: 'error'}])
      setEditUsername(false)
      setStartInterval(true)
      return
   }
   else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully updated a new username', alertType: 'success'}])
      setEditUsername(false)
      setStartInterval(true)
      queryClient.invalidateQueries({ queryKey: ['user_profile'] })
      setOldUsername(newUsername)
      return
   }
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
   queryClient.invalidateQueries({ queryKey: ['routine', currentUserId] })
}

const handleResetStreak = async () => {
   setConfirmTitle('Reset Streak')
   setConfirmMessage('Are you sure you want to reset your streak? This action cannot be undone and will permanently reset your streak.')
   setConfirmButtonTitle('Reset Streak')
   setVisibleConfirm(true) 
   queryClient.invalidateQueries({ queryKey: ['streak'] })
}

const handleUpdateUnitMeasurement = async (e: any) => {
   const error = await upsert('user_setting', {unit_measure: e.target.value, user_id: currentUserId}, 'user_id')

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

const handleSaveGoalWeight = async () => {
   if(tempGoalWeight === goalWeight){
      setEditGoalWeight(false)
      return
   }
   
   if(tempGoalWeight <= 0) {
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Goal weight must be greater than 0', alertType: 'error'}])
      setStartInterval(true)
      return
   }

   const error = await upsert('user_profile', {goal_weight: tempGoalWeight, user_id: currentUserId}, 'user_id')
   
   if(error){
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Failed to update goal weight', alertType: 'error'}])
   }
   else{
      setAlertTable((e) => [...e, {id: Date.now(), message: 'Successfully updated goal weight', alertType: 'success'}])
      setGoalWeight(tempGoalWeight)
      setEditGoalWeight(false)
   }
   queryClient.invalidateQueries({ queryKey: ['user_profile'] })
   setStartInterval(true)
}

const handleCancelGoalWeight = () => {
   setTempGoalWeight(goalWeight)
   setEditGoalWeight(false)
}

useEffect(()=>{
   const channel = supabase.channel(`user-profile-channel`)
   channel
   .on(
      "postgres_changes", 
      {event: "*", schema: "public", table: "user_profile"}, 
      (payload) => {
         if(payload.eventType !== 'DELETE' && payload.new?.image_url) {
            setImageUrl(`${payload.new.image_url}?v=${payload.new.image_version}`)
         }
      }
   )
   .subscribe()

   return () => {
      channel.unsubscribe();
   };

   },[])

   useAuthListener()

  if (isLoading || isLoadingUserSetting) {
    return (
      <>
        <NavBar/>
        <AnimatePresence>
          <motion.div
            className='md:ml-[75px] h-[calc(100vh-110px)] px-3 py-2 text-white
                        md:px-5 md:h-[calc(100vh-70px)] select-none'
            key='loading'
            initial={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0 } }}
          >
            <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Setting</h1>
            <Box className='flex flex-col h-full w-full glass-blue rounded-2xl p-3 overflow-auto custom-scrollbar shadow-modern gap-4'>
              {/* Profile Section */}
              <Box className='md:h-[200px] md:justify-start flex place-items-center justify-center glass h-[150px] w-full rounded-xl p-4'>
                <Box className='md:ml-[50px] relative'>
                  <Skeleton variant='circular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', width: {xs: 110, md: 150}, height: {xs: 110, md: 150} }} />
                </Box>
                <Box className='md:ml-10 md:gap-3 flex flex-col ml-7 gap-2'>
                  <Skeleton variant='text' width={130} height={50} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Skeleton variant='text' width={100} height={30} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                </Box>
              </Box>

              {/* Account Management Section */}
              <Box className='w-full flex flex-col glass p-4 rounded-xl'>
                <Skeleton variant='text' width={180} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', marginBottom: '16px' }} />
                <Box className='grid grid-cols-1 md:grid-cols-3 gap-3'>
                  <Skeleton variant='rectangular' height={50} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }} />
                  <Skeleton variant='rectangular' height={50} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }} />
                  <Skeleton variant='rectangular' height={50} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }} />
                </Box>
              </Box>

              {/* Preferences Section */}
              <Box className='w-full flex flex-col glass p-4 rounded-xl'>
                <Skeleton variant='text' width={120} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', marginBottom: '16px' }} />
                <Box className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10'>
                  <Skeleton variant='circular' width={32} height={32} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Box className='flex-1'>
                    <Skeleton variant='text' width={150} height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', marginBottom: '8px' }} />
                    <Skeleton variant='rectangular' width={200} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }} />
                  </Box>
                </Box>
              </Box>

              {/* Goal Section */}
              <Box className='w-full flex flex-col glass p-4 rounded-xl'>
                <Skeleton variant='text' width={80} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', marginBottom: '16px' }} />
                <Box className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10'>
                  <Skeleton variant='circular' width={32} height={32} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  <Box className='flex-1'>
                    <Skeleton variant='text' width={100} height={20} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', marginBottom: '8px' }} />
                    <Skeleton variant='text' width={120} height={28} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                  </Box>
                  <Skeleton variant='circular' width={32} height={32} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                </Box>
              </Box>

              {/* Support Section */}
              <Box className='w-full flex flex-col glass p-4 rounded-xl'>
                <Skeleton variant='text' width={160} height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', marginBottom: '16px' }} />
                <Box className='flex flex-col md:flex-row gap-3'>
                  <Skeleton variant='rectangular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px', width: { md: 200, xs: 150 }, height: { md: 40, xs: 30 } }} />
                  <Skeleton variant='rectangular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px', width: { md: 200, xs: 150 }, height: { md: 40, xs: 30 } }} />
                  <Skeleton variant='rectangular' sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px', width: { md: 200, xs: 150 }, height: { md: 40, xs: 30 } }} />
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
            className='md:ml-[75px] h-[calc(100vh-110px)] px-3 py-2 text-white
                        md:px-5 md:h-[calc(100vh-70px)] select-none'
            key='page'
            initial={{ x: 0, opacity: 0 , transition: { duration: 0 }}}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 0, opacity: 0, transition: { duration: 0.5 } }}
         > 
            <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2 text-white'>Setting</h1>
            <Box className='flex flex-col h-full w-full glass-blue rounded-2xl p-3 overflow-auto custom-scrollbar shadow-modern '>
               <Box className={`md:h-[200px] md:justify-start flex place-items-center justify-center glass h-[150px] w-full ${moreDetail? "rounded-t-xl" : "rounded-xl"} py-4`}>

                  <Box className='md:ml-[50px] relative'>
                     <Box className='rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 p-1 shadow-lg'>
                     <Image
                        width='150' 
                        height='150' 
                        className='md:size-[150px] size-[100px] rounded-full z-10 object-cover shadow-modern' 
                        src={imageUrl} 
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
                        <h2 className={`md:text-3xl ${oldUsername.length >= 12 ? 'text-lg' : 'text-xl'} font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent`}>{oldUsername}</h2>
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
                           userEmail={currentUserEmail} 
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
                  <SettingCard title='Account Management' color='from-red-400 to-red-500'>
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
                  </SettingCard>

                  {/* Preferences */}
                  <SettingCard title='Preferences' color='from-blue-400 to-cyan-400'>
                     <motion.div 
                        className='group relative'
                     >
                        <Box className='flex flex-col gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200'>
                           <Box className='flex gap-3 flex-1'>
                              <Box className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center'>
                                 <span className='text-white font-bold text-sm'>U</span>
                              </Box>
                              <Box className='flex-1'>
                                 <h3 className='text-base font-bold text-white mb-1'>Unit Measurement</h3>
                              </Box>
                           </Box>
                           
                           <Box className='flex items-center gap-2'>
                              <MuiSelect 
                                 onChange={handleUpdateUnitMeasurement} 
                                 value={userSetting?.unit_measure || 'kg'}
                                 menuProps={[
                                    {value: 'kg', label: 'Kilograms (kg)'}, 
                                    {value: 'lbs', label: 'Pounds (lbs)'}
                                 ]} 
                              />
                           </Box>
                        </Box>
                     </motion.div>
                  </SettingCard>

                  {/* Goal */}
                  <SettingCard title='Goal' color='from-green-400 to-green-500'>
                     <motion.div 
                        className='group relative'
                     >
                        <Box className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200'>
                           <Box className='flex items-center gap-3 flex-1'>
                              <Box className='w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-green-500 flex items-center justify-center'>
                                 <span className='text-white font-bold text-sm'>G</span>
                              </Box>
                              <Box className='flex-1'>
                                 <h3 className='text-sm font-medium text-white/70 mb-1'>Goal Weight</h3>
                                 <AnimatePresence mode="wait">
                                    {editGoalWeight ? (
                                       <Box>
                                          <TextField
                                             type='number'
                                             value={tempGoalWeight === 0 ? '' : tempGoalWeight}
                                             onChange={(e) => setTempGoalWeight(e.target.value === '' ? 0 : Number(e.target.value))}
                                             placeholder="Enter goal weight"
                                             variant="outlined"
                                             size="small"
                                             autoFocus
                                             slotProps={{
                                                htmlInput: {
                                                   style: { 
                                                      color: 'white',
                                                      fontSize: '16px',
                                                      fontWeight: '500'
                                                   }
                                                }
                                             }}
                                             sx={{
                                                width: '100%',
                                                '& .MuiOutlinedInput-root': {
                                                   backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                                   borderColor: 'rgba(34, 197, 94, 0.3)',
                                                   '&:hover': {
                                                      borderColor: 'rgba(34, 197, 94, 0.5)',
                                                   },
                                                   '&.Mui-focused': {
                                                      borderColor: '#22c55e',
                                                      backgroundColor: 'rgba(34, 197, 94, 0.1)',
                                                   },
                                                   '& fieldset': {
                                                      borderColor: 'rgba(34, 197, 94, 0.3)',
                                                   },
                                                   '&:hover fieldset': {
                                                      borderColor: 'rgba(34, 197, 94, 0.5)',
                                                   },
                                                   '&.Mui-focused fieldset': {
                                                      borderColor: '#22c55e',
                                                   },
                                                },
                                                '& .MuiInputLabel-root': {
                                                   color: 'rgba(255, 255, 255, 0.7)',
                                                   '&.Mui-focused': {
                                                      color: '#22c55e',
                                                   },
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
                                             }}
                                          />
                                       </Box>
                                    ) : (
                                       <Box>
                                          <span className='text-lg font-semibold text-white'>
                                             {goalWeight > 0 ? `${goalWeight} ${userSetting?.unit_measure}` : 'Not set'}
                                          </span>
                                       </Box>
                                    )}
                                 </AnimatePresence>
                              </Box>
                           </Box>
                           
                           <Box className='flex items-center gap-2'>
                                 {editGoalWeight ? (
                                    <Box>
                                       <Tooltip title="Save goal weight">
                                          <IconButton
                                             onClick={handleSaveGoalWeight}
                                             size="small"
                                             className='bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 hover:border-green-500/50'
                                             sx={{ 
                                                color: '#10b981',
                                                '&:hover': { 
                                                   backgroundColor: 'rgba(16, 185, 129, 0.2)',
                                                   transform: 'scale(1.05)'
                                                }
                                             }}
                                          >
                                             <CheckIcon sx={{ fontSize: 18 }} />
                                          </IconButton>
                                       </Tooltip>
                                       <Tooltip title="Cancel">
                                          <IconButton
                                             onClick={handleCancelGoalWeight}
                                             size="small"
                                             className='bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 hover:border-red-500/50'
                                             sx={{ 
                                                color: '#ef4444',
                                                '&:hover': { 
                                                   backgroundColor: 'rgba(239, 68, 68, 0.2)',
                                                   transform: 'scale(1.05)'
                                                }
                                             }}
                                          >
                                             <CloseIcon sx={{ fontSize: 18 }} />
                                          </IconButton>
                                       </Tooltip>
                                    </Box>
                                 ) : (
                                    <motion.div
                                       key="edit-button"
                                       initial={{ opacity: 0, x: 10 }}
                                       animate={{ opacity: 1, x: 0 }}
                                       exit={{ opacity: 0, x: 10 }}
                                       transition={{ duration: 0.2 }}
                                    >
                                       <Tooltip title="Edit goal weight">
                                          <IconButton
                                             onClick={() => {
                                                setTempGoalWeight(goalWeight)
                                                setEditGoalWeight(true)
                                             }}
                                             size="small"
                                             className='bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 hover:border-green-500/50 transition-all duration-200'
                                             sx={{ 
                                                color: '#22c55e',
                                                '&:hover': { 
                                                   backgroundColor: 'rgba(34, 197, 94, 0.2)',
                                                   transform: 'scale(1.05)'
                                                }
                                             }}
                                          >
                                             <EditIcon sx={{ fontSize: 18 }} />
                                          </IconButton>
                                       </Tooltip>
                                    </motion.div>
                                 )}
                           </Box>
                        </Box>
                     </motion.div>
                  </SettingCard>

                  {/* Support */}
                  <SettingCard title='Support & Help' color='from-cyan-400 to-blue-400'>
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
                  </SettingCard>
               
               </Box>
            </Box>
         </motion.div>
         </AnimatePresence>

         {visibleConfirm &&
            <ConfirmPopup title={confirmTitle} message={confirmMessage} onConfirm={() => handleRemoveAllRoutine()} onClose={() => setVisibleConfirm(false)} buttonTitle={confirmButtonTitle}
            setAlertTable={setAlertTable} setStartInterval={setStartInterval} user_id={currentUserId}/>
         }
         {visibleUpdateLog &&
            <UpdateLog onClose={() => setVisibleUpdateLog(false)} />
         }
         {visibleSendEmail &&
            <SendEmail onClose={() => setVisibleSendEmail(false)} subject={emailSubject} email={currentUserEmail || ''} 
            setAlertTable={setAlertTable} setStartInterval={setStartInterval} />
         }
      </>
      )
   }
}

export default Page