'use server'
import { createClient } from "@/src/supabase/server"

export default async function insert(table: string, eq: string, eqTo: any) {

   const supabase = await createClient()

   const { error } = await supabase
      .from(table)
      .delete()
      .eq(eq, eqTo)
  
   if(error){
      return ("Failed to remove data")
   }
}
