import Link from 'next/link'
import { Card } from '@financier/shared'

export default function HomePage() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-white">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome to Financier
                    </h1>
                    <p className="mt-2 text-gray-600">
                        Manage your finances with ease
                    </p>
                </div>

                <Card className="p-8">
                    <div className="space-y-4">
                        <Link
                            href="/login"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Sign In
                        </Link>
                        <Link
                            href="/signup"
                            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Create Account
                        </Link>
                    </div>
                </Card>
            </div>
        </main>
    )
}

