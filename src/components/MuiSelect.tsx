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

// Colors, borders and menu surface come from the global MUI theme.
const MuiSelect = ({ onChange, defaultValue, value, menuProps }: MuiSelectProps) => {

  return (
      <Select
         onChange={onChange}
         size='small'
         sx={{
            minWidth: 150,
            '& .MuiSelect-select': {
               paddingBlock: '9px',
               fontSize: '14px',
               fontWeight: 500,
            },
         }}
         {...(value !== undefined ? { value } : { defaultValue })}
      >
         {menuProps.map(e => {
            return <MenuItem key={e.value} value={e.value}>{e.label}</MenuItem>
         })}
      </Select>
  )
}

export default MuiSelect
