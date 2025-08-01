// Mui
import { Box, Button } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';
import { grey } from "@mui/material/colors";
// Lib
import { hoverMui } from "../lib/hoverMui";

interface title{
    title?: string
}

export const AddNewButton = ({title='Add New'}: title) => {
    return(
        <>
         <Button
               variant="contained"
               type="submit"
               sx={{
                  fontSize: {
                     xs: '12px',
                     md: '18px'
                  },
                  width: '80%',
                  backgroundColor: grey[50],
                  color: 'black',
                  borderRadius: '0.5rem',
                  px: '1rem',
                  py: '0.4rem',
                  ...hoverMui(grey[300], grey[400])
               }}
            >
               <Box className='flex place-items-center justify-center'>
                  <AddIcon/>
                  <span className='ml-2 font-bold whitespace-nowrap'>{title}</span>
               </Box>
            </Button>
        </>
    )
}