// Supabase
import { createClient } from "@/src/supabase/server"
// Next
import { redirect } from "next/navigation"

export default async function Page() {

   const supabase = await createClient()
   const { data: { user }} = await supabase.auth.getUser()
   const { data } = await supabase.from('user_setting').select('unit_measure').eq('user_id', user?.id).single()

   if(!user){
      redirect('/login')
   }

   if(data?.unit_measure){
      redirect('/overview')
   }
   else{
      redirect('/welcome')
   }


   return (
      <div className="flex justify-center items-center min-h-dvh select-none">
         <span className="text-ls-muted text-[15px]">Redirecting…</span>
      </div>
   )
}