'use client'
// Framer Motion
import { AnimatePresence, motion } from 'framer-motion'
// Mui
import { Box } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';


interface check {
    toggle: (state: boolean) => void
    toggleVar: boolean
    icon: React.ElementType
    title: string
    children? :React.ReactNode
}

const Setting = ({toggle, toggleVar, icon, title, children} : check) => {

  const Component = icon

  return (
    <Box className='md:h-[70px] relative bg-gray-900 w-full h-[60px] mt-5 rounded-xl flex place-items-center px-3'>
        <Box className='md:text-lg flex place-items-center z-10 ml-3'>
            <Component/>
            <h1 className='ml-2 font-semibold'>{title}</h1>
        </Box>
        <button onClick={() => {toggle(!toggleVar)}} className='flex flex-1 flex-row-reverse'>
        <AnimatePresence>
            <motion.div
            className='mr-5 z-20'
            animate={{ rotate: toggleVar ? -180 : 0 }}
            transition={{ duration: 0.15 }}
            >
            <KeyboardArrowDownIcon />
            </motion.div>
        </AnimatePresence>
        
        </button>
        <AnimatePresence>
            {toggleVar && (
                <motion.div
                    className='md:top-[3.4rem] absolute bg-gray-900 left-0 right-0 top-[2.7rem] w-full rounded-xl p-3'
                    key='settingDropDown'
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    </Box>
  )
}

export default Setting