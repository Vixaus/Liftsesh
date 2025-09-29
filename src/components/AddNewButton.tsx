// Mui
import { Box, Button } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';

interface check{
   buttonTitle?: string
   handleClick: (e: any) => void
}

export const AddNewButton = ({ buttonTitle='Add New', handleClick }: check) => {
    return(
        <>
         <Button
               onClick={(e) => handleClick(e)}
               variant="contained"
               type="submit"
               className="btn-modern w-full hover:shadow-glow"
               sx={{
                  fontSize: {
                     xs: '14px',
                     md: '18px'
                  },
                  width: '100%',
                  background: 'white',
                  color: 'black',
                  borderRadius: '0.75rem',
                  px: {xs: '1rem', md: '1.5rem'},
                  py: {xs: '0.5rem', md: '0.75rem'},
                  fontWeight: '600',
                  textTransform: 'none',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease-out',
                  '&:hover': {
                     background: '#f5f5f5',
                     transform: 'translateY(-2px)',
                     boxShadow: '0 0 5px rgba(66, 165, 245, 0.4), 0 0 40px rgba(25, 118, 210, 0.5)',
                  },
                  '&:active': {
                     transform: 'translateY(0)',
                  }
               }}
            >
               <Box className='flex place-items-center justify-center'>
                  {buttonTitle==='Reset Password'? null : (<AddIcon/>)}
                  <span className='ml-2 font-bold whitespace-nowrap'>{buttonTitle}</span>
               </Box>
            </Button>
        </>
    )
}