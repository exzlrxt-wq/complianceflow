"use client"
import React, { createContext, useContext, useState } from 'react'
import type { PlanId } from './plan'

type PlanContextValue = {
  plan: PlanId
  setPlan: (p: PlanId) => void
}

const PlanContext = createContext<PlanContextValue | undefined>(undefined)

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlan] = useState<PlanId>('Growth')
  return <PlanContext.Provider value={{ plan, setPlan }}>{children}</PlanContext.Provider>
}

export function usePlan() {
  const ctx = useContext(PlanContext)
  if (!ctx) throw new Error('usePlan must be used within PlanProvider')
  return ctx
}


