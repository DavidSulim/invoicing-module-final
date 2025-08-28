import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import DatePicker from 'react-datepicker';
import { motion } from 'framer-motion';

const InvoiceSchema = Yup.object().shape({
  client: Yup.string().required('Required'),
  date: Yup.date().required('Required'),
  amount: Yup.number().moreThan(0, 'Must be > 0').required('Required'),
  status: Yup.string().oneOf(['Paid','Unpaid']).required('Required')
});

export default function InvoiceFormModal({ visible, onClose, onSave }) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 modal-backdrop" onClick={onClose} />
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white p-6 rounded shadow-lg w-full max-w-md z-10">
        <h3 className="text-lg font-semibold mb-4">New Invoice</h3>
        <Formik
          initialValues={{ client: '', date: new Date(), amount: '', status: 'Unpaid', number: 'INV'+Date.now().toString().slice(-6) }}
          validationSchema={InvoiceSchema}
          onSubmit={(values, { setSubmitting }) => {
            onSave({ ...values, date: values.date.toISOString() });
            setSubmitting(false);
          }}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-3">
              <div>
                <label className="block text-sm font-medium">Client Name</label>
                <Field name="client" className="w-full p-2 border rounded" />
                <div className="text-xs text-red-600"><ErrorMessage name="client" /></div>
              </div>
              <div>
                <label className="block text-sm font-medium">Date</label>
                <DatePicker selected={values.date} onChange={date => setFieldValue('date', date)} className="w-full p-2 border rounded" />
                <div className="text-xs text-red-600"><ErrorMessage name="date" /></div>
              </div>
              <div>
                <label className="block text-sm font-medium">Amount (USD)</label>
                <Field name="amount" type="number" step="0.01" className="w-full p-2 border rounded" />
                <div className="text-xs text-red-600"><ErrorMessage name="amount" /></div>
              </div>
              <div>
                <label className="block text-sm font-medium">Status</label>
                <Field as="select" name="status" className="w-full p-2 border rounded">
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                </Field>
                <div className="text-xs text-red-600"><ErrorMessage name="status" /></div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" className="px-3 py-1 border rounded" onClick={onClose}>Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={isSubmitting}>Save</button>
              </div>
            </Form>
          )}
        </Formik>
      </motion.div>
    </div>
  )
}
