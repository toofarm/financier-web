'use client'

import { ReactNode } from 'react'

interface AuthProviderProps {
    children: ReactNode
}

// Auth provider is no longer needed since we're using the shared package's useAuth hook
// which manages its own state. This component is kept for consistency and potential future needs.
export default function AuthProvider({ children }: AuthProviderProps) {
    return <>{children}</>
}

