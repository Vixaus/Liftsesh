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
  const [imageUrl, setImageUrl] = useState<string>()


  const handleUploadPfp = async(file: File) => {
    const { error } = await supabase.storage
      .from('the-system-storage')
      .upload(`profile/${userId}`, file, {
        cacheControl: '3600',
        upsert: true
      })

    if(error){
      console.log(error)
    }
  }

  useEffect(() => {
   if (userId) {
    const FetchImage = () => {
      const { data } = supabase.storage
        .from('the-system-storage')
        .getPublicUrl(`profile/${userId}`)
      setImageUrl(`${data.publicUrl}?v=${Date.now()}`)
    }

    FetchImage()
  }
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
          <Box className='h-full min-h-0 bg-gray-800 rounded-xl p-3'>
            <Box className='md:h-[200px] bg-gray-900 w-full h-[150px] rounded-xl'>
              <Box className='md:px-10 flex place-items-center size-full px-5'>
                  <Box className='md:size-[140px] relative size-[90px] rounded-[50%] bg-green-300 border-2'>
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
                  <Box className='md:mx-10 md:text-2xl flex flex-col mx-4 gap-3'>
                    <Box className='flex font-semibold gap-3'>
                      <h1 className='md:mr-2'>Username:</h1>
                      <h1>Idk too</h1>
                      <button>
                        <EditDocumentIcon sx={{
                          fontSize:{
                            xs: 22,
                            md: 32
                          }
                        }}/>
                      </button>
                    </Box>
                    <Box className='flex font-semibold gap-2'>
                      <h1 className='md:mr-2'>Password:</h1>
                      <h1>********</h1>
                      <button>
                        <EditDocumentIcon  sx={{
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