"use client"
import { useMemo, useState } from 'react'
import { FeatureGate } from '@/components/FeatureGate'

type AlertSeverity = 'Info' | 'Warning' | 'Critical'
type AlertStatus = 'Unread' | 'Read'
type AlertType = 'Compliance' | 'System' | 'Billing' | 'Security'

type AlertItem = { id: string; title: string; description: string; severity: AlertSeverity; type: AlertType; status: AlertStatus; time: string; source: string; muted?: boolean }

export default function Alerts() {
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [query, setQuery] = useState('')
  const [severityFilter, setSeverityFilter] = useState<'All' | AlertSeverity>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | AlertStatus>('All')
  const [typeFilter, setTypeFilter] = useState<'All' | AlertType>('All')
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [alerts, setAlerts] = useState<AlertItem[]>([
    { id: 'a1', title: 'Invoice #INV-2411 failed validation', description: 'Missing GSTIN field and invalid date format', severity: 'Warning', type: 'Compliance', status: 'Unread', time: '5m ago', source: 'InvoiceCompliance' },
    { id: 'a2', title: 'API usage nearing monthly limit', description: 'You have used 85% of your monthly credits', severity: 'Info', type: 'Billing', status: 'Unread', time: '1h ago', source: 'System' },
    { id: 'a3', title: 'Suspicious vendor activity detected', description: 'Vendor VR-992 scored above risk threshold', severity: 'Critical', type: 'Security', status: 'Read', time: 'Yesterday', source: 'VendorRisk' },
  ])

  const filteredAlerts = useMemo(() => alerts.filter(a => (!query || a.title.toLowerCase().includes(query.toLowerCase()) || a.description.toLowerCase().includes(query.toLowerCase())) && (severityFilter==='All' || a.severity===severityFilter) && (statusFilter==='All' || a.status===statusFilter) && (typeFilter==='All' || a.type===typeFilter)), [alerts, query, severityFilter, statusFilter, typeFilter])
  const allSelected = useMemo(() => { const ids = filteredAlerts.map(a => a.id); return ids.length>0 && ids.every(id => selected[id]) }, [filteredAlerts, selected])
  function toggleSelectAll(){ if(allSelected){ const next = { ...selected }; filteredAlerts.forEach(a=>{ delete next[a.id] }); setSelected(next) } else { const next = { ...selected }; filteredAlerts.forEach(a=>{ next[a.id]=true }); setSelected(next) } }
  function bulkMarkRead(){ const ids = Object.keys(selected).filter(id=>selected[id]); if(!ids.length) return; setAlerts(prev=>prev.map(a=>ids.includes(a.id)?{...a,status:'Read'}:a)); setSelected({}) }
  function bulkMute(){ const ids = Object.keys(selected).filter(id=>selected[id]); if(!ids.length) return; setAlerts(prev=>prev.map(a=>ids.includes(a.id)?{...a,muted:true}:a)); setSelected({}) }
  function bulkDelete(){ const ids = Object.keys(selected).filter(id=>selected[id]); if(!ids.length) return; setAlerts(prev=>prev.filter(a=>!ids.includes(a.id))); setSelected({}) }

  return (
    <FeatureGate feature="emailAlertsBasic">
      <div className="space-y-6">
        <div className="card p-6">
          <div className="grid md:grid-cols-4 gap-3">
            <input className="w-full rounded-xl border px-3 py-2" placeholder="Search alerts..." value={query} onChange={e=>setQuery(e.target.value)} />
            <select className="w-full rounded-xl border px-3 py-2" value={severityFilter} onChange={e=>setSeverityFilter(e.target.value as any)}><option value="All">All severities</option><option>Info</option><option>Warning</option><option>Critical</option></select>
            <select className="w-full rounded-xl border px-3 py-2" value={statusFilter} onChange={e=>setStatusFilter(e.target.value as any)}><option value="All">All statuses</option><option>Unread</option><option>Read</option></select>
            <select className="w-full rounded-xl border px-3 py-2" value={typeFilter} onChange={e=>setTypeFilter(e.target.value as any)}><option value="All">All types</option><option>Compliance</option><option>System</option><option>Billing</option><option>Security</option></select>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <label className="flex items-center gap-2 text-gray-600"><input type="checkbox" checked={allSelected} onChange={toggleSelectAll} /><span className="text-sm">Select all</span></label>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={bulkMarkRead} className="px-3 py-2 rounded-xl border text-sm">Mark read</button>
              <button onClick={bulkMute} className="px-3 py-2 rounded-xl border text-sm">Mute</button>
              <button onClick={bulkDelete} className="px-3 py-2 rounded-xl border text-sm text-red-600 border-red-300">Delete</button>
            </div>
          </div>
          <div className="mt-4 divide-y">
            {filteredAlerts.length === 0 && (<div className="text-sm text-gray-500 py-8 text-center">No alerts match your filters.</div>)}
            {filteredAlerts.map(a => (
              <div key={a.id} className="py-4 flex items-start gap-3">
                <input type="checkbox" className="mt-1" checked={Boolean(selected[a.id])} onChange={e=>setSelected(prev=>({ ...prev, [a.id]: e.target.checked }))} />
                <div className="flex-1">
                  <div className="flex items-center gap-2"><span className={`text-xs px-2 py-0.5 rounded-full ${a.severity==='Critical'?'bg-red-100 text-red-700':a.severity==='Warning'?'bg-yellow-100 text-yellow-700':'bg-blue-100 text-blue-700'}`}>{a.severity}</span><span className="text-sm text-gray-600">{a.type}</span>{a.muted && <span className="text-xs text-gray-400">Muted</span>}{a.status==='Unread' && <span className="text-xs text-blue-600">• New</span>}</div>
                  <div className="mt-1 font-medium">{a.title}</div>
                  <div className="text-sm text-gray-600">{a.description}</div>
                  <div className="mt-1 text-xs text-gray-400">{a.source} • {a.time}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>setAlerts(prev=>prev.map(x=>x.id===a.id?{...x,status:'Read'}:x))} className="px-2 py-1 text-xs rounded-lg border">Mark read</button>
                  <button onClick={()=>setAlerts(prev=>prev.map(x=>x.id===a.id?{...x,muted:!x.muted}:x))} className="px-2 py-1 text-xs rounded-lg border">{a.muted?'Unmute':'Mute'}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card p-6 md:col-span-1"><div className="flex items-center justify-between"><div><div className="text-sm text-gray-600">Email alerts</div><div className="text-xs text-gray-400">Receive important updates via email</div></div><label className="inline-flex items-center gap-2"><input type="checkbox" checked={emailAlerts} onChange={e=>setEmailAlerts(e.target.checked)} /><span className="text-sm">Enabled</span></label></div></div>
          <div className="card p-6"><div className="text-sm text-gray-600">Webhook alerts</div><div className="mt-2 text-sm text-gray-400">🔒 Pro feature</div></div>
          <div className="card p-6"><div className="text-sm text-gray-600">Chat alerts</div><div className="mt-2 text-sm text-gray-400">🔒 Pro feature</div></div>
        </div>
        <div className="card p-6"><div className="flex items-center justify-between"><div><div className="text-sm text-gray-600">Rules</div><div className="text-xs text-gray-400">Create rules to route and prioritize alerts</div></div><div className="text-sm text-gray-400">🔒 Advanced rules require Pro</div></div></div>
      </div>
    </FeatureGate>
  )
}


