'use client'
import React, { useEffect } from 'react'

const page = () => {

   useEffect(() => {
      document.documentElement.style.scrollBehavior = 'smooth';
   }, []);


  return (
   <>
      <a href="#test">click me</a>
      <p id='test' className='mt-[2000px]'>wdwd</p>
   </>
  )
}

export default page