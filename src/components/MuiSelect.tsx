'use client'

// Mui
import { Select, MenuItem } from '@mui/material'

interface menuProps {
   value: string
   label: string
}

interface MuiSelectProps {
  onChange: (e: any) => void
  defaultValue?: string
  value?: string
  menuProps: menuProps[]
}

const MuiSelect = ({ onChange, defaultValue, value, menuProps }: MuiSelectProps) => {

  return (
   <>
      <Select
         onChange={onChange}
         sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            minWidth: 150,
            '& .MuiOutlinedInput-notchedOutline': {
               borderColor: 'rgba(255, 255, 255, 0.2)',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
               borderColor: 'rgba(255, 255, 255, 0.3)',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
               borderColor: '#42a5f5',
            },
            '& .MuiSvgIcon-root': {
               color: 'white',
            },
            '& .MuiSelect-select': {
               padding: '12px 14px',
               color: 'white',
               fontSize: '14px',
               fontWeight: '500'
            }
         }}
         {...(value !== undefined ? { value } : { defaultValue })}
         MenuProps={{
            PaperProps: {
               sx: {
                  backgroundColor: 'rgba(30, 30, 30, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                  '& .MuiMenuItem-root': {
                     color: 'white',
                     fontSize: '14px',
                     fontWeight: '500',
                     padding: '12px 16px',
                     borderRadius: '8px',
                     margin: '4px 8px',
                     transition: 'all 0.3s ease',
                     '&:hover': {
                        backgroundColor: 'rgba(66, 165, 245, 0.15)',
                        transform: 'translateY(-1px)',
                     },
                     '&.Mui-selected': {
                        backgroundColor: 'rgba(66, 165, 245, 0.25)',
                        color: '#42a5f5',
                        fontWeight: '600',
                     }
                  }
               }
            }
         }}
      >
         {menuProps.map(e => {
            return <MenuItem key={e.value} value={e.value}>{e.label}</MenuItem>
         })}
      </Select>
   </>
  )
}

export default MuiSelect