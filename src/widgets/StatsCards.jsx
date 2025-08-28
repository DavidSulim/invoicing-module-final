import React from 'react'
import { motion } from 'framer-motion'

const cards = [
  { title: 'Facturas', value: 128, hint: 'Total' },
  { title: 'Pendientes', value: 12, hint: 'Unpaid' },
  { title: 'Ingresos (mes)', value: '$24,120', hint: 'USD' }
]

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((c, i) => (
        <motion.div key={c.title} whileHover={{ scale: 1.03 }} className="card-glass p-6 rounded-2xl shadow">
          <div className="text-sm text-slate-500">{c.hint}</div>
          <div className="flex items-center justify-between mt-2">
            <div>
              <div className="text-lg font-semibold text-slate-800">{c.title}</div>
              <div className="text-2xl font-bold text-indigo-600">{c.value}</div>
            </div>
            <div className="text-3xl text-slate-300">📄</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
