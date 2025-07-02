// Supabase
import { createClient } from '@/supabase/server'
// Next.js
import { redirect } from 'next/navigation'
// Component
import RoutineClient from './RoutineClient'

const page = async () => {

  const supabase = createClient()

  const { data: { session }} = await (await supabase).auth.getSession()
    
  if(!session){
    redirect('/login')
  }

  const userId = session.user?.id || ''
  const userEmail = session.user?.email || ''

  const { error, data } = await (await supabase)
      .from('routine')
      .select('*')
      .order("id", {ascending: true})

  if(error){
    console.log(error)
    return
  }

  return (
    <RoutineClient FetchedList={data} uid={userId} email={userEmail}/>
  )
}

export default page