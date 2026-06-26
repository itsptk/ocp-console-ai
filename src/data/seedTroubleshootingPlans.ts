export type TroubleshootingPlanStatus = 'Proposed' | 'Completed' | 'Verifying' | 'Executing'

export type TroubleshootingPlan = {
  name: string
  namespace: string
  status: TroubleshootingPlanStatus
  tokensConsumed: number | null
  createdAt: string
}

export const SEED_TROUBLESHOOTING_PLANS: TroubleshootingPlan[] = [
  {
    name: 'fix-alertmanager-webhook-secret',
    namespace: 'openshift-monitoring',
    status: 'Proposed',
    tokensConsumed: 560,
    createdAt: '2026-06-09T08:52:00-04:00',
  },
  {
    name: 'clear-grafana-sqlite-lock',
    namespace: 'openshift-monitoring',
    status: 'Proposed',
    tokensConsumed: 480,
    createdAt: '2026-06-09T08:45:00-04:00',
  },
  {
    name: 'reconcile-prometheus-targets',
    namespace: 'openshift-monitoring',
    status: 'Completed',
    tokensConsumed: null,
    createdAt: '2026-06-08T16:22:00-04:00',
  },
  {
    name: 'scale-otel-collector-replicas',
    namespace: 'openshift-opentelemetry-operator',
    status: 'Verifying',
    tokensConsumed: null,
    createdAt: '2026-06-08T11:18:00-04:00',
  },
  {
    name: 'recover-thanos-compactor-pv',
    namespace: 'openshift-monitoring',
    status: 'Executing',
    tokensConsumed: 1120,
    createdAt: '2026-06-07T09:05:00-04:00',
  },
]

export const DETAIL_TROUBLESHOOTING_PLAN_NAME = SEED_TROUBLESHOOTING_PLANS[0].name

export type RemediationReversibility = 'Reversible' | 'Partially reversible'

export type TroubleshootingRemediationOption = {
  id: string
  title: string
  description: string
  reversibility: RemediationReversibility
  analysisTokens?: number
  command?: string
}

export type TroubleshootingPlanDetail = {
  planSummary: string
  rootCause: string
  analysisTokens: number
  remediationOptions: TroubleshootingRemediationOption[]
}

export function buildRcaRevisionAssistantMessage(detail: TroubleshootingPlanDetail): string {
  const options = detail.remediationOptions
    .map((option, index) => `${index + 1}.  ${option.title} (${option.reversibility})`)
    .join('\n')

  return `Let's refine this analysis before re-running. What should the agent reconsider – scope, root cause, or remediation approach?

Plan: ${detail.planSummary}

Current finding: ${detail.rootCause.split('.')[0]}.

Root cause narrative: ${detail.rootCause}

Remediation options:
${options}`
}

export const TROUBLESHOOTING_PLAN_DETAILS: Record<string, TroubleshootingPlanDetail> = {
  'fix-alertmanager-webhook-secret': {
    planSummary: 'Restore Alertmanager PagerDuty notification delivery after expired integration secret',
    rootCause:
      'Alertmanager notification delivery failures correlate with an expired PagerDuty integration token in openshift-monitoring. The Alertmanager PagerDuty receiver references a Kubernetes secret whose integration token expired, causing sustained AlertmanagerDeliveryFailing alerts and missed pages.',
    analysisTokens: 560,
    remediationOptions: [
      {
        id: 'rotate-secret',
        title: 'Rotate Alertmanager PagerDuty secret + rolling reload',
        description: 'Rotate PagerDuty integration secret and restart alertmanager-main on prod-east-2',
        reversibility: 'Reversible',
        analysisTokens: 560,
        command:
          'oc create secret generic alertmanager-pagerduty --from-literal=pagerduty.integration-key=$PAGERDUTY_KEY -n openshift-monitoring --dry-run=client -o yaml | oc apply -f - && oc rollout restart statefulset/alertmanager-main -n openshift-monitoring',
      },
      {
        id: 'disable-receiver',
        title: 'Temporarily disable PagerDuty receiver route',
        description: 'Mute PagerDuty notifications until a new integration key is provisioned.',
        reversibility: 'Partially reversible',
      },
    ],
  },
}
