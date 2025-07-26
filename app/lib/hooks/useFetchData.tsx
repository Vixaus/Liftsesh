'use client'

// React
import { useEffect } from "react"
// React Query
import { useQuery, useQueryClient } from "@tanstack/react-query"
// Supabase
import { supabase } from '@/supabase/client'

export function useFetchData <T = any> ( table: string, user_id: any, ascending?: boolean) {

   const queryClient = useQueryClient()
   
   const { data, isLoading } = useQuery<T[]>({
      queryKey: [table, user_id],
      queryFn: async () => {
         const {data, error} = await supabase
            .from(table)
            .select('*')
            .order("id", {ascending})

         if(error){
            throw error
         }

         return data as T[]
      },
      enabled: !!user_id,
      refetchInterval: 5000,
      retry: 2,
      staleTime: 2 * 60 * 1000,
      
   })

   useEffect(()=>{
      const channel = supabase.channel(`${table + user_id}`)
      channel
      .on(
         "postgres_changes", 
         {event: "*", schema: "public", table: "routine"}, 
         () => {
            queryClient.invalidateQueries({queryKey: [table, user_id]})
         }
      )
      .subscribe()

      return () => {
         channel.unsubscribe();
      };
   },[user_id, queryClient])

   return { data, isLoading }
}
