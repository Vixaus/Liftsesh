'use server'
import React from 'react'
import { createClient } from '@/supabase/server'

const page = async () => {

  const supabase = createClient()

  const { data } = await (await supabase).from('routine').select('*')

  console.log(data)

  
  return (
    <div>page</div>
  )
}

export default page