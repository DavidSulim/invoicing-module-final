import React, { useState, useMemo } from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import useInvoiceStore from '../stores/invoiceStore'
import InvoiceFormModal from '../components/InvoiceFormModal'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { motion } from 'framer-motion'

export default function InvoicesSection() {
  const invoices = useInvoiceStore(s => s.invoices)
  const addInvoice = useInvoiceStore(s => s.addInvoice)
  const clear = useInvoiceStore(s => s.clear)
  const [showModal, setShowModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateRange, setDateRange] = useState([null, null])
  const [startDate, endDate] = dateRange

  const columns = useMemo(() => [
    { headerName: 'Invoice #', field: 'number', sortable: true, filter: true, minWidth: 140 },
    { headerName: 'Client', field: 'client', sortable: true, filter: true, flex:1 },
    { headerName: 'Date', field: 'date', sortable: true, filter: true, valueFormatter: params => new Date(params.value).toLocaleDateString(), minWidth: 120 },
    { headerName: 'Status', field: 'status', sortable: true, filter: true, minWidth: 120 },
    { headerName: 'Amount (USD)', field: 'amount', sortable: true, filter: true, minWidth: 140, valueFormatter: params => Number(params.value).toFixed(2) }
  ], [])

  const filtered = invoices.filter(inv => {
    if (statusFilter !== 'all' && inv.status !== statusFilter) return false
    if (startDate && endDate) {
      const d = new Date(inv.date)
      if (d < startDate || d > endDate) return false
    }
    return true
  })

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <select className="p-2 border rounded" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
          </select>
          <DatePicker selectsRange startDate={startDate} endDate={endDate} onChange={d=>setDateRange(d)} isClearable className="p-2 border rounded" />
        </div>
        <div className="flex items-center gap-3">
          <button className="px-3 py-2 rounded border" onClick={()=>clear()}>Clear</button>
          <motion.button whileTap={{ scale: 0.98 }} className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={()=>setShowModal(true)}>New Invoice</motion.button>
        </div>
      </div>

      <div className="ag-theme-alpine" style={{ height: 420 }}>
        <AgGridReact rowData={filtered} columnDefs={columns} defaultColDef={{ resizable: true, sortable: true }} />
      </div>

      <InvoiceFormModal visible={showModal} onClose={()=>setShowModal(false)} onSave={(values)=>{ addInvoice(values); setShowModal(false)}} />
    </div>
  )
}
