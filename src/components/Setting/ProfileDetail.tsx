// Mui
import { Box, TextField, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'

interface check {
    editUsername: boolean
    oldUsername: string
    userEmail: string
    joinDate: string
    setNewUsername: (username: any) => void
    handleEditUser: () => void
    setEditUsername: (state: boolean) => void
}

const row = 'flex items-center gap-3 min-h-[64px] py-3'
const label = 'text-[13px] text-ls-subtle'
const value = 'text-[15px] font-medium text-ls-ink truncate'

const ProfileDetail = ({editUsername, oldUsername, userEmail, joinDate, setNewUsername, handleEditUser, setEditUsername} : check) => {

  const handleCancel = () => {
    setEditUsername(false)
    setNewUsername(oldUsername)
  }

  return (
    <Box className='flex flex-col divide-y divide-white/[0.06]'>
        {/* Username */}
        <Box className={row}>
          <PersonOutlineIcon sx={{ fontSize: 20 }} className='text-ls-subtle'/>
          <Box className='flex-1 min-w-0'>
            <p className={label}>Username</p>
            {editUsername ? (
              <TextField
                id='changeUsername'
                onChange={(e) => setNewUsername(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleEditUser(); if (e.key === 'Escape') handleCancel() }}
                placeholder={oldUsername}
                defaultValue={oldUsername}
                variant="outlined"
                size="small"
                autoFocus
                fullWidth
                slotProps={{ htmlInput: { 'aria-label': 'New username' } }}
                sx={{ mt: 0.5, maxWidth: 320, '& input': { fontSize: 15, py: '7px' } }}
              />
            ) : (
              <p className={value}>{oldUsername}</p>
            )}
          </Box>

          {editUsername ? (
            <Box className='flex items-center gap-1'>
              <Tooltip title="Save">
                <button type='button' aria-label='Save username' onClick={handleEditUser} className='ls-icon-btn text-ls-success hover:text-ls-success hover:bg-ls-success/10'>
                  <CheckIcon sx={{ fontSize: 20 }} />
                </button>
              </Tooltip>
              <Tooltip title="Cancel">
                <button type='button' aria-label='Cancel editing' onClick={handleCancel} className='ls-icon-btn'>
                  <CloseIcon sx={{ fontSize: 20 }} />
                </button>
              </Tooltip>
            </Box>
          ) : (
            <Tooltip title="Edit username">
              <button type='button' aria-label='Edit username' onClick={() => setEditUsername(true)} className='ls-icon-btn'>
                <EditIcon sx={{ fontSize: 18 }} />
              </button>
            </Tooltip>
          )}
        </Box>

        {/* Email */}
        <Box className={row}>
          <MailOutlineIcon sx={{ fontSize: 20 }} className='text-ls-subtle'/>
          <Box className='flex-1 min-w-0'>
            <p className={label}>Email</p>
            <p className={value}>{userEmail}</p>
          </Box>
        </Box>

        {/* Join Date */}
        <Box className={row}>
          <CalendarTodayOutlinedIcon sx={{ fontSize: 19 }} className='text-ls-subtle'/>
          <Box className='flex-1 min-w-0'>
            <p className={label}>Member since</p>
            <p className={value}>{joinDate}</p>
          </Box>
        </Box>
    </Box>
  )
}

export default ProfileDetail
