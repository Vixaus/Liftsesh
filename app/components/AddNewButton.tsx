// Mui
import { Box } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';
// Lib
import { hoverScale } from "../lib/hoverScale";

interface title{
    title?: string
}

export const AddNewButton = ({title='Add New'}: title) => {
    return(
        <>
          <Box className={`w-full mx-auto bg-gray-900 rounded-xl flex px-8 py-[10px] justify-center place-items-center gap-2 shadow-sm shadow-slate-700/50 ${hoverScale}`}>
            <AddIcon/>
            <span className='text-xl font-bold whitespace-nowrap'>{title}</span>
          </Box>
        </>
    )
}