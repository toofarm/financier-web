'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Card, useAuth, Input, PasswordInput } from '@financier/shared'
import { loginSchema, LoginFormData } from './lib'


export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false)
    const [formError, setFormError] = useState('')
    const router = useRouter()
    const { login } = useAuth()

    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        mode: 'onChange',
    })

    // Monitor email and password values
    const email = useWatch({ control, name: 'email' })
    const password = useWatch({ control, name: 'password' })

    // Validate form in real-time
    const isFormValid = useMemo(() => {
        const result = loginSchema.safeParse({
            email: email || '',
            password: password || '',
        })
        return result.success
    }, [email, password])

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true)
        setFormError('')

        try {
            // Login via shared package (stores tokens in localStorage)
            await login({
                email: data.email,
                password: data.password,
            })

            // Also set cookies for server-side middleware by calling our API route
            // This ensures both localStorage (client) and cookies (server) are in sync
            await fetch('/api/auth/[...nextauth]', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
                }),
                credentials: 'include',
            })

            router.push('/dashboard')
        } catch (error: any) {
            setFormError(
                'Unable to login. Please try again.'
            )
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Sign In</h1>
                    <p className="mt-2 text-gray-600">Welcome back to Financier</p>
                </div>

                <Card className="p-8">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {formError && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                                {formError}
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email address
                            </label>
                            <Input
                                {...register('email')}
                                type="email"
                                name="email"
                                autoComplete="email"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                                placeholder="Enter your email"
                                error={errors.email?.message as string}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <PasswordInput
                                {...register('password')}
                                name="password"
                                className="mt-1"
                                error={errors.password?.message as string}
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || !isFormValid}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed
                            hover:cursor-pointer"
                        >
                            {isLoading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </main>
    )
}

