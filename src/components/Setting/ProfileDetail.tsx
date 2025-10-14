// Mui
import { Box, TextField, IconButton, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'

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

  const handleCancel = () => {
    setEditUsername(false)
    setNewUsername(oldUsername)
  }

  return (
    <Box className='flex flex-col gap-6'>
        {/* Username Section */}
        <motion.div 
          className='group relative'
          transition={{ duration: 0.2 }}
        >
          <Box className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200'>
            <Box className='flex items-center gap-3 flex-1'>
              <PersonIcon sx={{ fontSize: 20, color: '#42a5f5' }} />
              <Box className='flex-1'>
                <h3 className='text-sm font-medium text-white/70 mb-1'>Username</h3>
                <AnimatePresence mode="wait">
                  {editUsername ? (
                    <Box>
                      <TextField
                        id='changeUsername'
                        onChange={(e) => setNewUsername(e.target.value)}
                        placeholder={oldUsername}
                        defaultValue={oldUsername}
                        variant="outlined"
                        size="small"
                        autoFocus
                        slotProps={{
                          htmlInput: {
                            type: 'string',
                            style: { 
                              color: 'white',
                              fontSize: '16px',
                              fontWeight: '500'
                            }
                          }
                        }}
                        sx={{
                          width: '100%',
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            borderColor: 'rgba(66, 165, 245, 0.3)',
                            '&:hover': {
                              borderColor: 'rgba(66, 165, 245, 0.5)',
                            },
                            '&.Mui-focused': {
                              borderColor: '#42a5f5',
                              backgroundColor: 'rgba(66, 165, 245, 0.1)',
                            },
                            '& fieldset': {
                              borderColor: 'rgba(66, 165, 245, 0.3)',
                            },
                            '&:hover fieldset': {
                              borderColor: 'rgba(66, 165, 245, 0.5)',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#42a5f5',
                            },
                          },
                          '& .MuiInputLabel-root': {
                            color: 'rgba(255, 255, 255, 0.7)',
                            '&.Mui-focused': {
                              color: '#42a5f5',
                            },
                          },
                        }}
                      />
                    </Box>
                  ) : (
                    <Box>
                      <span className='text-lg font-semibold text-white'>{oldUsername}</span>
                    </Box>
                  )}
                </AnimatePresence>
              </Box>
            </Box>
            
            <Box className='flex items-center gap-2'>
              <AnimatePresence mode="wait">
                {editUsername ? (
                  <motion.div
                    key="actions"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className='flex items-center gap-1'
                  >
                    <Tooltip title="Save changes">
                      <IconButton
                        onClick={handleEditUser}
                        size="small"
                        className='bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 hover:border-green-500/50'
                        sx={{ 
                          color: '#10b981',
                          '&:hover': { 
                            backgroundColor: 'rgba(16, 185, 129, 0.2)',
                            transform: 'scale(1.05)'
                          }
                        }}
                      >
                        <CheckIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Cancel">
                      <IconButton
                        onClick={handleCancel}
                        size="small"
                        className='bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 hover:border-red-500/50'
                        sx={{ 
                          color: '#ef4444',
                          '&:hover': { 
                            backgroundColor: 'rgba(239, 68, 68, 0.2)',
                            transform: 'scale(1.05)'
                          }
                        }}
                      >
                        <CloseIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>
                  </motion.div>
                ) : (
                  <motion.div
                    key="edit-button"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Tooltip title="Edit username">
                      <IconButton
                        onClick={() => setEditUsername(true)}
                        size="small"
                        className='bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-200'
                        sx={{ 
                          color: '#42a5f5',
                          '&:hover': { 
                            backgroundColor: 'rgba(66, 165, 245, 0.2)',
                            transform: 'scale(1.05)'
                          }
                        }}
                      >
                        <EditIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>
                  </motion.div>
                )}
              </AnimatePresence>
            </Box>
          </Box>
        </motion.div>
            
        {/* Email Section */}
        <motion.div 
          className='group relative'
          transition={{ duration: 0.2 }}
        >
          <Box className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200'>
            <EmailIcon sx={{ fontSize: 20, color: '#8b5cf6' }} />
            <Box className='flex-1'>
              <h3 className='text-sm font-medium text-white/70 mb-1'>Email</h3>
              <span className='text-lg font-semibold text-white'>{userEmail}</span>
            </Box>
          </Box>
        </motion.div>

        {/* Join Date Section */}
        <motion.div 
          className='group relative'
          transition={{ duration: 0.2 }}
        >
          <Box className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200'>
            <CalendarTodayIcon sx={{ fontSize: 20, color: '#f59e0b' }} />
            <Box className='flex-1'>
              <h3 className='text-sm font-medium text-white/70 mb-1'>Member Since</h3>
              <span className='text-lg font-semibold text-white'>{joinDate}</span>
            </Box>
          </Box>
        </motion.div>
    </Box>
  )
}

export default ProfileDetail