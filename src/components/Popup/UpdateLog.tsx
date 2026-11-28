'use client'

// React
import { useState } from 'react';
// Mui
import { Box, Select, MenuItem, SelectChangeEvent } from "@mui/material"
import CheckIcon from '@mui/icons-material/Check';
// Framer motion
import { AnimatePresence } from "framer-motion";
import PopupShell from './PopupShell';


interface check{
   onClose: () => void
}

const Page = ({ onClose }: check) => {

  const [visible, setVisible] = useState(true)
  const [version, setVersion] = useState<string>("2.10")
  
  const handleCancel = () => {
    setVisible(false)
  }

  const updateLogs = [
   {
      version: "2.10",
      date: '2025-01-15',
      title: 'New Features',
      description: 'Liftsesh version 2.10 is out with the new bodyweight tracking system.',
      features: ['New Bodyweight Tracking System', 'UI Changes', 'UX Enhancements', 'Performance Improvements']
   },
      {
         version: "2.00",
         date: '2025-01-15',
         title: 'Full Release',
         description: 'Liftsesh version 2.00 is now fully released with new features and improvements.',
         features: ['New Streak System', 'Overhaul UI Changes', 'UX Enhancements', 'You Now Can Create Your Own Exercise']
      },
   ]


   const handleVersionChange = (event: SelectChangeEvent<string>) => {
      setVersion(event.target.value);
   };

  const log = updateLogs.find((log) => log.version === version)

  return (
   <AnimatePresence onExitComplete={() =>setTimeout(() => {onClose()}, 200)}>
     { visible && (
      <PopupShell key='updates' onDismiss={handleCancel} title="What's New" className='max-w-[620px] max-h-[min(640px,90dvh)]'
         actions={
            <Select
               size='small'
               value={version}
               onChange={handleVersionChange}
               aria-label='Version'
               sx={{ ml: 'auto', '& .MuiSelect-select': { py: '6px', fontSize: 14, fontWeight: 500 } }}
            >
               {updateLogs.map((option) => (
                  <MenuItem key={option.version} value={option.version}>
                     v{option.version}
                  </MenuItem>
               ))}
            </Select>
         }
      >
         {log && (
            <Box key={log.version} className='flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 pb-6 md:px-6'>
               <Box className='flex items-center gap-2 text-sm text-ls-subtle'>
                  <span className='rounded-md bg-ls-accent/15 px-2 py-0.5 font-medium text-ls-accent-ink'>v{log.version}</span>
                  <span>{log.date}</span>
               </Box>
               <h3 className='mt-3 text-xl font-semibold tracking-tight text-ls-ink'>{log.title}</h3>
               <p className='mt-2 text-[15px] leading-relaxed text-ls-muted max-w-[60ch]'>{log.description}</p>

               <ul className='mt-6 flex flex-col'>
                  {log.features.map((feature, index) => (
                     <li key={index} className='flex items-start gap-3 py-3 border-t border-white/[0.06] text-[15px] text-ls-ink'>
                        <CheckIcon sx={{ fontSize: 18, mt: '2px' }} className='text-ls-accent-ink shrink-0'/>
                        {feature}
                     </li>
                  ))}
               </ul>
            </Box>
         )}
      </PopupShell>
      )}
   </AnimatePresence>

  )
}

export default Page
