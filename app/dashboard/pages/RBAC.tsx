"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FeatureGate } from '@/components/FeatureGate'
import { Users, UserPlus, Shield, Mail, Edit, Trash2, Search, Crown, Eye, Settings, CheckCircle, XCircle, Clock, UserCheck } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

type Role = 'Viewer' | 'Manager' | 'Admin'
type UserStatus = 'Active' | 'Pending' | 'Suspended'

interface User { id: string; name: string; email: string; role: Role; status: UserStatus; lastActive: string; joinedDate: string; permissions: string[] }

export default function RBAC() {
  const [users, setUsers] = useState<User[]>([
    { id: 'u1', name: 'John Doe', email: 'john@company.com', role: 'Admin', status: 'Active', lastActive: '2024-01-15 14:30:25', joinedDate: '2023-06-15', permissions: ['all'] },
    { id: 'u2', name: 'Jane Smith', email: 'jane@company.com', role: 'Manager', status: 'Active', lastActive: '2024-01-15 13:45:12', joinedDate: '2023-08-22', permissions: ['invoice-validation', 'gst-checker', 'vendor-risk', 'audit-logs'] },
    { id: 'u3', name: 'Mike Johnson', email: 'mike@company.com', role: 'Viewer', status: 'Active', lastActive: '2024-01-15 11:20:30', joinedDate: '2023-11-10', permissions: ['invoice-validation', 'gst-checker'] },
  ])
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<Role>('Viewer')
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const rolePermissions: Record<Role, string[]> = {
    Admin: ['Invoice Validation', 'GST Checker', 'Vendor Risk', 'Audit Logs', 'Workflows', 'AI Summary', 'Users & Access', 'Alerts', 'Billing'],
    Manager: ['Invoice Validation', 'GST Checker', 'Vendor Risk', 'Audit Logs', 'Workflows', 'AI Summary', 'Alerts'],
    Viewer: ['Invoice Validation', 'GST Checker', 'Audit Logs (Read-only)'],
  }

  function addUser() {
    const newUser: User = { id: `u_${Date.now()}`, name, email, role, status: 'Pending', lastActive: 'Never', joinedDate: new Date().toISOString().slice(0, 10), permissions: rolePermissions[role] || [] }
    setUsers(prev => [...prev, newUser])
    setEmail(''); setName(''); setRole('Viewer'); setOpen(false)
  }

  const updateUserRole = (userId: string, newRole: Role) => { setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole, permissions: rolePermissions[newRole] || [] } : u)) }
  const updateUserStatus = (userId: string, newStatus: UserStatus) => { setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u)) }
  const removeUser = (userId: string) => { setUsers(prev => prev.filter(u => u.id !== userId)) }

  const getRoleColor = (role: Role) => role === 'Admin' ? 'text-purple-600 bg-purple-50 border-purple-200' : role === 'Manager' ? 'text-blue-600 bg-blue-50 border-blue-200' : 'text-gray-600 bg-gray-50 border-gray-200'
  const getStatusColor = (status: UserStatus) => status === 'Active' ? 'success' : status === 'Pending' ? 'warning' : 'danger'
  const getStatusIcon = (status: UserStatus) => status === 'Active' ? <CheckCircle className="h-4 w-4" /> : status === 'Pending' ? <Clock className="h-4 w-4" /> : <XCircle className="h-4 w-4" />
  const getRoleIcon = (role: Role) => role === 'Admin' ? <Crown className="h-4 w-4" /> : role === 'Manager' ? <UserCheck className="h-4 w-4" /> : <Eye className="h-4 w-4" />

  const filteredUsers = users.filter(u => (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())) && (roleFilter === 'all' || u.role === roleFilter) && (statusFilter === 'all' || u.status === statusFilter))

  return (
    <FeatureGate feature="rbac">
      <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Users & Access</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage user permissions and role-based access control.</p>
          </div>
          <Button onClick={() => setOpen(true)}><UserPlus className="h-4 w-4 mr-2" />Invite User</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Total Users</p><p className="text-2xl font-bold text-gray-900 dark:text-white">{users.length}</p></div><Users className="h-8 w-8 text-blue-500" /></div></CardContent></Card>
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Active Users</p><p className="text-2xl font-bold text-green-600">{users.filter(u=>u.status==='Active').length}</p></div><CheckCircle className="h-8 w-8 text-green-500" /></div></CardContent></Card>
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Pending Invites</p><p className="text-2xl font-bold text-yellow-600">{users.filter(u=>u.status==='Pending').length}</p></div><Clock className="h-8 w-8 text-yellow-500" /></div></CardContent></Card>
          <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm text-gray-600 dark:text-gray-400">Admins</p><p className="text-2xl font-bold text-purple-600">{users.filter(u=>u.role==='Admin').length}</p></div><Crown className="h-8 w-8 text-purple-500" /></div></CardContent></Card>
        </div>

        <Card><CardContent className="p-6"><div className="flex items-center gap-4"><div className="flex-1"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><Input placeholder="Search users..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} className="pl-10" /></div></div><select value={roleFilter} onChange={(e)=>setRoleFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md text-sm"><option value="all">All Roles</option><option value="Admin">Admin</option><option value="Manager">Manager</option><option value="Viewer">Viewer</option></select><select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md text-sm"><option value="all">All Status</option><option value="Active">Active</option><option value="Pending">Pending</option><option value="Suspended">Suspended</option></select></div></CardContent></Card>

        <Card>
          <CardHeader><CardTitle>Team Members</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="border-b"><th className="text-left p-3">User</th><th className="text-left p-3">Role</th><th className="text-left p-3">Status</th><th className="text-left p-3">Last Active</th><th className="text-left p-3">Joined</th><th className="text-left p-3">Actions</th></tr></thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="p-3"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">{user.name.split(' ').map(n => n[0]).join('')}</div><div><p className="font-medium text-gray-900 dark:text-white">{user.name}</p><p className="text-sm text-gray-500">{user.email}</p></div></div></td>
                      <td className="p-3"><div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${getRoleColor(user.role)}`}>{getRoleIcon(user.role)}{user.role}</div></td>
                      <td className="p-3"><Badge variant={getStatusColor(user.status) as any} className="text-xs"><span className="flex items-center gap-1">{getStatusIcon(user.status)}{user.status}</span></Badge></td>
                      <td className="p-3 text-sm text-gray-600 dark:text-gray-400">{user.lastActive}</td>
                      <td className="p-3 text-sm text-gray-600 dark:text-gray-400">{user.joinedDate}</td>
                      <td className="p-3"><div className="flex items-center gap-2"><select value={user.role} onChange={(e)=>updateUserRole(user.id, e.target.value as Role)} className="px-2 py-1 border border-gray-300 rounded text-xs"><option value="Admin">Admin</option><option value="Manager">Manager</option><option value="Viewer">Viewer</option></select>{user.status !== 'Suspended' ? (<Button variant="ghost" size="sm" onClick={() => updateUserStatus(user.id, 'Suspended')}><XCircle className="h-4 w-4" /></Button>) : (<Button variant="ghost" size="sm" onClick={() => updateUserStatus(user.id, 'Active')}><CheckCircle className="h-4 w-4" /></Button>)}<Button variant="ghost" size="sm" onClick={() => removeUser(user.id)}><Trash2 className="h-4 w-4" /></Button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredUsers.length === 0 && (<div className="text-center py-8"><Users className="h-12 w-12 text-gray-400 mx-auto mb-4" /><p className="text-gray-600 dark:text-gray-400">No users found matching your criteria.</p></div>)}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" />Role Permissions</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(rolePermissions).map(([role, permissions]) => (
                <div key={role} className="border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">{getRoleIcon(role as Role)}<h3 className="font-semibold text-gray-900 dark:text-white">{role}</h3></div>
                  <ul className="space-y-1">{permissions.map((p, idx) => (<li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"><CheckCircle className="h-3 w-3 text-green-500" />{p}</li>))}</ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md relative z-10">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Invite New User</h3>
                <div className="space-y-4">
                  <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label><select value={role} onChange={(e) => setRole(e.target.value as Role)} className="w-full px-3 py-2 border border-gray-300 rounded-md"><option value="Viewer">Viewer</option><option value="Manager">Manager</option><option value="Admin">Admin</option></select></div>
                </div>
                <div className="flex justify-end gap-2 mt-6"><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={addUser} disabled={!email || !name}><Mail className="h-4 w-4 mr-2" />Send Invite</Button></div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </FeatureGate>
  )
}


