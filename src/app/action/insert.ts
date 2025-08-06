'use server'
import { createClient } from "@/src/supabase/server"

export default async function insert(table: string, data: object) {

   const supabase = await createClient()
   

   const { error } = await supabase
      .from(table)
      .insert(data)

   if (error) {
    return (error)
  }
  
}
