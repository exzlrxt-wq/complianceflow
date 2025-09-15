"use client"
import { motion } from 'framer-motion'
import { usePlan } from '@/lib/userfront/PlanProvider'
import { FeatureGate } from '@/components/FeatureGate'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Billing() {
  const { plan, setPlan } = usePlan()

  const billingHistory = [
    { id: 1, date: '2024-01-01', amount: 99.0, status: 'Paid', description: 'Growth Plan - January 2024' },
    { id: 2, date: '2023-12-01', amount: 99.0, status: 'Paid', description: 'Growth Plan - December 2023' },
    { id: 3, date: '2023-11-01', amount: 29.0, status: 'Paid', description: 'Starter Plan - November 2023' },
  ]

  const priceByPlan: Record<string, string> = {
    Basic: '0',
    Starter: '29',
    Growth: '99',
    Pro: '299',
  }

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delayChildren: 0.1, staggerChildren: 0.1 } } }
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } } }

  return (
    <div className="min-h-full p-4 md:p-6 space-y-8">
      <motion.div className="mb-2" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2" variants={itemVariants}>Billing & Subscription</motion.h1>
        <motion.p className="text-gray-600 dark:text-gray-400" variants={itemVariants}>Manage your subscription and view billing history</motion.p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6 mb-6">
          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div variants={itemVariants}>
              <Card className="h-full">
                <CardContent className="p-6 pt-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Current Plan</h2>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{plan} Plan</h3>
                      <p className="text-gray-600 dark:text-gray-400">Active subscription</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">${priceByPlan[plan]}/mo</div>
                      <div className="text-gray-500 text-sm">billed monthly</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant={plan==='Starter' ? 'default' : 'outline'} onClick={() => setPlan('Starter' as any)} className="text-sm">Starter</Button>
                    <Button variant={plan==='Growth' ? 'default' : 'outline'} onClick={() => setPlan('Growth' as any)} className="text-sm">Growth</Button>
                    <Button variant={plan==='Pro' ? 'default' : 'outline'} onClick={() => setPlan('Pro' as any)} className="text-sm">Pro</Button>
                    <Button variant={plan==='Basic' ? 'default' : 'outline'} onClick={() => setPlan('Basic' as any)} className="text-sm">Basic</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div className="mt-6" variants={itemVariants}>
              <Card className="h-full">
                <CardContent className="p-6 pt-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Payment Method</h2>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">💳</div>
                      <div>
                        <p className="text-gray-900 dark:text-white font-medium">•••• •••• •••• 4242</p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">Expires 12/25</p>
                      </div>
                    </div>
                    <Button variant="link" className="px-0 text-sm">Update</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div variants={itemVariants}>
              <Card className="h-full">
                <CardContent className="p-6 pt-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Billing History</h2>
                  <div className="space-y-3">
                    {billingHistory.map((invoice) => (
                      <div key={invoice.id} className="flex items-center justify-between py-3 px-2 border-b border-gray-200 dark:border-gray-800 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded">
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-900 dark:text-white font-medium text-sm truncate">{invoice.description}</p>
                          <p className="text-gray-600 dark:text-gray-400 text-xs">{invoice.date}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-3">
                          <p className="text-gray-900 dark:text-white font-semibold text-sm">${invoice.amount.toFixed(2)}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${invoice.status === 'Paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'}`}>{invoice.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 text-sm">View All Invoices</Button>
                </CardContent>
              </Card>
            </motion.div>

            <FeatureGate feature="advancedConnectors">
              <motion.div className="mt-6" variants={itemVariants}>
                <Card className="h-full">
                  <CardContent className="p-6 pt-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Invoices & Receipts</h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Download official invoices and receipts.</p>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="text-sm">Download latest PDF</Button>
                      <Button variant="outline" className="text-sm">Manage billing email</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </FeatureGate>
          </motion.div>
        </div>
    </div>
  )
}


