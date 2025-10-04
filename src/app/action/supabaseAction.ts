'use server'
import { createClient } from "@/src/supabase/server"

export const insert = async (table: string, data: object) => {
   const supabase = await createClient()
   

   const { error } = await supabase
      .from(table)
      .insert(data)

   if (error) {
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
      return ("Failed to upsert the data")
   }
}


export const update = async (table: string, data: object, eq: string, eqTo: string) => {
   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .update(data)
      .eq(eq, eqTo)
      
      
   if(error){
      return ("Failed to update the data")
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
         error: "Failed to Upload File", 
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
      return ("Failed to remove data")
   }
}


export const removeAll = async (table: string) => {
   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .delete()
      .neq('id', 0)

   if(error){
      return ("Failed to remove all data")
   }
}