'use server'
import { createClient } from "@/src/supabase/server"

export const insert = async (table: string, data: object) => {
   const supabase = await createClient()
   

   const { error } = await supabase
      .from(table)
      .insert(data)

   if (error) {
      console.log(error)
    return (error)
  }
}


export const upsert = async (table: string, data: object, baseOn: string) => {
   const supabase = await createClient()

   const { error: errorTable } = await supabase
      .from(table)
      .upsert(
         [data],
         { onConflict: baseOn }
      )
      
   if(errorTable){
      console.log(errorTable)
      return (errorTable)
   }
}


export const update = async (table: string, data: object, eq: string, eqTo: any) => {
   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .update(data)
      .eq(eq, eqTo)
      .single()
      
      
   if(error){
      console.log(error)
      return (error)
   }
}


export const upload = async (storage: string, path: string, file: File) => {
   const supabase = await createClient()

   const { error } = await supabase.storage
      .from(storage)
      .upload(path, file, {
         cacheControl: '31536000',
         upsert: true
      })
   if(error){
      return({ 
         error, 
         data: null
      })
   }

   
   const { data } = await supabase.storage
      .from(storage)
      .getPublicUrl(path)
   
   return({ 
      data: `${data.publicUrl}?t=${Date.now()}&cache=30d`
   })
}


export const remove = async (table: string, eq: string, eqTo: any) => {
   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .delete()
      .eq(eq, eqTo)
  
   if(error){
      console.log(error)
      return (error)
   }
}


export const removeAll = async (table: string) => {
   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .delete()
      .neq('id', 0)

   if(error){
      return (error)
   }
}