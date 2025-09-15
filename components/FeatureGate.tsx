"use client"
import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { isFeatureEnabled, type FeatureKey } from '@/lib/userfront/plan'
import { usePlan } from '@/lib/userfront/PlanProvider'

export function FeatureGate({ feature, children }: { feature: FeatureKey; children: ReactNode }) {
  const { plan } = usePlan()
  const enabled = isFeatureEnabled(plan, feature)
  if (enabled) return <>{children}</>
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-5 relative">
      <div className="absolute inset-0 rounded-2xl bg-white/70 backdrop-blur flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-700">
            <span>🔒</span>
            <span className="text-sm">Upgrade to unlock</span>
          </div>
          <div className="mt-3 text-sm text-neutral-600">This feature is not available on your current plan.</div>
          <button className="mt-4 px-3 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Upgrade</button>
        </div>
      </div>
      {children}
    </motion.div>
  )
}


