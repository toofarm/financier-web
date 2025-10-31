'use client'

import { useRequireAuth, useAuth } from '@/lib/auth'
import { Card } from '@financier/shared'

export default function DashboardPage() {
    const { isAuthenticated, isLoading } = useRequireAuth()
    const { user, logout } = useAuth()

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return null
    }

    return (
        <main className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-semibold text-gray-900">Financier</h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-700">
                                Welcome, {user?.first_name || user?.username || user?.email || 'User'}
                            </span>
                            <button
                                onClick={logout}
                                className="text-sm text-gray-500 hover:text-gray-700"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Total Balance</h3>
                            <p className="text-3xl font-bold text-green-600">$0.00</p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Monthly Income</h3>
                            <p className="text-3xl font-bold text-blue-600">$0.00</p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Monthly Expenses</h3>
                            <p className="text-3xl font-bold text-red-600">$0.00</p>
                        </Card>
                    </div>

                    <div className="mt-8">
                        <Card className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Transactions</h3>
                            <p className="text-gray-500">No transactions yet. Start by adding your first transaction!</p>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    )
}

