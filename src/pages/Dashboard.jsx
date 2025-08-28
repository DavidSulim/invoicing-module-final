import React, { useState, useMemo } from 'react'
import StatsCards from '../widgets/StatsCards'
import InvoicesSection from './InvoicesSection'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <StatsCards />
      <InvoicesSection />
    </div>
  )
}
