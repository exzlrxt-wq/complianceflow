import { Plan } from './PlanProvider';

export interface FeatureConfig {
  id: string;
  name: string;
  description: string;
  requiredPlan: string;
  isEnabled: boolean;
}

export const features: FeatureConfig[] = [
  {
    id: 'basic-tracking',
    name: 'Basic Compliance Tracking',
    description: 'Track basic compliance requirements',
    requiredPlan: 'free',
    isEnabled: true
  },
  {
    id: 'advanced-tracking',
    name: 'Advanced Compliance Tracking',
    description: 'Advanced compliance tracking with custom fields',
    requiredPlan: 'starter',
    isEnabled: false
  },
  {
    id: 'custom-reporting',
    name: 'Custom Reporting',
    description: 'Create custom reports and dashboards',
    requiredPlan: 'professional',
    isEnabled: false
  },
  {
    id: 'api-access',
    name: 'API Access',
    description: 'Access to REST API for integrations',
    requiredPlan: 'starter',
    isEnabled: false
  },
  {
    id: 'unlimited-projects',
    name: 'Unlimited Projects',
    description: 'Create unlimited compliance projects',
    requiredPlan: 'professional',
    isEnabled: false
  },
  {
    id: 'white-label',
    name: 'White Label Options',
    description: 'Custom branding and white-label solutions',
    requiredPlan: 'enterprise',
    isEnabled: false
  },
  {
    id: 'dedicated-support',
    name: 'Dedicated Support',
    description: 'Dedicated account manager and priority support',
    requiredPlan: 'enterprise',
    isEnabled: false
  },
  {
    id: 'on-premise',
    name: 'On-Premise Deployment',
    description: 'Deploy on your own infrastructure',
    requiredPlan: 'enterprise',
    isEnabled: false
  }
];

export function isFeatureEnabled(featureId: string, currentPlan: Plan | null): boolean {
  if (!currentPlan) return false;
  
  const feature = features.find(f => f.id === featureId);
  if (!feature) return false;

  const planHierarchy = ['free', 'starter', 'professional', 'enterprise'];
  const currentPlanIndex = planHierarchy.indexOf(currentPlan.id);
  const requiredPlanIndex = planHierarchy.indexOf(feature.requiredPlan);

  return currentPlanIndex >= requiredPlanIndex;
}

export function getPlanLimits(currentPlan: Plan | null) {
  if (!currentPlan) {
    return {
      users: 0,
      projects: 0,
      storage: 0,
      apiCalls: 0
    };
  }

  return currentPlan.limits;
}

export function canCreateProject(currentPlan: Plan | null, currentProjectCount: number): boolean {
  if (!currentPlan) return false;
  
  const { projects } = currentPlan.limits;
  return projects === -1 || currentProjectCount < projects;
}

export function canAddUser(currentPlan: Plan | null, currentUserCount: number): boolean {
  if (!currentPlan) return false;
  
  const { users } = currentPlan.limits;
  return users === -1 || currentUserCount < users;
}

export function getStorageUsagePercentage(currentPlan: Plan | null, usedStorage: number): number {
  if (!currentPlan) return 0;
  
  const { storage } = currentPlan.limits;
  if (storage === -1) return 0; // unlimited storage
  
  return Math.min((usedStorage / storage) * 100, 100);
}

export function getApiUsagePercentage(currentPlan: Plan | null, usedApiCalls: number): number {
  if (!currentPlan) return 0;
  
  const { apiCalls } = currentPlan.limits;
  if (apiCalls === -1) return 0; // unlimited API calls
  
  return Math.min((usedApiCalls / apiCalls) * 100, 100);
}

export function formatStorageSize(bytes: number): string {
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  if (bytes === 0) return '0 B';
  
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

export function formatApiCalls(count: number): string {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + 'M';
  } else if (count >= 1000) {
    return (count / 1000).toFixed(1) + 'K';
  }
  return count.toString();
}

export function getUpgradeMessage(currentPlan: Plan | null, featureId: string): string {
  if (!currentPlan) return 'Please select a plan to access this feature.';
  
  const feature = features.find(f => f.id === featureId);
  if (!feature) return 'Feature not found.';
  
  const planHierarchy = ['free', 'starter', 'professional', 'enterprise'];
  const currentPlanIndex = planHierarchy.indexOf(currentPlan.id);
  const requiredPlanIndex = planHierarchy.indexOf(feature.requiredPlan);
  
  if (currentPlanIndex >= requiredPlanIndex) {
    return 'This feature is available in your current plan.';
  }
  
  return `This feature requires the ${feature.requiredPlan} plan or higher. Upgrade to access ${feature.name}.`;
}

export function getPlanComparison(currentPlan: Plan | null) {
  const planHierarchy = ['free', 'starter', 'professional', 'enterprise'];
  const currentPlanIndex = currentPlan ? planHierarchy.indexOf(currentPlan.id) : -1;
  
  return {
    canUpgrade: currentPlanIndex < planHierarchy.length - 1,
    canDowngrade: currentPlanIndex > 0,
    nextPlan: currentPlanIndex < planHierarchy.length - 1 
      ? planHierarchy[currentPlanIndex + 1] 
      : null,
    previousPlan: currentPlanIndex > 0 
      ? planHierarchy[currentPlanIndex - 1] 
      : null
  };
}
