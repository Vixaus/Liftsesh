import { useEffect, useState } from 'react'

export const useFetchImage = ({userId}: {userId: string}) => {
   const [imageUrl, setImageUrl] = useState<string>('')
   
   useEffect(()=>{
      const storedImageUrl = localStorage.getItem('imageUrl')
      
      if(storedImageUrl){
         const localImageUrl = JSON.parse(storedImageUrl)
         if(localImageUrl.url.includes('?')){
            const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
            setImageUrl(`${baseUrl}/storage/v1/object/public/the-system-storage/profile/${userId}${localImageUrl.url}`)
         } else {
            setImageUrl(localImageUrl.url)
         }
      }
      else{
         const localImageUrl = {url: 'https://static.vecteezy.com/system/resources/thumbnails/035/857/753/small_2x/people-face-avatar-icon-cartoon-character-png.png'}
         localStorage.setItem('imageUrl', JSON.stringify(localImageUrl))
         setImageUrl(localImageUrl.url)
      }
   },[userId])
   
   return imageUrl
}
