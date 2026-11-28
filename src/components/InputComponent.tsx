// Mui
import { Box, TextField } from '@mui/material'
import { muiTextArea } from '../lib/muiTextArea'
import CloseIcon from '@mui/icons-material/Close';
import { InputAdornment } from '@mui/material';


interface InputComponentProps {
   section: string
   placeholder: string
   onChangeValue: (value: string | number) => void
   id: string
   validatedEmail?: boolean
   closeIcon?: () => void
}

const InputComponent = ({section, placeholder, onChangeValue, id, validatedEmail, closeIcon}: InputComponentProps) => {
  return (
   <Box className='flex flex-col gap-2'>
      <Box component='label' htmlFor={id} className='ls-label'>{section}</Box>
      <TextField
         error={id === 'resetPassword' ? (validatedEmail ? false : true) : false}
         helperText={id === 'resetPassword' ? (validatedEmail ? null : "Please enter a valid email address") : null}
         id={id}
         placeholder={placeholder}
         autoFocus
         autoComplete='off'
         onChange={(e) => onChangeValue(e.target.value)}
         sx={muiTextArea}
         slotProps={{
            htmlInput:{
               type:'text'
            },
            ...(id === 'exerciseName' && {
               input: {
                  endAdornment: (
                     <InputAdornment position="end">
                        <button type='button' aria-label='Back to exercise list' onClick={() => closeIcon?.()} className='ls-icon-btn -mr-2'>
                           <CloseIcon sx={{ fontSize: 20 }}/>
                        </button>
                     </InputAdornment>
                  ),
               }
            })
         }}
      />
   </Box>

  )
}

export default InputComponent
