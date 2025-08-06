// Supabase
import { createClient } from "@/src/supabase/server"
// Date-fns
import { format } from 'date-fns';

interface Check {
  userId: string
  userEmail: string
}

export async function userData({userId, userEmail} : Check) {

  const supabase = await createClient()

  let joinDate = '-'
  let oldUsername = '-'
  let newUsername = '-'
  let imageUrl = '-'
  
  if (!userId) return

  const fetchUsername = async () => {

    const { error, data } = await supabase
      .from('user_profile')
      .select(`username`)
      .eq('user_id', userId)

    // Try to overwrite user_id if its not match the table
    if(error || !data || !data[0]) {
      const { error } = await supabase
      .from('user_profile')
      .update({user_id: userId})
      .eq('userEmail', userEmail)

      if(error){
        console.log('failed to overwrite user_id', error)
        return
      }

      fetchUsername()
      return
    }

    
    oldUsername = data[0].username
    newUsername = data[0].username
    
  }

  const fetchPublicUrl = async () => {
    const { data } = await supabase.storage
      .from('the-system-storage')
      .getPublicUrl(`profile/${userId}`)

    const { data: listData } = await supabase.storage
      .from('the-system-storage')
      .list('profile')

    const fileExists = listData?.some(file => file.name === `${userId}`)

    if(fileExists){
      imageUrl = `${data.publicUrl}?t=${Date.now()}`
    }
    else{
      imageUrl = 'https://static.vecteezy.com/system/resources/thumbnails/035/857/753/small_2x/people-face-avatar-icon-cartoon-character-png.png'
    }
  }

  const fetchJoninDate = async () => {
    const { error, data} = await supabase.auth.getUser()

    if(error) {
      console.log(error)
      return
    }
    const date = data.user?.created_at
    const formated = format(date, 'd MMMM yyyy')
    joinDate = formated
  }

  await fetchUsername()
  await fetchPublicUrl()
  await fetchJoninDate()

  return({joinDate, oldUsername, newUsername, imageUrl})

}