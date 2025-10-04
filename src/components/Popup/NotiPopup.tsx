'use client'
// React
import { useState } from 'react'
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
// Mui
import { CircularProgress, Box, useMediaQuery, useTheme  } from '@mui/material'
import Check from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button'
import { grey } from '@mui/material/colors';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
  },
});

interface Popup {
  vis?: boolean
  message?: string
  type?: string
  onClose?: () => void
}

export default function NotiPopup({vis=false, message="progressing", type = "progress", onClose = () => {}}: Popup) {

   const [visible, setVisible] = useState<boolean>(vis)

   message = message?? "progressing"
   type = type?? "progress"

   const themes = useTheme();
   const isMd = useMediaQuery(themes.breakpoints.up('md'));

 const handleIcon = () => {
  switch (type) {
    case 'progress':
      return <CircularProgress size={isMd? 120 : 80}/>
    case 'check' :
      return <Check sx={{fontSize: {xs:80, md:120}, color:'green'}}/>
    case 'x' :
      return <CloseIcon sx={{fontSize: {xs:80, md:120}, color:'red'}}/>
    default: return
  }
 }

 const handleMessageType = () => {
  switch (type) {
    case 'progress':
      return <h3 className='md:text-2xl md:mb-0 font-bold text-xl mb-2'>Checking Please Wait</h3>
    case 'check' :
      return <h3 className='md:text-2xl md:mb-0 font-bold text-xl mb-2'>Successfully</h3>
    case 'x' :
      return <h3 className='md:text-2xl md:mb-0 font-bold text-xl mb-2'>Failed</h3>
    default: return
  }
 }

  return (
    <AnimatePresence onExitComplete={onClose}>
    {visible && (
      <ThemeProvider theme={theme}>
        <Box onClick={() => setVisible(false)} className='fixed inset-0 z-50 bg-black/30 backdrop-blur-sm min-h-screen grid place-items-center'>
            <motion.div 
                layout
                onClick={(e) => {e.stopPropagation()}}
                className='md:size-[500px] w-[325px] h-[375px] bg-white rounded-xl flex flex-col place-items-center justify-center shadow-modern'
                key='noti'
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.15 }}
            >
                
              <h1 className='md:mb-5 md:text-3xl text-xl font-bold mb-2'>Liftsesh - Progress</h1>

              <Box className='md:size-[120px] md:m-[50px] m-4 size-[80px]'>
                {handleIcon()}
              </Box>

              <Box className='md:mb-0 text-center mb-5'>
                  {handleMessageType()}
                  <p className='md:m-5 md:px-0 md:text-xl text-base px-2'>{message}</p>
              </Box>

              <Button 
                variant="contained"
                onClick={() => setVisible(false)}
                sx={{
                  backgroundColor: grey[900],
                  width:{
                    xs:'120px',
                    md:'150px'
                  },
                  fontSize:{
                    xs:'1.1rem',
                    md:'1.2rem',
                  },
                  borderRadius: '0.5rem',
                  mt: '1rem',
                  }}
                >
                  Okay !
              </Button>
            </motion.div>
        </Box>
      </ThemeProvider>
    )}
   </AnimatePresence>
  )
}
