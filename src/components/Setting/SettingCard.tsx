// MUI
import {Box} from '@mui/material'

interface check {
   children: React.ReactNode
   title: string
   color: string
}

const SettingCard = ({ children, title, color }: check) => {
  return (
   <Box className='setting-card'>
      <Box className='flex items-center gap-2 mb-2'>
         <Box className={`w-1 h-6 bg-gradient-to-b ${color} rounded-full`}></Box>
         <h3 className='text-lg font-semibold text-white'>{title}</h3>
      </Box>
      {children}
   </Box>

  )
}

export default SettingCard