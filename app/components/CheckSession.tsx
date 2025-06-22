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

export default function ProtectedRoute({ children, setId, setIdState, setEmail, setEmailState}: check) {
  const router = useRouter()

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession()

      if (setEmail && setEmailState) {
        const { data: getuser} = await supabase.auth.getUser()
        setEmailState(getuser.user?.email)
      }

      if (setId && setIdState) {
        setIdState(data.session?.user.id)
      }

      if (!data.session) {
        router.push('/login')
      }
    }
    checkSession()
  }, [])

  return <>{children}</>
}
