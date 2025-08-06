'use server'
import { createClient } from "@/src/supabase/server"

export default async function insert(storage: string, path: string, file: File) {

   const supabase = await createClient()

   const { error } = await supabase.storage
      .from(storage)
      .upload(path, file, {
         cacheControl: '3600',
         upsert: true
      })
   if(error){
      return({ 
         error: "Failed to Upload File", 
         data: null
      })
   }

   const { data } = await supabase.storage
      .from(storage)
      .getPublicUrl(path)
   
   return({ 
      data: data.publicUrl
   })
   
}
