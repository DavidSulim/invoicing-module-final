import React from 'react'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          <Dashboard />
        </main>
      </div>
    </div>
  )
}
