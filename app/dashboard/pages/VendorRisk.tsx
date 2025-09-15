"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { vendorRisk } from '@/lib/api'
import { FeatureGate } from '@/components/FeatureGate'
import { usePlan } from '@/lib/userfront/PlanProvider'
import { isFeatureEnabled } from '@/lib/userfront/plan'
import { Shield, AlertTriangle, CheckCircle, XCircle, Search, Download, Plus, Eye, Edit, MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function VendorRisk() {
  const [form, setForm] = useState({ name: '', gstin: '', location: '' })
  const [res, setRes] = useState<null | { score: number; badge: 'Green' | 'Yellow' | 'Red' }>(null)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const { plan } = usePlan()
  const extended = isFeatureEnabled(plan, 'vendorRiskExtended')

  const [vendors] = useState([
    { id: 1, name: 'Acme Corporation Pvt Ltd', gstin: '27ABCDE1234F1Z5', riskScore: 85, status: 'Active', lastInvoice: '2024-01-15', totalAmount: 250000, riskLevel: 'Low', riskTrend: 'up' },
    { id: 2, name: 'Beta Industries Ltd', gstin: '29XYZPQ7890R1S2', riskScore: 65, status: 'Active', lastInvoice: '2024-01-12', totalAmount: 180000, riskLevel: 'Medium', riskTrend: 'down' },
    { id: 3, name: 'Gamma Tech Solutions', gstin: '33MNOPQ3456T7U8', riskScore: 45, status: 'Under Review', lastInvoice: '2024-01-10', totalAmount: 95000, riskLevel: 'High', riskTrend: 'down' },
    { id: 4, name: 'Delta Manufacturing Co', gstin: '19DEFGH9012V3W4', riskScore: 90, status: 'Active', lastInvoice: '2024-01-14', totalAmount: 320000, riskLevel: 'Low', riskTrend: 'up' },
    { id: 5, name: 'Epsilon Services Pvt Ltd', gstin: '22IJKLM5678X9Y0', riskScore: 55, status: 'Inactive', lastInvoice: '2023-12-28', totalAmount: 75000, riskLevel: 'Medium', riskTrend: 'down' },
  ])

  async function onCalc() {
    setLoading(true)
    try {
      const result = await vendorRisk(form)
      setRes(result)
    } catch (error) {
      console.error('Risk calculation failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-50 border-green-200'
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'High': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'Low': return <CheckCircle className="h-4 w-4" />
      case 'Medium': return <AlertTriangle className="h-4 w-4" />
      case 'High': return <XCircle className="h-4 w-4" />
      default: return <Shield className="h-4 w-4" />
    }
  }

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) || vendor.gstin.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || vendor.riskLevel.toLowerCase() === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <FeatureGate feature="vendorRiskBasic">
      <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Vendor Risk Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Assess vendor risk scores, monitor compliance, and track vendor relationships.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" />New Vendor Risk Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Vendor Name</label>
                <Input value={form.name} onChange={(e) => setForm(s => ({ ...s, name: e.target.value }))} placeholder="Acme Corporation Pvt Ltd" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">GSTIN</label>
                <Input value={form.gstin} onChange={(e) => setForm(s => ({ ...s, gstin: e.target.value }))} placeholder="27ABCDE1234F1Z5" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location</label>
                <Input value={form.location} onChange={(e) => setForm(s => ({ ...s, location: e.target.value }))} placeholder="Mumbai, Maharashtra" />
              </div>
            </div>
            <div className="mt-6">
              <Button onClick={onCalc} disabled={loading || !form.name || !form.gstin} className="w-full md:w-auto">
                {loading ? (<><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>Calculating Risk...</>) : (<><Shield className="h-4 w-4 mr-2" />Calculate Risk Score</>)}
              </Button>
            </div>
          </CardContent>
        </Card>

        <AnimatePresence>
          {res && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {res.badge === 'Green' ? (<CheckCircle className="h-5 w-5 text-green-500" />) : res.badge === 'Yellow' ? (<AlertTriangle className="h-5 w-5 text-yellow-500" />) : (<XCircle className="h-5 w-5 text-red-500" />)}
                    Risk Assessment Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center"><div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{res.score}/100</div><p className="text-sm text-gray-600 dark:text-gray-400">Risk Score</p></div>
                    <div className="text-center"><Badge variant={res.badge === 'Green' ? 'success' : res.badge === 'Yellow' ? 'warning' : 'danger'} className="text-sm mb-2">{res.badge} Risk</Badge><p className="text-sm text-gray-600 dark:text-gray-400">Risk Level</p></div>
                    <div className="text-center"><div className="text-sm text-gray-900 dark:text-white mb-2">{extended ? 'Extended Analysis' : 'Basic Analysis'}</div><p className="text-xs text-gray-600 dark:text-gray-400">{extended ? 'GST filings, sanctions, credit score' : 'GSTIN format and basic heuristics'}</p></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Vendor Portfolio</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" /><Input placeholder="Search vendors..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 w-64" /></div>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md text-sm">
                  <option value="all">All Risk Levels</option>
                  <option value="low">Low Risk</option>
                  <option value="medium">Medium Risk</option>
                  <option value="high">High Risk</option>
                </select>
                <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export Report</Button>
                <Button size="sm"><Plus className="h-4 w-4 mr-2" />Add Vendor</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Vendor Name</th>
                    <th className="text-left p-3">GSTIN</th>
                    <th className="text-left p-3">Risk Score</th>
                    <th className="text-left p-3">Risk Level</th>
                    <th className="text-left p-3">Last Invoice</th>
                    <th className="text-left p-3">Total Amount</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVendors.map((vendor) => (
                    <tr key={vendor.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="p-3"><div className="font-medium text-gray-900 dark:text-white">{vendor.name}</div></td>
                      <td className="p-3 font-mono text-sm">{vendor.gstin}</td>
                      <td className="p-3"><div className="flex items-center gap-2"><span className="font-semibold">{vendor.riskScore}</span>{vendor.riskTrend === 'up' ? (<TrendingUp className="h-4 w-4 text-green-500" />) : (<TrendingDown className="h-4 w-4 text-red-500" />)}</div></td>
                      <td className="p-3"><div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${getRiskColor(vendor.riskLevel)}`}>{getRiskIcon(vendor.riskLevel)}{vendor.riskLevel}</div></td>
                      <td className="p-3 text-sm">{vendor.lastInvoice}</td>
                      <td className="p-3 text-sm">₹{vendor.totalAmount.toLocaleString()}</td>
                      <td className="p-3"><Badge variant={vendor.status === 'Active' ? 'success' : vendor.status === 'Under Review' ? 'warning' : 'secondary'}>{vendor.status}</Badge></td>
                      <td className="p-3"><div className="flex items-center gap-1"><Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button><Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredVendors.length === 0 && (
              <div className="text-center py-8">
                <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No vendors found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </FeatureGate>
  )
}


