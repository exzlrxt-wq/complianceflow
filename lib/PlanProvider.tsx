import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  limits: {
    users: number;
    projects: number;
    storage: number; // in GB
    apiCalls: number;
  };
  isPopular?: boolean;
}

export interface PlanContextType {
  currentPlan: Plan | null;
  setCurrentPlan: (plan: Plan) => void;
  plans: Plan[];
  isLoading: boolean;
  upgradePlan: (planId: string) => void;
  downgradePlan: (planId: string) => void;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

const defaultPlans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: [
      'Basic compliance tracking',
      'Up to 5 projects',
      '1 user',
      'Basic reporting',
      'Email support'
    ],
    limits: {
      users: 1,
      projects: 5,
      storage: 1,
      apiCalls: 1000
    }
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    features: [
      'Advanced compliance tracking',
      'Up to 25 projects',
      'Up to 5 users',
      'Advanced reporting',
      'Priority support',
      'API access'
    ],
    limits: {
      users: 5,
      projects: 25,
      storage: 10,
      apiCalls: 10000
    }
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 99,
    features: [
      'Full compliance suite',
      'Unlimited projects',
      'Up to 25 users',
      'Custom reporting',
      '24/7 support',
      'Full API access',
      'Custom integrations',
      'Advanced analytics'
    ],
    limits: {
      users: 25,
      projects: -1, // unlimited
      storage: 100,
      apiCalls: 100000
    },
    isPopular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    features: [
      'Everything in Professional',
      'Unlimited users',
      'Custom storage',
      'Dedicated support',
      'Custom integrations',
      'White-label options',
      'SLA guarantee',
      'On-premise deployment'
    ],
    limits: {
      users: -1, // unlimited
      projects: -1, // unlimited
      storage: -1, // unlimited
      apiCalls: -1 // unlimited
    }
  }
];

interface PlanProviderProps {
  children: ReactNode;
}

export function PlanProvider({ children }: PlanProviderProps) {
  const [currentPlan, setCurrentPlan] = useState<Plan | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load saved plan from localStorage or set default
    const savedPlanId = localStorage.getItem('complianceflow-current-plan');
    if (savedPlanId) {
      const plan = defaultPlans.find(p => p.id === savedPlanId);
      if (plan) {
        setCurrentPlan(plan);
      }
    } else {
      // Set default free plan
      setCurrentPlan(defaultPlans[0]);
    }
    setIsLoading(false);
  }, []);

  const upgradePlan = (planId: string) => {
    const plan = defaultPlans.find(p => p.id === planId);
    if (plan) {
      setCurrentPlan(plan);
      localStorage.setItem('complianceflow-current-plan', planId);
    }
  };

  const downgradePlan = (planId: string) => {
    const plan = defaultPlans.find(p => p.id === planId);
    if (plan) {
      setCurrentPlan(plan);
      localStorage.setItem('complianceflow-current-plan', planId);
    }
  };

  const value: PlanContextType = {
    currentPlan,
    setCurrentPlan,
    plans: defaultPlans,
    isLoading,
    upgradePlan,
    downgradePlan
  };

  return (
    <PlanContext.Provider value={value}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (context === undefined) {
    throw new Error('usePlan must be used within a PlanProvider');
  }
  return context;
}
