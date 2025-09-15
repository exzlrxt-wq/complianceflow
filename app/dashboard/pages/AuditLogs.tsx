"use client"
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FeatureGate } from '@/components/FeatureGate'
import { PLAN_LOG_RETENTION_DAYS } from '@/lib/userfront/plan'
import { usePlan } from '@/lib/userfront/PlanProvider'
import { Activity, Search, Filter, Download, Clock, User, FileText, CheckCircle, XCircle, AlertTriangle, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function AuditLogs() {
  const { plan } = usePlan()
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('all')
  const [userFilter, setUserFilter] = useState('all')
  const [page, setPage] = useState(1)
  const pageSize = 10
  const [data, setData] = useState<{ items: any[]; total: number }>({ items: [], total: 0 })

  const [auditLogs] = useState([
    { id: 1, timestamp: '2024-01-15 14:30:25', user: 'John Doe', userEmail: 'john@company.com', action: 'Invoice Validation', details: 'Validated invoice INV-001 for vendor Acme Corp', resource: 'INV-001', ipAddress: '192.168.1.100', status: 'Success', metadata: { invoiceAmount: 15000, gstin: '27ABCDE1234F1Z5' } },
    { id: 2, timestamp: '2024-01-15 14:15:12', user: 'Jane Smith', userEmail: 'jane@company.com', action: 'GST Verification', details: 'Verified GSTIN 29XYZPQ7890R1S2 for bulk upload', resource: '29XYZPQ7890R1S2', ipAddress: '192.168.1.105', status: 'Success', metadata: { batchSize: 25, validCount: 23 } },
    { id: 3, timestamp: '2024-01-15 13:45:30', user: 'Mike Johnson', userEmail: 'mike@company.com', action: 'Vendor Risk Assessment', details: 'Calculated risk score for Beta Industries Ltd', resource: 'VENDOR-002', ipAddress: '192.168.1.110', status: 'Warning', metadata: { riskScore: 65, riskLevel: 'Medium' } },
    { id: 4, timestamp: '2024-01-15 13:20:15', user: 'Sarah Wilson', userEmail: 'sarah@company.com', action: 'User Access', details: 'Added new user to RBAC system', resource: 'USER-005', ipAddress: '192.168.1.115', status: 'Success', metadata: { role: 'Viewer', permissions: ['read'] } },
    { id: 5, timestamp: '2024-01-15 12:55:45', user: 'John Doe', userEmail: 'john@company.com', action: 'System Alert', details: 'Failed to process invoice due to invalid GSTIN format', resource: 'INV-005', ipAddress: '192.168.1.100', status: 'Error', metadata: { errorCode: 'INVALID_GSTIN', gstin: 'INVALID123' } },
    { id: 6, timestamp: '2024-01-15 12:30:20', user: 'Admin', userEmail: 'admin@company.com', action: 'Workflow Execution', details: 'Automated compliance check workflow completed', resource: 'WORKFLOW-001', ipAddress: '192.168.1.1', status: 'Success', metadata: { processedItems: 150, duration: '2m 35s' } },
  ])

  useEffect(() => {
    const filteredLogs = auditLogs.filter(log => {
      const matchesSearch = search === '' || log.details.toLowerCase().includes(search.toLowerCase()) || log.user.toLowerCase().includes(search.toLowerCase()) || log.resource.toLowerCase().includes(search.toLowerCase())
      const matchesAction = actionFilter === 'all' || log.action === actionFilter
      const matchesUser = userFilter === 'all' || log.user === userFilter
      return matchesSearch && matchesAction && matchesUser
    })
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    setData({ items: filteredLogs.slice(startIndex, endIndex), total: filteredLogs.length })
  }, [search, actionFilter, userFilter, page, auditLogs])

  const totalPages = useMemo(() => Math.ceil(data.total / pageSize), [data.total])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Success': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'Warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'Error': return <XCircle className="h-4 w-4 text-red-500" />
      default: return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Success': return 'success'
      case 'Warning': return 'warning'
      case 'Error': return 'danger'
      default: return 'secondary'
    }
  }

  const uniqueActions = [...new Set(auditLogs.map(log => log.action))]
  const uniqueUsers = [...new Set(auditLogs.map(log => log.user))]

  return (
    <FeatureGate feature="auditLogs">
      <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Audit Logs</h1>
            <p className="text-gray-600 dark:text-gray-400">Track all system activities and user actions with detailed timeline.</p>
          </div>
          <Badge variant="secondary" className="text-sm">{PLAN_LOG_RETENTION_DAYS[plan]}-day retention</Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Filter className="h-5 w-5" />Filters & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search Activities</label>
                <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" /><Input value={search} onChange={(e) => {setSearch(e.target.value); setPage(1)}} placeholder="Search logs..." className="pl-10" /></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Action Type</label>
                <select value={actionFilter} onChange={(e) => {setActionFilter(e.target.value); setPage(1)}} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                  <option value="all">All Actions</option>
                  {uniqueActions.map(action => (<option key={action} value={action}>{action}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">User</label>
                <select value={userFilter} onChange={(e) => {setUserFilter(e.target.value); setPage(1)}} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                  <option value="all">All Users</option>
                  {uniqueUsers.map(user => (<option key={user} value={user}>{user}</option>))}
                </select>
              </div>
              <div className="flex items-end">
                <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Export Logs</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Activity className="h-5 w-5" />Activity Timeline</CardTitle>
              <div className="text-sm text-gray-600 dark:text-gray-400">Showing {data.items.length} of {data.total} activities</div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.items.map((log, index) => (
                <motion.div key={log.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="flex items-start gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex-shrink-0">{getStatusIcon(log.status)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900 dark:text-white">{log.action}</h4>
                        <Badge variant={getStatusColor(log.status) as any} className="text-xs">{log.status}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500"><Clock className="h-4 w-4" />{log.timestamp}</div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{log.details}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1"><User className="h-3 w-3" />{log.user} ({log.userEmail})</div>
                      <div className="flex items-center gap-1"><FileText className="h-3 w-3" />Resource: {log.resource}</div>
                      <div className="flex items-center gap-1"><span className="text-gray-400">IP:</span>{log.ipAddress}</div>
                    </div>
                    {log.metadata && (<div className="mt-2 p-2 bg-gray-50 dark:bg-gray-800 rounded text-xs"><strong>Additional Info:</strong> {JSON.stringify(log.metadata)}</div>)}
                  </div>
                  <div className="flex-shrink-0"><Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button></div>
                </motion.div>
              ))}
            </div>
            {data.items.length === 0 && (
              <div className="text-center py-12"><Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" /><p className="text-gray-600 dark:text-gray-400">No audit logs found matching your criteria.</p></div>
            )}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <div className="text-sm text-gray-600 dark:text-gray-400">Page {page} of {totalPages}</div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}><ChevronLeft className="h-4 w-4" />Previous</Button>
                  <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next<ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </FeatureGate>
  )
}


