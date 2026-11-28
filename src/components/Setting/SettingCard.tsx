// MUI
import {Box} from '@mui/material'

interface check {
   children: React.ReactNode
   title: string
   description?: string
}

const SettingCard = ({ children, title, description }: check) => {
  return (
   <Box component='section' className='setting-card'>
      <Box>
         <h2 className='ls-section-title'>{title}</h2>
         {description && <p className='mt-0.5 text-sm text-ls-muted'>{description}</p>}
      </Box>
      {children}
   </Box>
  )
}

export default SettingCard
