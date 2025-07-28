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
const textHover = 'group-hover:scale-110 transition duration-100 ease-in-out'

const NavBarIcon = ({Icon, TextIcon} : Template) => {

   const ComponentIcon = Icon

  return (
    <ThemeProvider theme={theme}>
      <Box className='group flex flex-col items-center justify-center}'>
        <ComponentIcon sx={{
          fontSize:{
            xs: 28,
            md: 45
          },
          color:'white', 
          transition: 'transform 0.1s ease-in-out',
          '&:hover , .group:hover &, &:focus, .group:focus': {
            transform: `scale(1.1)`,
            color: 'white',
            opacity: 0.5
          },
          }}
        />
        <span className={`${textHover} text-white text-[12px]`}>{TextIcon}</span>
    </Box>
    </ThemeProvider>
  )
}

export default NavBarIcon

