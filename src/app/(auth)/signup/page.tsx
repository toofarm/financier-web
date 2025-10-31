'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Card, useAuth, Input, PasswordInput } from '@financier/shared'
import { signupSchema, SignupFormData } from './lib'

export default function SignupPage() {
    const [isLoading, setIsLoading] = useState(false)
    const [formError, setFormError] = useState('')
    const router = useRouter()
    const { register: registerUser } = useAuth()

    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<SignupFormData>({
        resolver: zodResolver(signupSchema),
        mode: 'onChange',
    })

    // Monitor form values for real-time validation
    const username = useWatch({ control, name: 'username' })
    const email = useWatch({ control, name: 'email' })
    const password = useWatch({ control, name: 'password' })
    const confirmPassword = useWatch({ control, name: 'confirmPassword' })
    const firstName = useWatch({ control, name: 'first_name' })
    const lastName = useWatch({ control, name: 'last_name' })

    // Validate form in real-time
    const isFormValid = useMemo(() => {
        const result = signupSchema.safeParse({
            username: username || '',
            email: email || '',
            password: password || '',
            confirmPassword: confirmPassword || '',
            first_name: firstName || undefined,
            last_name: lastName || undefined,
        })
        return result.success
    }, [username, email, password, confirmPassword, firstName, lastName])

    const onSubmit = async (data: SignupFormData) => {
        setIsLoading(true)
        setFormError('')

        try {
            await registerUser({
                username: data.username,
                email: data.email,
                password: data.password,
                password_confirm: data.confirmPassword,
                first_name: data.first_name,
                last_name: data.last_name,
            })
            router.push('/auth/login?message=Account created successfully')
        } catch (error: any) {
            const errorMessage = error?.response?.data?.detail ||
                error?.response?.data?.message ||
                Object.values(error?.response?.data || {}).flat().join(', ') ||
                error?.message ||
                'An error occurred. Please try again.'
            setFormError(errorMessage)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
                    <p className="mt-2 text-gray-600">Join Financier today</p>
                </div>

                <Card className="p-8">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {formError && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                                {formError}
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                                Username
                            </label>
                            <Input
                                {...register('username')}
                                type="text"
                                name="username"
                                autoComplete="username"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                                placeholder="Enter your username"
                                error={errors.username?.message as string}
                            />
                        </div>

                        <div>
                            <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">
                                First Name (Optional)
                            </label>
                            <Input
                                {...register('first_name')}
                                type="text"
                                name="first_name"
                                autoComplete="given-name"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                                placeholder="Enter your first name"
                                error={errors.first_name?.message as string}
                            />
                        </div>

                        <div>
                            <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">
                                Last Name (Optional)
                            </label>
                            <Input
                                {...register('last_name')}
                                type="text"
                                name="last_name"
                                autoComplete="family-name"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                                placeholder="Enter your last name"
                                error={errors.last_name?.message as string}
                            />
                        </div>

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
                                placeholder="Create a password"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                                Confirm Password
                            </label>
                            <PasswordInput
                                {...register('confirmPassword')}
                                name="confirmPassword"
                                className="mt-1"
                                error={errors.confirmPassword?.message as string}
                                placeholder="Confirm your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || !isFormValid}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed
                            hover:cursor-pointer"
                        >
                            {isLoading ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{' '}
                            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </main>
    )
}

