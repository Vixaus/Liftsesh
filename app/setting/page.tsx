'use client'
// React
import { useEffect, useState } from 'react';
// Supabase
import { supabase } from '@/supabase-client';
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
import EditDocumentIcon from '@mui/icons-material/EditDocument'
import EditIcon from '@mui/icons-material/Edit';
import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import { Select } from '@mui/material';
import { MenuItem } from '@mui/material';
// Lib
import NavBar from '../components/NavBar';
// Component
import Setting from '../components/Setting'
import CheckSession from '../components/CheckSession'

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
  const [userId, setUserId] = useState<any>()
  const [imageUrl, setImageUrl] = useState<string>("https://cdn.pixabay.com/animation/2022/07/29/03/42/03-42-11-849_512.gif")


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
      .upsert([{user_id: userId, image_url: data.publicUrl}])
    
    if(errorTable){
      console.log(errorTable, 'failed to update table')
      return
    }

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


  const FetchPublicUrl = async () => {
    if (userId) {
      const { data } = await supabase.storage
        .from('the-system-storage')
        .getPublicUrl(`profile/${userId}`)

      const { data: listData } = await supabase.storage
          .from('the-system-storage')
          .list('profile')

      const fileExists = listData?.some(file => file.name === `${userId}`)

      console.log(fileExists)

      if(fileExists){
        setTimeout(() => {
          setImageUrl(`${data.publicUrl}?t=${Date.now()}`)
        }, 1000)
      }
      else{
        setTimeout(() => {
          setImageUrl('https://static.vecteezy.com/system/resources/thumbnails/035/857/753/small_2x/people-face-avatar-icon-cartoon-character-png.png')
        }, 1000)
      }
    }
  }
 
  useEffect(() => {
    FetchPublicUrl()
  },[userId])

  return (
    <>
    <CheckSession setId={true} setIdState={setUserId}>
      <NavBar/>
      <AnimatePresence>
        <motion.div
          className='md:ml-[75px] h-[calc(100vh-150px)] px-8 py-2 text-white
                      md:h-[calc(100vh-100px)]'
          key='page'
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 0, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className='text-[2rem] font-bold mb-2'>Setting</h1>
          <Box className='h-full bg-gray-800 rounded-xl p-3'>
            <Box className='md:h-[200px] flex place-items-center justify-center size-full bg-gray-900 h-[150px] w-full rounded-xl'>
                <Box className='md:size-[140px] relative size-[90px] rounded-[50%] bg-transparent border-2'>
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
                <Box className='md:mx-10 md:text-2xl flex flex-col ml-7'>
                  <Box className='md:flex-row flex flex-col font-semibold mb-3'>
                    <h1 className='md:mr-2'>Username:</h1>
                    <Box className='flex gap-1'>
                      <h1>tuff_guy</h1>
                      <button>
                      <EditDocumentIcon sx={{
                        fontSize:{
                          xs: 22,
                          md: 32
                        }
                      }}/>
                    </button>
                    </Box>
                  </Box>
                  <Box className='md:flex-row flex flex-col font-semibold'>
                    <h1 className='md:mr-2'>Password:</h1>
                     <Box className='flex gap-1'>
                      <h1>********</h1>
                      <button>
                      <EditDocumentIcon sx={{
                        fontSize:{
                          xs: 22,
                          md: 32
                        }
                      }}/>
                    </button>
                    </Box>
                  </Box>
                </Box>
            </Box>
            <Setting toggle={setMeasureDD} toggleVar={MeasureDD} icon={MonitorWeightIcon} title='Units'>
              <Box className='flex flex-col gap-5 ml-3'>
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