"use client"
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { validateInvoice } from '@/lib/api'
import { FeatureGate } from '@/components/FeatureGate'
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Download,
  Eye,
  Search,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function InvoiceCompliance() {
  const [form, setForm] = useState({ invoiceNo: '', gstin: '', amount: '', date: '', taxPercent: '18', vendorScore: '50' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<null | { gstinValid: boolean; taxAmount: number; compliance: string }>(null)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  
  const [invoiceHistory] = useState([
    { id: 'INV-001', fileName: 'invoice_001.pdf', date: '2024-01-15', amount: 15000, status: 'valid', gstValid: true, issues: [] },
    { id: 'INV-002', fileName: 'invoice_002.pdf', date: '2024-01-14', amount: 8500, status: 'invalid', gstValid: false, issues: ['Invalid GSTIN', 'Tax calculation error'] },
    { id: 'INV-003', fileName: 'invoice_003.pdf', date: '2024-01-13', amount: 12000, status: 'valid', gstValid: true, issues: [] },
    { id: 'INV-004', fileName: 'invoice_004.pdf', date: '2024-01-12', amount: 25000, status: 'warning', gstValid: true, issues: ['Minor format issues'] },
    { id: 'INV-005', fileName: 'invoice_005.pdf', date: '2024-01-11', amount: 9800, status: 'valid', gstValid: true, issues: [] },
  ])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files)
      setUploadedFiles(prev => [...prev, ...files])
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles(prev => [...prev, ...files])
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const filteredHistory = invoiceHistory.filter(invoice =>
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.fileName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  async function onValidate() {
    setLoading(true)
    try {
      const res = await validateInvoice({
        invoiceNo: form.invoiceNo,
        gstin: form.gstin,
        amount: Number(form.amount || 0),
        date: form.date,
        taxPercent: Number(form.taxPercent || 0),
        vendorScore: Number(form.vendorScore || 0),
      })
      setResult(res)
    } catch (error) {
      console.error('Validation failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = form.invoiceNo && form.gstin && form.amount && form.date

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delayChildren: 0.1, staggerChildren: 0.1 } } }
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 12 } } }

  return (
    <FeatureGate feature="invoiceValidation">
      <motion.div className="space-y-8" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Invoice Validation</h1>
          <p className="text-gray-600 dark:text-gray-400">Upload invoices, validate compliance, and track validation history.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Invoices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Drag and drop your invoice files here</p>
                  <p className="text-sm text-gray-500 mb-4">or</p>
                  <Button variant="outline" onClick={() => document.getElementById('file-upload')?.click()}>
                    Choose Files
                  </Button>
                  <input id="file-upload" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFileSelect} />
                  <p className="text-xs text-gray-500 mt-2">Supports PDF, JPG, PNG files up to 10MB</p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">Uploaded Files</h4>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-blue-500" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{file.name}</p>
                            <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeFile(index)}>
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button className="w-full mt-4" disabled={loading}>{loading ? 'Processing...' : `Validate ${uploadedFiles.length} File${uploadedFiles.length > 1 ? 's' : ''}`}</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Manual Invoice Entry</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'invoiceNo', label: 'Invoice Number', type: 'text', placeholder: 'INV-123', required: true },
                  { key: 'gstin', label: 'GSTIN', type: 'text', placeholder: '27ABCDE1234F1Z5', required: true },
                  { key: 'amount', label: 'Amount (₹)', type: 'number', placeholder: '1000', required: true },
                  { key: 'date', label: 'Invoice Date', type: 'date', placeholder: '', required: true },
                  { key: 'taxPercent', label: 'Tax Percentage', type: 'number', placeholder: '18', required: false },
                  { key: 'vendorScore', label: 'Vendor Risk Score', type: 'number', placeholder: '50', required: false },
                ].map((field: any) => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    <Input
                      type={field.type}
                      value={(form as any)[field.key]}
                      placeholder={field.placeholder}
                      onChange={e => setForm(s => ({ ...s, [field.key]: e.target.value }))}
                      className={focusedField === field.key ? 'ring-2 ring-blue-500' : ''}
                      onFocus={() => setFocusedField(field.key)}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                ))}
                <div className="flex gap-2 pt-4">
                  <Button onClick={onValidate} disabled={loading || !isFormValid} className="flex-1">
                    {loading ? 'Validating...' : 'Validate Invoice'}
                  </Button>
                  <Button variant="outline" onClick={() => { setForm({ invoiceNo: '', gstin: '', amount: '', date: '', taxPercent: '18', vendorScore: '50' }); setResult(null) }}>Clear</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Validation Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-2 ${
                        result.gstinValid ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {result.gstinValid ? <CheckCircle className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                      </div>
                      <p className="font-medium">GSTIN Status</p>
                      <p className={`text-sm ${result.gstinValid ? 'text-green-600' : 'text-red-600'}`}>{result.gstinValid ? 'Valid' : 'Invalid'}</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-2">₹</div>
                      <p className="font-medium">Tax Amount</p>
                      <p className="text-sm text-blue-600">₹{result.taxAmount.toFixed(2)}</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-2 ${
                        result.compliance === 'Compliant' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                      }`}>
                        {result.compliance === 'Compliant' ? <CheckCircle className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />}
                      </div>
                      <p className="font-medium">Compliance</p>
                      <p className={`text-sm ${result.compliance === 'Compliant' ? 'text-green-600' : 'text-orange-600'}`}>{result.compliance}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Validations</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search invoices..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 w-64" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Invoice ID</th>
                      <th className="text-left p-2">File Name</th>
                      <th className="text-left p-2">Date</th>
                      <th className="text-left p-2">Amount</th>
                      <th className="text-left p-2">Status</th>
                      <th className="text-left p-2">GST</th>
                      <th className="text-left p-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((invoice) => (
                      <tr key={invoice.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-2 font-medium">{invoice.id}</td>
                        <td className="p-2">{invoice.fileName}</td>
                        <td className="p-2">{invoice.date}</td>
                        <td className="p-2">₹{invoice.amount.toLocaleString()}</td>
                        <td className="p-2">
                          <Badge 
                            variant={
                              invoice.status === 'valid' ? 'success' : 
                              invoice.status === 'invalid' ? 'danger' : 'warning'
                            }
                          >
                            {invoice.status}
                          </Badge>
                        </td>
                        <td className="p-2">
                          {invoice.gstValid ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
                        </td>
                        <td className="p-2">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </FeatureGate>
  )
}


