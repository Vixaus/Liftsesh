// React
import React from 'react'
// Mui
import { Box } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

interface Template{
    Icon: React.ElementType
    TextIcon?: string
}
const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
  },
});
const textHover = 'group-hover:scale-110 transition-all duration-200 ease-out'

const NavBarIcon = ({Icon, TextIcon} : Template) => {

   const ComponentIcon = Icon

  return (
    <ThemeProvider theme={theme}>
      <Box className='group flex flex-col items-center justify-center p-2 rounded-xl hover:bg-white/10 transition-all duration-200'>
        <ComponentIcon sx={{
          fontSize:{
            xs: 28,
            md: 45
          },
          color:'white', 
          transition: 'all 0.2s ease-out',
          '&:hover , .group:hover &, &:focus, .group:focus': {
            transform: `scale(1.1)`,
            color: 'gray-500',
            filter: 'drop-shadow(0 0 8px rgba(66, 165, 245, 0.5))'
          },
          }}
        />
        <span className={`${textHover} text-white/80 text-[12px] font-medium`}>{TextIcon}</span>
    </Box>
    </ThemeProvider>
  )
}

export default NavBarIcon

