export type PlanId = 'Basic' | 'Starter' | 'Growth' | 'Pro'

export const PLAN_LOG_RETENTION_DAYS: Record<PlanId, number> = {
  Basic: 30,
  Starter: 90,
  Growth: 365,
  Pro: 365 * 3,
}

export type FeatureKey =
  | 'invoiceValidation'
  | 'gstChecker'
  | 'vendorRiskBasic'
  | 'vendorRiskExtended'
  | 'auditLogs'
  | 'basicConnectors'
  | 'advancedConnectors'
  | 'emailAlertsBasic'
  | 'advancedAlerts'
  | 'aiSummarization'
  | 'rbac'
  | 'advancedSecurity'
  | 'sso'

export const FEATURE_MATRIX: Record<PlanId, Partial<Record<FeatureKey, boolean>>> = {
  Basic: {
    invoiceValidation: true,
    gstChecker: true,
    vendorRiskBasic: true,
    auditLogs: true,
    basicConnectors: true,
    emailAlertsBasic: true,
  },
  Starter: {
    invoiceValidation: true,
    gstChecker: true,
    vendorRiskBasic: true,
    vendorRiskExtended: true,
    auditLogs: true,
    basicConnectors: true,
    emailAlertsBasic: true,
  },
  Growth: {
    invoiceValidation: true,
    gstChecker: true,
    vendorRiskBasic: true,
    vendorRiskExtended: true,
    auditLogs: true,
    basicConnectors: true,
    emailAlertsBasic: true,
    aiSummarization: true,
    rbac: true,
  },
  Pro: {
    invoiceValidation: true,
    gstChecker: true,
    vendorRiskBasic: true,
    vendorRiskExtended: true,
    auditLogs: true,
    basicConnectors: true,
    emailAlertsBasic: true,
    aiSummarization: true,
    rbac: true,
    advancedAlerts: true,
    advancedConnectors: true,
    advancedSecurity: true,
    sso: true,
  },
}

export function isFeatureEnabled(plan: PlanId, feature: FeatureKey): boolean {
  return Boolean(FEATURE_MATRIX[plan]?.[feature])
}


