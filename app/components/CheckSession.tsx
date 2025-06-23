'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/supabase/client'

interface check {
    children: React.ReactNode
    setId?: boolean
    setIdState?: (Id: any) => void
    setEmail?: boolean
    setEmailState?: (Id: any) => void
}

export default function ProtectedRoute({ children, setIdState, setEmailState}: check) {
  const router = useRouter()

  useEffect(() => {
    
    // Check if user is authenticated
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession()

      if (setEmailState) {
        const { data: getuser} = await supabase.auth.getUser()
        setEmailState(getuser.user?.email)
      }

      if (setIdState) {
        setIdState(data.session?.user.id)
      }

      if (!data.session) {
        router.push('/login')
      }
    }

    checkSession()

    // Auth Listener
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push('/login');
      }
    });

    return () => {
      listener?.subscription?.unsubscribe()
    };

  }, [])

  return <>{children}</>
}
