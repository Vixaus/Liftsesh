'use server'

import { createClient } from "@/src/supabase/server"

export default async function upsert(table: string, data: object, baseOn: string) {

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
