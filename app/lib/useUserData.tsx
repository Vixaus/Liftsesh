'use client'
// React
import { useEffect } from "react"
// Supabase
import { supabase } from "@/supabase/client"
// Date-fns
import { format } from 'date-fns';


interface Check {
    userId: number
    email?: string
    setJoinDate?: (date: string) => void
    setUsername: (user: string) => void
    setUsername2?: (user: string) => void
    setImageUrl: (url: string) => void
}

export function useUserData({userId, email, setJoinDate, setUsername, setUsername2, setImageUrl} : Check) {

  useEffect(() => {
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
        .eq('email', email)

        if(error){
          console.log('failed to overwrite user_id', error)
          return
        }

        fetchUsername()
        return
      }

      if(setUsername2){
        setUsername2(data[0].username)
      }

      setUsername(data[0].username)
      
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
        setImageUrl(`${data.publicUrl}?t=${Date.now()}`)
      }
      else{
        setImageUrl('https://static.vecteezy.com/system/resources/thumbnails/035/857/753/small_2x/people-face-avatar-icon-cartoon-character-png.png')
      }
    }

    const fetchJoninDate = async () => {
      if(!setJoinDate) return
      const { error, data} = await supabase.auth.getUser()

      if(error) {
        console.log(error)
        return
      }
      const date = data.user?.created_at
      const formated = format(date, 'd MMMM yyyy')
      setJoinDate(formated)
    }

    fetchUsername()
    fetchPublicUrl()
    fetchJoninDate()
  }, [userId])
}