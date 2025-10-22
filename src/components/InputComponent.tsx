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
   <>
      <Box component='label' htmlFor={id} className='md:text-[1.5rem] md:mb-2 ml-1 text-xl font-semibold text-white/90'>{section}</Box>
      <TextField
         error={id === 'resetPassword' ? (validatedEmail ? false : true) : false}
         helperText={id === 'resetPassword' ? (validatedEmail ? null : "Please enter a valid email address") : null}
         id={id}
         placeholder={placeholder}
         onChange={(e) => onChangeValue(e.target.value)}
         sx={{
            '& input': {
                  padding: {
                     xs: "12px",
                     md: "16px"
                  }
            },
            ...muiTextArea
         }}
         slotProps={{
            htmlInput:{
               type:'text'
            },
            ...(id === 'exerciseName' && {
               input: {
                  endAdornment: (
                     <InputAdornment position="end">
                        <Box onClick={() => closeIcon?.()} className='cursor-pointer'>
                           <CloseIcon sx={{color: 'white', opacity: 0.5}}/>
                        </Box>
                     </InputAdornment>
                  ),
               }
            })
         }}
      />
   </>

  )
}

export default InputComponent