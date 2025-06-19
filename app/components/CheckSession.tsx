'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/supabase-client'

interface check {
    children: React.ReactNode
    setId?: boolean
    setIdState?: (Id: any) => void
}

export default function ProtectedRoute({ children, setId, setIdState}: check) {
  const router = useRouter()

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession()

      if (setId && setIdState) {
        setIdState(data.session?.user.id)
      }

      if (!data.session) {
        router.replace('/login')
      }
    }
    checkSession()
  }, [])

  return <>{children}</>
}
