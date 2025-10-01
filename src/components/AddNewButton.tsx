// Mui
import { Box } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';

interface check{
   buttonTitle?: string
   handleClick: (e: any) => void
}

export const AddNewButton = ({ buttonTitle='Add New', handleClick }: check) => {
    return(
        <>
         <button onClick={(e) => handleClick(e)} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg hover-scale-105 hover:bg-white/20 hover:border-white/40 bg-white/10 border border-white/20 backdrop-blur-sm w-full'>
               <Box className='flex items-center justify-center gap-2'>
                  {buttonTitle==='Reset Password'? null : (<AddIcon/>)}
                  <span className='ml-2 font-bold whitespace-nowrap'>{buttonTitle}</span>
               </Box>
            </button>
        </>
    )
}