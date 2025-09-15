"use client"
import { useState } from 'react'
import { createWorkflow } from '@/lib/api'
import { FeatureGate } from '@/components/FeatureGate'
import { Workflow as WorkflowIcon, Play, Pause, Stop, Plus, Settings, BarChart3, Clock, CheckCircle, XCircle, AlertCircle, Eye, Edit, Copy, Trash2, Search, Download, Mail, FileText, Database, Zap } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'

export default function WorkflowsPro() {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [workflows, setWorkflows] = useState([
    { id: 'wf_1001', name: 'Invoice Validation Pipeline', description: 'Automated invoice validation with GST verification', status: 'Active', lastRun: '2024-01-15 14:30:25', executions: 247, successRate: 94.5, avgDuration: '2m 15s', trigger: 'Email Attachment', icon: FileText, category: 'Compliance' },
    { id: 'wf_1002', name: 'Vendor Risk Monitor', description: 'Daily risk assessment for all active vendors', status: 'Active', lastRun: '2024-01-15 12:00:00', executions: 89, successRate: 100, avgDuration: '5m 30s', trigger: 'Schedule', icon: WorkflowIcon, category: 'Risk Management' },
    { id: 'wf_1003', name: 'GST Bulk Verification', description: 'Process bulk GSTIN verification from CSV uploads', status: 'Paused', lastRun: '2024-01-14 16:45:12', executions: 156, successRate: 87.2, avgDuration: '8m 45s', trigger: 'File Upload', icon: Database, category: 'Data Processing' },
    { id: 'wf_1004', name: 'Compliance Alert System', description: 'Send alerts for compliance failures and issues', status: 'Active', lastRun: '2024-01-15 15:20:30', executions: 342, successRate: 99.1, avgDuration: '30s', trigger: 'Event', icon: AlertCircle, category: 'Monitoring' },
    { id: 'wf_1005', name: 'Weekly Report Generator', description: 'Generate and email weekly compliance reports', status: 'Active', lastRun: '2024-01-14 09:00:00', executions: 12, successRate: 100, avgDuration: '3m 20s', trigger: 'Schedule', icon: BarChart3, category: 'Reporting' },
    { id: 'wf_1006', name: 'ERP Data Sync', description: 'Sync invoice data with external ERP system', status: 'Error', lastRun: '2024-01-15 11:30:00', executions: 78, successRate: 76.9, avgDuration: '4m 15s', trigger: 'API Call', icon: Zap, category: 'Integration' },
  ])

  const templates = [
    { name: 'Invoice Email Processing', description: 'Automatically process invoices from email attachments', icon: Mail, category: 'Email Automation' },
    { name: 'CSV Data Validation', description: 'Validate and process CSV uploads with compliance checks', icon: FileText, category: 'Data Processing' },
    { name: 'ERP Integration', description: 'Connect with external ERP systems for data sync', icon: Database, category: 'System Integration' },
    { name: 'Compliance Monitoring', description: 'Monitor compliance status and send automated alerts', icon: AlertCircle, category: 'Monitoring' },
    { name: 'Scheduled Reports', description: 'Generate and distribute reports on a schedule', icon: BarChart3, category: 'Reporting' },
    { name: 'Risk Assessment', description: 'Automated vendor risk scoring and monitoring', icon: WorkflowIcon, category: 'Risk Management' },
  ]

  async function addWorkflow(template: any) {
    try {
      const res = await createWorkflow(template.name)
      const newWorkflow = { id: res.id || `wf_${Date.now()}`, name: template.name, description: template.description, status: 'Active', lastRun: new Date().toISOString().slice(0,19).replace('T',' '), executions: 0, successRate: 100, avgDuration: '0s', trigger: 'Manual', icon: template.icon, category: template.category }
      setWorkflows(prev => [newWorkflow, ...prev])
      setOpen(false)
    } catch (e) {
      console.error('Failed to create workflow:', e)
    }
  }

  const toggleWorkflowStatus = (id: string) => { setWorkflows(prev => prev.map(wf => wf.id === id ? { ...wf, status: wf.status === 'Active' ? 'Paused' : 'Active' } : wf)) }
  const getStatusColor = (status: string) => status === 'Active' ? 'success' : status === 'Paused' ? 'warning' : status === 'Error' ? 'danger' : 'secondary'
  const getStatusIcon = (status: string) => status === 'Active' ? <CheckCircle className="h-4 w-4" /> : status === 'Paused' ? <Pause className="h-4 w-4" /> : status === 'Error' ? <XCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />

  const filteredWorkflows = workflows.filter(wf => (wf.name.toLowerCase().includes(searchTerm.toLowerCase()) || wf.description.toLowerCase().includes(searchTerm.toLowerCase())) && (statusFilter === 'all' || wf.status.toLowerCase() === statusFilter))

  return (
    <FeatureGate feature="basicConnectors">
      <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Workflows</h1>
            <p className="text-gray-600 dark:text-gray-400">Automate business processes and manage workflow executions.</p>
          </div>
          <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-2" />Create Workflow</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Total Workflows</p><p className="text-2xl font-bold text-gray-900 dark:text-white">{workflows.length}</p></div><WorkflowIcon className="h-8 w-8 text-blue-500" /></div></CardContent></Card>
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Active</p><p className="text-2xl font-bold text-green-600">{workflows.filter(w => w.status === 'Active').length}</p></div><Play className="h-8 w-8 text-green-500" /></div></CardContent></Card>
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Total Executions</p><p className="text-2xl font-bold text-gray-900 dark:text-white">{workflows.reduce((s,w)=>s+w.executions,0).toLocaleString()}</p></div><BarChart3 className="h-8 w-8 text-purple-500" /></div></CardContent></Card>
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Avg Success Rate</p><p className="text-2xl font-bold text-blue-600">{(workflows.reduce((s,w)=>s+w.successRate,0)/workflows.length).toFixed(1)}%</p></div><CheckCircle className="h-8 w-8 text-green-500" /></div></CardContent></Card>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex-1"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><Input placeholder="Search workflows..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" /></div></div>
              <select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md text-sm"><option value="all">All Status</option><option value="active">Active</option><option value="paused">Paused</option><option value="error">Error</option></select>
              <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4">
          {filteredWorkflows.map((workflow, index) => {
            const Icon = workflow.icon
            return (
              <motion.div key={workflow.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                <Card className="hover:shadow-md transition-shadow duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg"><Icon className="h-6 w-6 text-blue-600" /></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white">{workflow.name}</h3>
                            <Badge variant={getStatusColor(workflow.status) as any} className="text-xs"><span className="flex items-center gap-1">{getStatusIcon(workflow.status)}{workflow.status}</span></Badge>
                            <Badge variant="outline" className="text-xs">{workflow.category}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{workflow.description}</p>
                          <div className="grid grid-cols-4 gap-4 text-xs text-gray-500">
                            <div><span className="font-medium">Last Run:</span> {workflow.lastRun}</div>
                            <div><span className="font-medium">Executions:</span> {workflow.executions}</div>
                            <div><span className="font-medium">Success Rate:</span> {workflow.successRate}%</div>
                            <div><span className="font-medium">Avg Duration:</span> {workflow.avgDuration}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={() => toggleWorkflowStatus(workflow.id)}>{workflow.status === 'Active' ? (<Pause className="h-4 w-4" />) : (<Play className="h-4 w-4" />)}</Button>
                        <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="sm"><Settings className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {open && (
          <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto shadow-xl">
                <div className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Choose Workflow Template</div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {templates.map((template) => {
                    const Icon = template.icon
                    return (
                      <motion.button key={template.name} onClick={() => addWorkflow(template)} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg text-left hover:border-blue-500 hover:shadow-md transition-all duration-200" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded"><Icon className="h-5 w-5 text-blue-600" /></div>
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white text-sm">{template.name}</h3>
                            <Badge variant="outline" className="text-xs">{template.category}</Badge>
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{template.description}</p>
                      </motion.button>
                    )
                  })}
                </div>
                <div className="flex justify-end mt-6 gap-2">
                  <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                  <Button onClick={() => setOpen(false)}><Plus className="h-4 w-4 mr-2" />Build Custom Workflow</Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </FeatureGate>
  )
}


