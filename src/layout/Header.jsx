import React from 'react'
import { FiBell, FiSearch, FiUser } from 'react-icons/fi'

export default function Header() {
  return (
    <header className="bg-white shadow-sm p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 rounded bg-slate-100">☰</button>
        <div className="relative">
          <input placeholder="Buscar facturas..." className="pl-10 pr-4 py-2 rounded-lg border w-80" />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><FiSearch /></span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-slate-100"><FiBell /></button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center">DS</div>
          <div className="text-sm">
            <div className="font-medium">David Sulim</div>
            <div className="text-xs text-slate-400">Developer</div>
          </div>
        </div>
      </div>
    </header>
  )
}
