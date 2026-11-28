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
import { Box, Skeleton, TextField, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import TipsAndUpdatesOutlinedIcon from '@mui/icons-material/TipsAndUpdatesOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import LogoutIcon from '@mui/icons-material/Logout';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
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

  const settingRow = 'flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6'

  if (isLoading || isLoadingUserSetting) {
    return (
      <>
        <NavBar/>
        <Box className='ls-page' aria-busy='true'>
          <Box className='w-full max-w-3xl mx-auto flex flex-col gap-4'>
            <h1 className='ls-page-title mb-2'>Setting</h1>
            <Box className='ls-card p-5 flex items-center gap-5'>
              <Skeleton variant='circular' sx={{ width: {xs: 72, md: 88}, height: {xs: 72, md: 88} }} />
              <Box className='flex flex-col gap-2'>
                <Skeleton variant='text' width={160} height={32} />
                <Skeleton variant='rounded' width={120} height={32} />
              </Box>
            </Box>
            {[0, 1, 2, 3].map((i) => (
              <Box key={i} className='ls-card p-5 flex flex-col gap-3'>
                <Skeleton variant='text' width={140} height={28} />
                <Skeleton variant='rounded' height={44} />
              </Box>
            ))}
          </Box>
        </Box>
      </>
    )
  }
   else {
      return (
      <>
         <NavBar/>
         <AlertPopup setAlertTable={setAlertTable} alertTable={alertTable} startInterval={startInterval} setStartInterval={setStartInterval}/>
         <motion.main
            className='ls-page'
            key='page'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
         >
            <Box className='w-full max-w-3xl mx-auto flex flex-col gap-4'>
               <h1 className='ls-page-title mb-2'>Setting</h1>

               {/* Profile */}
               <Box component='section' className='ls-card p-4 md:p-5'>
                  <Box className='flex items-center gap-4 md:gap-5'>
                     <Box className='relative shrink-0'>
                        <Image
                           width='88'
                           height='88'
                           className='size-[72px] md:size-[88px] rounded-full object-cover ring-1 ring-white/10'
                           src={imageUrl}
                           alt="Profile picture"
                        />
                        <Box component='label' htmlFor='uploadPfp' title='Change profile picture'
                           className='absolute -bottom-0.5 -right-0.5 grid place-items-center size-8 rounded-full bg-ls-raised border-2 border-ls-surface text-ls-ink cursor-pointer transition-colors hover:bg-ls-accent'>
                           <PhotoCameraOutlinedIcon sx={{ fontSize: 16 }}/>
                           <span className='sr-only'>Change profile picture</span>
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
                           className="sr-only"
                        />
                     </Box>
                     <Box className='flex-1 min-w-0'>
                        <h2 className='text-lg md:text-xl font-semibold tracking-tight text-ls-ink truncate'>{oldUsername}</h2>
                        <p className='text-sm text-ls-muted truncate'>{currentUserEmail}</p>
                     </Box>
                     <button
                        type='button'
                        onClick={() => setMoreDetail(!moreDetail)}
                        aria-expanded={moreDetail}
                        className='ls-btn-secondary h-9 px-3 text-sm'
                     >
                        <span className='max-sm:hidden'>{moreDetail ? 'Hide details' : 'View profile'}</span>
                        <KeyboardArrowDownIcon sx={{ fontSize: 18 }} className='transition-transform duration-200' style={{ transform: moreDetail ? 'rotate(180deg)' : 'none' }} />
                     </button>
                  </Box>

                  <AnimatePresence initial={false}>
                  {moreDetail && (
                     <motion.div
                        key='detailDropDown'
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className='overflow-hidden'
                     >
                        <Box className='mt-4 border-t border-white/[0.06]'>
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
               </Box>

               {/* Preferences */}
               <SettingCard title='Preferences'>
                  <Box className={settingRow}>
                     <Box className='flex-1'>
                        <h3 className='text-[15px] font-medium text-ls-ink'>Unit Measurement</h3>
                        <p className='text-sm text-ls-muted'>Used for bodyweight and every lift you log.</p>
                     </Box>
                     <MuiSelect
                        onChange={handleUpdateUnitMeasurement}
                        value={userSetting?.unit_measure || 'kg'}
                        menuProps={[
                           {value: 'kg', label: 'Kilograms (kg)'},
                           {value: 'lbs', label: 'Pounds (lbs)'}
                        ]}
                     />
                  </Box>
               </SettingCard>

               {/* Goal */}
               <SettingCard title='Goal'>
                  <Box className='flex items-center gap-4'>
                     <Box className='flex-1 min-w-0'>
                        <h3 className='text-[15px] font-medium text-ls-ink'>Goal Weight</h3>
                        {editGoalWeight ? (
                           <TextField
                              type='number'
                              value={tempGoalWeight === 0 ? '' : tempGoalWeight}
                              onChange={(e) => setTempGoalWeight(e.target.value === '' ? 0 : Number(e.target.value))}
                              onKeyDown={(e) => { if (e.key === 'Enter') handleSaveGoalWeight(); if (e.key === 'Escape') handleCancelGoalWeight() }}
                              placeholder="Enter goal weight"
                              variant="outlined"
                              size="small"
                              autoFocus
                              slotProps={{
                                 htmlInput: { 'aria-label': 'Goal weight', inputMode: 'decimal' },
                                 input: { endAdornment: <span className='text-sm text-ls-subtle'>{userSetting?.unit_measure}</span> },
                              }}
                              sx={{
                                 mt: 0.75,
                                 width: '100%',
                                 maxWidth: 220,
                                 '& input': { fontSize: 15, py: '7px' },
                                 '& input[type=number]': { MozAppearance: 'textfield' },
                                 '& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button': { WebkitAppearance: 'none', margin: 0 },
                              }}
                           />
                        ) : (
                           <p className='text-sm text-ls-muted tabular-nums'>
                              {goalWeight > 0 ? `${goalWeight} ${userSetting?.unit_measure}` : 'Not set'}
                           </p>
                        )}
                     </Box>

                     {editGoalWeight ? (
                        <Box className='flex items-center gap-1'>
                           <Tooltip title="Save goal weight">
                              <button type='button' aria-label='Save goal weight' onClick={handleSaveGoalWeight} className='ls-icon-btn text-ls-success hover:text-ls-success hover:bg-ls-success/10'>
                                 <CheckIcon sx={{ fontSize: 20 }} />
                              </button>
                           </Tooltip>
                           <Tooltip title="Cancel">
                              <button type='button' aria-label='Cancel' onClick={handleCancelGoalWeight} className='ls-icon-btn'>
                                 <CloseIcon sx={{ fontSize: 20 }} />
                              </button>
                           </Tooltip>
                        </Box>
                     ) : (
                        <button type='button'
                           onClick={() => {
                              setTempGoalWeight(goalWeight)
                              setEditGoalWeight(true)
                           }}
                           className='ls-btn-secondary h-9 px-3 text-sm'
                        >
                           <EditIcon sx={{ fontSize: 16 }} />
                           Edit
                        </button>
                     )}
                  </Box>
               </SettingCard>

               {/* Support */}
               <SettingCard title='Support & Help'>
                  <Box className='grid grid-cols-1 sm:grid-cols-3 gap-2'>
                     <button type='button' onClick={() => setVisibleUpdateLog(true)} className='ls-btn-secondary justify-start sm:justify-center'>
                        <TipsAndUpdatesOutlinedIcon sx={{ fontSize: 19 }} className='text-ls-muted' />
                        What&apos;s New
                     </button>
                     <button type='button' id='feedback' onClick={(e) => handleSendEmail(e)} className='ls-btn-secondary justify-start sm:justify-center'>
                        <ChatBubbleOutlineIcon sx={{ fontSize: 18 }} className='text-ls-muted' />
                        Feedback
                     </button>
                     <button type='button' id='request' onClick={(e) => handleSendEmail(e)} className='ls-btn-secondary justify-start sm:justify-center'>
                        <LightbulbOutlinedIcon sx={{ fontSize: 19 }} className='text-ls-muted' />
                        Request Feature
                     </button>
                  </Box>
               </SettingCard>

               {/* Account */}
               <SettingCard title='Account Management'>
                  <Box className='grid grid-cols-1 sm:grid-cols-3 gap-2'>
                     <button type='button' onClick={() => handleLogout()} className='ls-btn-secondary justify-start sm:justify-center'>
                        <LogoutIcon sx={{ fontSize: 19 }} className='text-ls-muted' />
                        Sign Out
                     </button>
                     <button type='button' onClick={() => handleResetStreak()} className='ls-btn-danger justify-start sm:justify-center'>
                        <RestartAltIcon sx={{ fontSize: 19 }} />
                        Reset Streak
                     </button>
                     <button type='button' onClick={() => handleRemoveAllRoutine()} className='ls-btn-danger justify-start sm:justify-center'>
                        <DeleteOutlineIcon sx={{ fontSize: 19 }} />
                        Remove All Routine
                     </button>
                  </Box>
               </SettingCard>
            </Box>
         </motion.main>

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
