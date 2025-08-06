'use server'
import { createClient } from "@/src/supabase/server"

export default async function insert(table: string, data: object, eq: string, eqTo: string) {

   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .update(data)
      .eq(eq, eqTo)
      
      
   if(error){
      return ("Failed to update the data")
   }
}
