'use client'

// React
import { useEffect, useMemo } from "react"
// React Query
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query"
// Supabase
import { supabase } from '@/src/supabase/client'

interface check {
   table: string
   eqTo: string
   eq: any
   ascending?: boolean
}

export function useFetchData <T extends object | undefined> ({table, eq, eqTo, ascending = true}: check) {

   const queryClient = useQueryClient()
   const queryKey = useMemo(() => [table, eq], [eq, table]);
   
   const { 
      data, 
      isLoading, 
      fetchNextPage, 
      hasNextPage, 
      isFetchingNextPage,
      error 
   } = useInfiniteQuery({
      queryKey,
      queryFn: async ({ pageParam = 0 }) => {
         const {data, error, count} = await supabase
            .from(table)
            .select('*')
            .eq(eqTo, eq)
            .order("id", {ascending})
            .range(pageParam * 10, (pageParam * 10) + 9)

         if(error){
            throw error
         }

         return {
            data: data as T[],
            count,
            nextPage: data && data.length === 10 ? pageParam + 1 : undefined
         }
      },
      initialPageParam: 0,
      getNextPageParam: (lastPage, allPages) => {
         return lastPage.data && lastPage.data.length === 10 ? allPages.length : undefined
      },
      enabled: !!eq,
      refetchInterval: 30000,
      retry: 2,
      staleTime: 2 * 60 * 1000,
      
   })

   useEffect(()=>{
      const channel = supabase.channel(`${table + eq}`)
      channel
      .on(
         "postgres_changes", 
         {event: "*", schema: "public", table: "routine"}, 
         () => {
            queryClient.invalidateQueries({queryKey})
         }
      )
      .subscribe()

      return () => {
         channel.unsubscribe();
      };
   },[queryClient, queryKey, table, eq])

   const newList = data?.pages.flatMap((e) => e.data) || []

   return { 
      data: newList, 
      isLoading, 
      fetchNextPage, 
      hasNextPage, 
      isFetchingNextPage,
      error  
   }
}
