import { useEffect, useState } from 'react'

export const useFetchImage = ({userId}: {userId: string}) => {
   const [imageUrl, setImageUrl] = useState<string>('')
   
   useEffect(()=>{
      const storedImageUrl = localStorage.getItem('imageUrl')
      const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      
      if(storedImageUrl){
         const localImageUrl = JSON.parse(storedImageUrl)
         if(localImageUrl.url.includes('?')){
            setImageUrl(`${baseUrl}/storage/v1/object/public/the-system-storage/profile/${userId}${localImageUrl.url}`)
         } else {
            setImageUrl(localImageUrl.url)
         }
      }
      else{
         setImageUrl(`${baseUrl}/storage/v1/object/public/the-system-storage/profile/${userId}`)
      }
   },[userId])
   
   return imageUrl
}
