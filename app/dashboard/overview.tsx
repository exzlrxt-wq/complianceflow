"use client"
import { motion } from 'framer-motion'
import { usePlan } from '@/lib/userfront/PlanProvider'
import { isFeatureEnabled } from '@/lib/userfront/plan'
import { 
  FileCheck, 
  Building, 
  Shield, 
  Workflow as WorkflowIcon, 
  Brain, 
  Users, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function DashboardOverview() {
  const { plan } = usePlan()

  const complianceData = [
    { name: 'Jan', score: 85 },
    { name: 'Feb', score: 88 },
    { name: 'Mar', score: 92 },
    { name: 'Apr', score: 89 },
    { name: 'May', score: 94 },
    { name: 'Jun', score: 96 },
  ]

  const metrics = [
    {
      title: 'Active Workflows',
      value: '12',
      change: '+16.7%',
      trend: 'up',
      icon: WorkflowIcon,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Compliance Score',
      value: '94%',
      change: '+2.1%',
      trend: 'up',
      icon: Shield,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Executions Today',
      value: '1,247',
      change: '+12.3%',
      trend: 'up',
      icon: Activity,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    }
  ] as const

  const tiles = [
    { href: '/dashboard/invoice', label: 'Invoice Validation', feature: 'invoiceValidation', icon: FileCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { href: '/dashboard/gst', label: 'GST Checker', feature: 'gstChecker', icon: Building, color: 'text-green-600', bg: 'bg-green-50' },
    { href: '/dashboard/vendor', label: 'Vendor Risk', feature: 'vendorRiskBasic', icon: Shield, color: 'text-orange-600', bg: 'bg-orange-50' },
    { href: '/dashboard/audit', label: 'Audit Logs', feature: 'auditLogs', icon: FileCheck, color: 'text-gray-600', bg: 'bg-gray-50' },
    { href: '/dashboard/workflows', label: 'Workflows', feature: 'basicConnectors', icon: WorkflowIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
    { href: '/dashboard/ai', label: 'AI Summary', feature: 'aiSummarization', icon: Brain, color: 'text-pink-600', bg: 'bg-pink-50' },
    { href: '/dashboard/rbac', label: 'Users & Access', feature: 'rbac', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { href: '/dashboard/alerts', label: 'Alerts', feature: 'emailAlertsBasic', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
  ] as const

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delayChildren: 0.1, staggerChildren: 0.1 } } }
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } } }

  return (
    <motion.div className="min-h-full p-4 md:p-6 space-y-8" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="mb-2">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">Welcome back, John! 👋</h1>
            <p className="text-gray-600 dark:text-gray-400">Here's what's happening with your compliance workflow today.</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-sm px-4 py-2">{plan} Plan</Badge>
          </div>
        </div>
      </motion.div>

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6" variants={containerVariants}>
        {metrics.map((metric, idx) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown
          return (
            <motion.div key={metric.title} variants={itemVariants}>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{metric.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendIcon className={`h-4 w-4 ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
                        <span className={`text-sm ml-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{metric.change}</span>
                      </div>
                    </div>
                    <div className={`${metric.bg} ${metric.color} p-3 rounded-lg`}><Icon className="h-6 w-6" /></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Features & Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {tiles.map(tile => {
            const allowed = isFeatureEnabled(plan, tile.feature as any)
            const Icon = tile.icon
            return (
              <motion.div key={tile.href} variants={itemVariants} whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}>
                <Card className={`h-full hover:shadow-md transition-all duration-200 ${!allowed ? 'opacity-60' : ''}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`${tile.bg} ${tile.color} p-2 rounded-lg`}><Icon className="h-5 w-5" /></div>
                      <h3 className="font-medium text-gray-900 dark:text-white text-sm">{tile.label}</h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant={allowed ? 'default' : 'secondary'} className="text-xs">{allowed ? 'Available' : 'Locked'}</Badge>
                      {allowed && (
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" asChild>
                          <Link href={tile.href}>Open</Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}


