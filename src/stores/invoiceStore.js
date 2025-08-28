import create from 'zustand'
import { persist } from 'zustand/middleware'

const sample = [
  { number: 'INV000101', client: 'ACME Corp', date: new Date().toISOString(), status: 'Paid', amount: 250.00 },
  { number: 'INV000102', client: 'Beta LLC', date: new Date().toISOString(), status: 'Unpaid', amount: 150.00 },
  { number: 'INV000103', client: 'Gamma SA', date: new Date().toISOString(), status: 'Paid', amount: 450.55 }
];

const useInvoiceStore = create(persist((set, get) => ({
  invoices: sample,
  addInvoice: (inv) => set(state => ({ invoices: [inv, ...state.invoices] })),
  clear: () => set({ invoices: [] })
}), { name: 'invoices-storage-updated' }));

export default useInvoiceStore;
