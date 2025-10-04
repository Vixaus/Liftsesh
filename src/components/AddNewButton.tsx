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
         <button onClick={(e) => handleClick(e)} className='group flex items-center justify-center gap-2 px-4 py-3 rounded-lg hover-scale-105 bg-white hover-scale-105 shadow-glow w-full'>
               <Box className='flex items-center justify-center gap-2'>
                  {buttonTitle==='Reset Password'? null : (<AddIcon sx={{ fontSize: { xs: 20, md: 28 }, color: 'black' }} />)}
                  <span className='md:text-xl ml-2 font-bold whitespace-nowrap text-black'>{buttonTitle}</span>
               </Box>
            </button>
        </>
    )
}