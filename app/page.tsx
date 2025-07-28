// Next
import Image from 'next/image';
// Mui
import { Box } from '@mui/material'
import Button from '@mui/material/Button'
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
// Components
import LandingNavbar from './components/LandingNavbar'
import { hoverScaleMui } from './lib/hoverMui'

const Page = () => {
  return (
    <>
    <LandingNavbar/>

        <Box className='md:block hidden w-screen h-screen bg-white overflow-auto scrollbar-hide'>
            <Box className = 'flex justify-center place-items-center p-10 bg-gradient-to-b from-gray-900 to-gray-800'>
               <Box className='flex flex-col'>
                  <h1 className='text-white font-semibold text-[50px]'>Record your workout <br /> seamlessy</h1> <br />
                  <p className='text-white/80 text-[20px]'>The best free workout tracking web application, <br /> 
                     never worried about paying to track your workout again.</p> <br/>
                     <Button 
                        variant="contained"
                        type="submit"
                        sx={{
                           fontSize: '18px',
                           width: '300px',
                           backgroundColor: 'white',
                           color: 'black',
                           borderRadius: '0.5rem',
                           px: '1rem',
                           py: '0.4rem',
                           ...hoverScaleMui(400, 500)
                        }}
                        >
                           Start Today
                     </Button>
               </Box>
               <Image className='mt-[100px] ml-[100px]' width='500' height='100' src='/images/demo.svg' alt='demo'></Image>
            </Box>

            <Box className='flex flex-col bg-white'>
                  <h2 className='mx-auto text-[35px] font-semibold m-10'>Why choose us</h2>
                  <Box className='flex justify-center gap-10 pb-10'>
                     <Box className='flex flex-col shadow-sm shadow-black p-10 w-[300px]'>
                        <QueryBuilderOutlinedIcon sx={{fontSize: 40}}/>
                        <h3 className='font-semibold ml-2 mt-5 text-xl'>Real time Update</h3>
                        <p className='ml-2 mt-2 text-black/80'>
                          See your workout progress update instantly as you log each set and rep. 
                           No more waiting or manual refreshes - watch your strength gains, volume 
                           progression, and personal records appear in real-time across all your devices. 
                           Stay motivated with live feedback that celebrates every milestone in your fitness journey.
                        </p>
                     </Box>
                     <Box className='flex flex-col shadow-md shadow-black p-10 w-[300px]'>
                        <EmojiEventsOutlinedIcon sx={{fontSize: 40}}/>
                        <h3 className='font-semibold ml-2 mt-5 text-xl'>Everything is free</h3>
                        <p  className='ml-2 mt-2 text-black/80'>
                           Access our full-featured workout tracking platform without spending a penny. 
                           Log unlimited workouts, track your progress with detailed analytics, browse 
                           our comprehensive exercise library, and join our supportive community - 
                           all completely free. No hidden fees, no premium walls, just pure fitness tracking power.
                        </p>
                     </Box>
                     <Box className='flex flex-col shadow-sm shadow-black p-10 w-[300px]'>
                        <ThumbUpAltOutlinedIcon sx={{fontSize: 40}}/>
                        <h3 className='font-semibold mt-5 text-xl'>Easy to use</h3>
                        <p  className='mt-2 text-black/80'>
                           Start tracking your workouts in seconds with our beautifully simple interface. 
                           Designed for real gym-goers, every feature is just a tap away. Log exercises 
                           faster than writing in a notebook, navigate effortlessly between workouts, 
                           and focus on what matters most - crushing your fitness goals.
                        </p>
                     </Box>
                  </Box>
            </Box>
        </Box>

        <Box className='max-md'>
            
        </Box>
    </>
  )
}

export default Page