// Mui
import AddIcon from '@mui/icons-material/Add';

interface check{
   buttonTitle?: string
   handleClick: (e: any) => void
}

export const AddNewButton = ({ buttonTitle='Add New', handleClick }: check) => {
    return(
        <button type='submit' onClick={(e) => handleClick(e)} className='ls-btn-primary w-full'>
            {/^(Add|New)\b/.test(buttonTitle) && <AddIcon sx={{ fontSize: 20 }} />}
            {buttonTitle}
        </button>
    )
}
