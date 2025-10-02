'use client'

// React
import { useEffect, useMemo } from "react"
// React Query
import { useInfiniteQuery, useQueryClient, useQuery } from "@tanstack/react-query"
// Supabase
import { supabase } from '@/src/supabase/client'
// Date-fns
import { startOfDay} from 'date-fns'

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
      retry: 2,
      staleTime: 60 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
   })

   useEffect(()=>{
      const channel = supabase.channel(`${table + eq}`)
      channel
      .on(
         "postgres_changes", 
         {event: "*", schema: "public", table: table}, 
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

export function useFetchStreak<T extends object | undefined>(){

   const msUntilMidnight = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const midnight = startOfDay(tomorrow);
    
      return midnight.getTime() - now.getTime();
    }

    
   const { data } = useQuery({
      queryKey: ['streak'],
      queryFn: async () => {
         const { data, error } = await supabase
         .from('streak')
         .select('*')
         .single()

         if(error){
            throw error
         }

         return data
      },
      staleTime: msUntilMidnight(),
      gcTime: msUntilMidnight(),
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
   })

   return { data: data as T }
}


export function useFetchUserProfile<T extends object | undefined>({currentUserId, currentUserEmail}: {currentUserId: string, currentUserEmail: string, createdAt?: string}){

   const fetchUserData = async () => {
         

      // Fetch username
      const { data: usernameData } = await supabase
         .from('user_profile')
         .select('username')
         .eq('user_id', currentUserId)
         .single()
      
      const username = await usernameData?.username || currentUserEmail.split("@")[0]
      const oldUsername = await username
      
      // Fetch profile image
      const { data: publicUrlData } = await supabase.storage
         .from('the-system-storage')
         .getPublicUrl(`profile/${currentUserId}`)
      
      const { data: listData } = await supabase.storage
         .from('the-system-storage')
         .list('profile')
      
      const fileExists = await listData?.some(file => file.name === currentUserId)
      
      const imageUrl = await fileExists ? `${publicUrlData.publicUrl}?t=${Date.now()}` : 'https://static.vecteezy.com/system/resources/thumbnails/035/857/753/small_2x/people-face-avatar-icon-cartoon-character-png.png'

      return { currentUserId, currentUserEmail, username, oldUsername, imageUrl }
   }
   

   const { data, isLoading } = useQuery({
      queryKey: ['user_profile'],
      queryFn: fetchUserData,
      staleTime: 60 * 60 * 1000,
      gcTime: 60 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
   })

   return { data: data as T, isLoading }
}

export function useFetchUserSetting<T extends object | undefined>(){

   const { data } = useQuery({
      queryKey: ['user_setting'],
      queryFn: async () => {
         const { data, error } = await supabase
         .from('user_setting')
         .select('*')
         .single()

         if(error){
            throw error
         }

         return data
      },
      staleTime: 1000 * 60,
      gcTime: 1000 * 60 * 60,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
   })

   return { data: data as T }
}