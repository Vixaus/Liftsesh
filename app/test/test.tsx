'use client'
// React
import { useState } from 'react';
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

  return (
    <>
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
         <h1>sup</h1>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default Page