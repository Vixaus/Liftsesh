'use client'
// React
import { useEffect } from "react";
// Next.js
import { useRouter } from "next/navigation";
// Supabase
import { supabase } from "@/supabase/client";


export default function useAuthListener() {

  const router = useRouter()
 
  useEffect(() => {

    // Auth Listener
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push('/login');
      }
    });

    return () => {
      listener?.subscription?.unsubscribe()
    };

  }, [router])

}
