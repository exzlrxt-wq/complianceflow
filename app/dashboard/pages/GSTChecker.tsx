"use client"
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { checkGST } from '@/lib/api'
import { FeatureGate } from '@/components/FeatureGate'
import { Building, CheckCircle, XCircle, AlertCircle, Calculator, Upload, Download, Search, FileText } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function GSTChecker() {
  const [gstin, setGstin] = useState('')
  const [amount, setAmount] = useState('')
  const [res, setRes] = useState<null | { status: 'Active' | 'Cancelled' | 'Invalid'; companyName?: string; address?: string }>(null)
  const [loading, setLoading] = useState(false)
  const [taxCalculation, setTaxCalculation] = useState<null | { cgst: number; sgst: number; igst: number; total: number }>(null)
  const [bulkFile, setBulkFile] = useState<File | null>(null)
  const [bulkResults, setBulkResults] = useState<any[]>([])

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files && e.target.files[0]) { setBulkFile(e.target.files[0]) } }, [])

  async function onValidate() {
    if (!gstin) return
    setLoading(true)
    try {
      const result = await checkGST(gstin)
      setRes({ ...result, companyName: 'ABC Private Limited', address: 'Mumbai, Maharashtra' })
      if (amount) {
        const baseAmount = parseFloat(amount)
        const cgst = baseAmount * 0.09
        const sgst = baseAmount * 0.09
        const igst = baseAmount * 0.18
        const total = baseAmount + cgst + sgst
        setTaxCalculation({ cgst, sgst, igst, total })
      }
    } catch (e) {
      console.error(e)
    } finally { setLoading(false) }
  }

  const processBulkFile = async () => {
    if (!bulkFile) return
    setTimeout(() => {
      setBulkResults([
        { gstin: '27ABCDE1234F1Z5', status: 'Active', company: 'ABC Pvt Ltd' },
        { gstin: '29XYZPQ7890R1S2', status: 'Cancelled', company: 'XYZ Corp' },
        { gstin: '33INVALID123456', status: 'Invalid', company: 'Invalid GSTIN' },
      ])
    }, 1500)
  }

  const isValidGSTIN = (gst: string) => /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gst)

  return (
    <FeatureGate feature="gstChecker">
      <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">GST Checker</h1>
          <p className="text-gray-600 dark:text-gray-400">Verify GSTIN authenticity, check tax status, and calculate GST breakdown.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Building className="h-5 w-5" />GSTIN Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Enter GSTIN</label>
                <Input value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} placeholder="27ABCDE1234F1Z5" className={`${!isValidGSTIN(gstin) && gstin ? 'border-red-500' : ''}`} />
                {gstin && !isValidGSTIN(gstin) && (<p className="text-xs text-red-500 mt-1">Invalid GSTIN format</p>)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount for Tax Calculation (Optional)</label>
                <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="10000" />
              </div>
              <Button onClick={onValidate} disabled={loading || !gstin || !isValidGSTIN(gstin)} className="w-full">
                {loading ? (<><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>Verifying...</>) : (<><Search className="h-4 w-4 mr-2" />Verify GSTIN</>)}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5" />Bulk GSTIN Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Upload CSV File</label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Upload CSV file with GSTIN numbers</p>
                  <Button variant="outline" onClick={() => document.getElementById('bulk-upload')?.click()}>Choose File</Button>
                  <input id="bulk-upload" type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
                </div>
                {bulkFile && (
                  <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded flex items-center justify-between">
                    <div className="flex items-center gap-2"><FileText className="h-4 w-4" /><span className="text-sm">{bulkFile.name}</span></div>
                    <Button variant="ghost" size="sm" onClick={() => setBulkFile(null)}>×</Button>
                  </div>
                )}
              </div>
              <Button onClick={processBulkFile} disabled={!bulkFile} className="w-full">Process Bulk Verification</Button>
              <div className="text-center"><Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Download Sample CSV</Button></div>
            </CardContent>
          </Card>
        </div>

        <AnimatePresence>
          {res && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {res.status === 'Active' ? (<CheckCircle className="h-5 w-5 text-green-500" />) : res.status === 'Cancelled' ? (<XCircle className="h-5 w-5 text-red-500" />) : (<AlertCircle className="h-5 w-5 text-orange-500" />)}
                    GSTIN Verification Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">GSTIN</p><p className="font-mono text-lg">{gstin}</p></div>
                    <div className="space-y-2"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</p><Badge variant={res.status === 'Active' ? 'success' : res.status === 'Cancelled' ? 'danger' : 'warning'} className="text-sm">{res.status}</Badge></div>
                    <div className="space-y-2"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">Company</p><p className="text-sm">{res.companyName || 'N/A'}</p></div>
                  </div>
                  {res.address && (<div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"><p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Registered Address</p><p className="text-sm">{res.address}</p></div>)}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {taxCalculation && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Calculator className="h-5 w-5" />Tax Calculation Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 border rounded-lg"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">Base Amount</p><p className="text-xl font-bold text-blue-600">₹{parseFloat(amount).toLocaleString()}</p></div>
                    <div className="text-center p-4 border rounded-lg"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">CGST (9%)</p><p className="text-xl font-bold text-green-600">₹{taxCalculation.cgst.toLocaleString()}</p></div>
                    <div className="text-center p-4 border rounded-lg"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">SGST (9%)</p><p className="text-xl font-bold text-purple-600">₹{taxCalculation.sgst.toLocaleString()}</p></div>
                    <div className="text-center p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"><p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p><p className="text-xl font-bold text-gray-900 dark:text-white">₹{taxCalculation.total.toLocaleString()}</p></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {bulkResults.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Bulk Verification Results</CardTitle>
                    <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export Results</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b"><th className="text-left p-2">GSTIN</th><th className="text-left p-2">Company Name</th><th className="text-left p-2">Status</th></tr>
                      </thead>
                      <tbody>
                        {bulkResults.map((r, i) => (
                          <tr key={i} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td className="p-2 font-mono text-sm">{r.gstin}</td>
                            <td className="p-2">{r.company}</td>
                            <td className="p-2"><Badge variant={r.status === 'Active' ? 'success' : r.status === 'Cancelled' ? 'danger' : 'warning'}>{r.status}</Badge></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </FeatureGate>
  )
}


