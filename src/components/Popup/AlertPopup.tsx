// Mui
import { Alert, Box, Stack } from '@mui/material'
// Framer motion
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

type AlertType = 'success' | 'info' | 'warning' | 'error'

interface AlertItem{
   alertTable: {id: any, message: string, alertType: AlertType}[]
   setAlertTable: (arg: any) => void
   startInterval: boolean
   setStartInterval: (arg: boolean) => void
   intervalDelay?: number
}

export default function AlertPopup({ alertTable, setAlertTable, startInterval, setStartInterval, intervalDelay = 2000}: AlertItem) {

    const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

     useEffect(() => {
         return () => {
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
         };
      }, []);
   
      useEffect(() => {
         if(!startInterval || alertTable.length === 0) return

         const scheduleHideAlert = () => {
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
            hideTimerRef.current = setTimeout(() => {
               const updatedAlerts = alertTable.slice(1) // Remove first alert
               setAlertTable(updatedAlerts)
               
               if (updatedAlerts.length === 0) {
                  setStartInterval(false)
               }
            }, intervalDelay);
         };
         scheduleHideAlert()
      }, [startInterval, alertTable, setAlertTable, setStartInterval, intervalDelay])
   
   
   return (
      <Box className='w-full flex justify-center'>
         <AnimatePresence>
            {alertTable && (
               <Box className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] flex justify-center w-[calc(100%-2rem)] max-w-[440px] pointer-events-none">
                  <Stack
                     component={motion.div}
                     initial={{ opacity: 0, y: -20 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -20 }}
                     transition={{ duration: 0.2, ease: 'easeOut' }}
                     spacing={1}
                     sx={{ width: '100%' }}
                  >
                     <AnimatePresence mode="popLayout">
                        {alertTable.map((a) => (
                           <motion.div
                              key={a.id}
                              layout
                              initial={{ opacity: 0, y: -12, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -12, scale: 0.98 }}
                              transition={{
                                 layout: { type: 'spring', stiffness: 500, damping: 32 },
                                 duration: 0.18
                              }}
                           >
                              <Alert
                                 variant="outlined"
                                 severity={a.alertType}
                                 role={a.alertType === 'error' ? 'alert' : 'status'}
                                 sx={{
                                    bgcolor: '#1c2639',
                                    color: '#ecf0f6',
                                    borderColor: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: '12px',
                                    fontSize: 14,
                                    alignItems: 'center',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.3), 0 16px 40px -16px rgba(0,0,0,0.7)',
                                 }}
                              >
                                 {a.message}
                              </Alert>
                           </motion.div>
                        ))}
                     </AnimatePresence>
                  </Stack>
               </Box>
            )}
         </AnimatePresence>
    </Box>
   )
}