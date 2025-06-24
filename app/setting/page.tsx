'use client'
// React
import { useEffect, useState } from 'react';
// Supabase
import { supabase } from '@/supabase/client';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';
import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Select } from '@mui/material';
import { MenuItem } from '@mui/material';
// Lib
import { useUserData }  from '../lib/useUserData'
// Component
import Setting from '../components/Setting'
import CheckSession from '../components/CheckSession'
import NavBar from '../components/NavBar';
import ProfileDetail from '../components/ProfileDetail';

const muiSelectSetting = {
  color: 'white',
  width: 150,
  '& .MuiSelect-select': {
    padding: {
        xs: "8px",
        md: "10px"
    }
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'white',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'white', 
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: 'white', 
  },
  '& .MuiSvgIcon-root': {
    color: 'white',
  },
}

const Page = () => {

  const [MeasureDD, setMeasureDD] = useState<boolean>(false)
  const [unitWeight, setUnitWeight] = useState<string>("Kilograms")
  const [unitDistance, setUnitDistance] = useState<string>("Kilograms")
  const [editUsername, setEditUsername] = useState<boolean>(false)
  const [oldUsername, setOldUsername] = useState<string>("")
  const [newUsername, setNewUsername] = useState<string>("")
  const [userEmail, setUserEmail] = useState<string>("")
  const [joinDate, setJoinDate] = useState<string>("")
  const [userId, setUserId] = useState<any>()
  const [imageUrl, setImageUrl] = useState<string>("https://cdn.pixabay.com/animation/2022/07/29/03/42/03-42-11-849_512.gif")
  const [moreDetail, setMoreDetail] = useState<boolean>(false)

  const handleUploadPfp = async(file: File) => {
   
    if (!userId) {
      console.error("user_id is undefined")
      return
    }

    const { error: errorStorage } = await supabase.storage
      .from('the-system-storage')
      .upload(`profile/${userId}`, file, {
        cacheControl: '3600',
        upsert: true
      })

    if(errorStorage){
      console.log(errorStorage, 'Failed to upload file')
      return
    }

    const { data } = await supabase.storage
      .from('the-system-storage')
      .getPublicUrl(`profile/${userId}`)

     const { error: errorTable } = await supabase
      .from('user_profile')
      .upsert(
        [{email: userEmail, user_id: userId, image_url: data.publicUrl}],
        { onConflict: 'email' }
      )
    
    if(errorTable){
      console.log(errorTable, 'failed to update table')
      return
    }

  }

  const handleEditUser = async () => {

    if (oldUsername == newUsername) {setEditUsername(false); return}
    console.log("running")

    const { error } = await supabase
      .from('user_profile')
      .update({username: newUsername})
      .eq('user_id', userId)
    
    if(error){
      console.log(error)
      return
    }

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

  useUserData({userId, setUsername: setOldUsername, setUsername2: setNewUsername, setImageUrl, setJoinDate})

  return (
    <>
    <CheckSession setIdState={setUserId} setEmailState={setUserEmail}>
      <NavBar/>
      <AnimatePresence>
        <motion.div
          className='md:ml-[75px] h-[calc(100vh-130px)] px-7 py-2 text-white
                      md:h-[calc(100vh-100px)]'
          key='page'
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 0, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className='md:text-[2rem] text-[1.6rem] font-bold mb-2'>Setting</h1>
          <Box className='h-full w-full bg-gray-800 rounded-xl p-3 overflow-auto scrollbar-hide'>
            <Box className={`md:h-[200px] md:justify-start flex place-items-center justify-center bg-gray-900 h-[150px] w-full ${moreDetail? "rounded-t-xl" : "rounded-xl"}`}>
                <Box className='md:size-[140px] md:ml-[50px] relative size-[90px] rounded-[50%] bg-transparent border-2'>
                  <img className='z-10 size-full object-cover rounded-full' src={`${imageUrl}`} alt="pfp" />
                  <Box component='label' htmlFor='uploadPfp' className='md:right-2 absolute bottom-0 right-0 bg-yellow-500 rounded-[50%] p-[2px] z-20 cursor-pointer'>
                    <EditIcon/>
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
                  <h1 className='md:text-3xl text-2xl font-bold'>{oldUsername}</h1>
                    <button onClick={() => setMoreDetail(!moreDetail)} className='flex gap-1'>
                      <h1 className='md:text-lg text-md text-white/50'>See more detail</h1>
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
                    className={`bg-gray-900 w-full rounded-b-xl px-3 flex flex-col gap-3`}
                    key='detailDropDown'
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                >

                <ProfileDetail editUsername={editUsername} oldUsername={oldUsername} userEmail={userEmail} joinDate={joinDate}
                setNewUsername={setNewUsername} handleEditUser={handleEditUser} setEditUsername={setEditUsername}
                />
                  
                </motion.div>
              )}
            </AnimatePresence>
           
            <Setting toggle={setMeasureDD} toggleVar={MeasureDD} icon={MonitorWeightIcon} title='Units'>
              <Box className='flex flex-col gap-5 ml-8'>
                  <Box className='md:text-lg flex gap-10 place-items-center'>
                    <h1>Weight Units</h1>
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
                    <h1>Distance Units</h1>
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
            </Setting>
            
          </Box>
        </motion.div>
      </AnimatePresence>
    </CheckSession>
    </>
  )
}

export default Page