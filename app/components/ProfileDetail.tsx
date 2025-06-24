// Mui
import { Box } from '@mui/material'
import EditDocumentIcon from '@mui/icons-material/EditDocument'
import TextField from '@mui/material/TextField';
import CheckIcon from '@mui/icons-material/Check';
// Lib
import { muiTextArea } from '../lib/muiTextArea';
import { hoverScale } from '../lib/hoverScale';

interface check {
    editUsername: boolean
    oldUsername: string
    userEmail: string
    joinDate: string
    setNewUsername: (username: any) => void
    handleEditUser: () => void
    setEditUsername: (state: boolean) => void
}

const ProfileDetail = ({editUsername, oldUsername, userEmail, joinDate, setNewUsername, handleEditUser, setEditUsername} : check) => {
  return (
    <Box className='md:gap-6 flex flex-col gap-4'>
        <Box className='md:text-lg md:ml-8 ml-3'>

            <h1 className='font-semibold'>Username:</h1>
            
            <Box className='flex place-items-center gap-3'>
                {editUsername? (
                <TextField
                id='changeUsername'
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder={oldUsername}
                slotProps={{
                    htmlInput:{
                    type:'string',
                    defaultValue: oldUsername,
                    }
                }}
                sx={{
                    width:{
                    xs: '120px',
                    md: '225px'
                    },
                    '& input': {
                    padding: '5px',
                    textAlign: 'center', 
                    },
                    ...muiTextArea
                }}
                />
                ):(

                <h1 className='font-normal'>{oldUsername}</h1> 
                )}

                {editUsername ? (
                    <button onClick={handleEditUser} className={`md:size-[30px] bg-green-500 size-[26px] rounded-lg flex place-items-center justify-center ${hoverScale}
                        hover:scale-110`}>
                    <CheckIcon sx={{
                    color:'white',
                    fontSize:{
                        xs: 20,
                        md: 24
                    }
                    }}/>
                </button>
                ):(
                <button onClick={() => setEditUsername(true)} className={`md:size-[30px] bg-yellow-500 size-[26px] rounded-lg flex place-items-center justify-center ${hoverScale}`}>
                    <EditDocumentIcon sx={{
                        fontSize:{
                        xs: 20,
                        md: 24
                        }
                    }}/>
                </button>
                )}
            </Box>
        </Box>
            
        <Box className='md:ml-8 md:text-lg ml-3'>
            <h1 className='font-semibold shrink-0'>Email:</h1>
            <h1 className=''>
                {userEmail}
            </h1>
        </Box>


        <Box className='md:ml-8 md:text-lg ml-3 mb-5'>
            <h1 className='font-semibold'>Join Date:</h1>
            <h1 className='font-normal'>{joinDate}</h1>
        </Box>
    </Box>
  )
}

export default ProfileDetail