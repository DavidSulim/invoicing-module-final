import React from 'react'
import { FiPieChart, FiFileText } from 'react-icons/fi'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-screen border-r p-6 hidden md:block">
      <div className="mb-8">
        <div className="text-2xl font-bold text-slate-800">CustomsCity</div>
        <div className="text-sm text-slate-500">Accounting Dept.</div>
      </div>
      <nav className="space-y-2">
        <a className="flex items-center gap-3 p-3 rounded-md text-slate-700 hover:bg-slate-100" href="#">
          <FiPieChart /> <span>Dashboard</span>
        </a>
        <a className="flex items-center gap-3 p-3 rounded-md text-slate-700 hover:bg-slate-100" href="#">
          <FiFileText /> <span>Invoices</span>
        </a>
      </nav>
      <div className="mt-8 text-xs text-slate-400">Made with care — UI demo</div>
    </aside>
  )
}
