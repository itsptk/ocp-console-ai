export type TourHorizon = 'post-50' | 'tech-preview'

export type TourPageId =
  | 'recommendation-hub'
  | 'proposal-detail'
  | 'alerts-investigation'
  | 'agentic-proposals'
  | 'agentic-proposal-detail'
  | 'audit-log'

export type TourStepMeta = {
  title: string
  body: string
  callout?: string
  page: TourPageId
}

export const TOUR_HORIZONS: { id: TourHorizon; label: string }[] = [
  { id: 'post-50', label: 'Post-5.0 vision' },
  { id: 'tech-preview', label: '5.0 tech preview' },
]

const SHARED_ALERTING_STEP: TourStepMeta = {
  title: 'Contextual entry — Alerting',
  body: 'Start from a firing alert — alert details drawer with follow-up steps. Open recommendation proposal expands to the same full-page investigation plugin.',
  callout: 'Same journey in 5.0 and post-5.0 — Summit + Foday/Shiri alerting patterns',
  page: 'alerts-investigation',
}

const SHARED_AUDIT_STEP: TourStepMeta = {
  title: 'Audit + kill switch',
  body: 'Execution ledger and cluster-wide AI halt in the page header. Legally required for production adoption.',
  callout: 'Ships in 5.0 tech preview — not deferred while the fleet hub matures',
  page: 'audit-log',
}

export const TOUR_STEPS: Record<TourHorizon, TourStepMeta[]> = {
  'post-50': [
    {
      title: 'Recommendation Hub (fleet + domains)',
      body: 'Unified inbox: AI agent proposals + deterministic recs (Insights, drift). Same Proposal primitive across Observability, ACS, Pipelines, and fleet — impact-ranked with prod/sandbox badges.',
      callout: 'Extends Foday\'s AI Hub + Vanessa Martini domain flows + Ju Lim "one fleet truth" tenet',
      page: 'recommendation-hub',
    },
    {
      title: 'Full-page proposal detail',
      body: 'Foday/Shiri proposal UX at full screen — AI synthesis, RCA, remediation hub with ranked options and fleet targets. Same content their side panels show, with room to breathe.',
      callout: 'Full page avoids panel-on-panel: Discuss with Lightspeed opens beside the proposal, not over a faux side-panel layout',
      page: 'proposal-detail',
    },
    SHARED_ALERTING_STEP,
    SHARED_AUDIT_STEP,
  ],
  'tech-preview': [
    {
      title: 'Proposals & approvals',
      body: 'Agentic Lightspeed proposals for observability/troubleshooting — severity and environment sorted queue on this cluster.',
      callout: 'All rows are Proposal CRs from openshift-lightspeed — ACS/Pipelines domains are post-5.0',
      page: 'agentic-proposals',
    },
    {
      title: 'Investigation detail (advisory-first)',
      body: 'Same full-page proposal plugin as post-5.0 — trimmed to single cluster (prod-east-2), severity + environment instead of impact score, and Observability-only signals.',
      callout: 'Deferred past 5.0: fleet targets / multicluster apply, impact score badge, ACS & Pipelines scenarios',
      page: 'agentic-proposal-detail',
    },
    SHARED_ALERTING_STEP,
    SHARED_AUDIT_STEP,
  ],
}

export function tourPath(horizon: TourHorizon, step: number) {
  return `/ai-interconnect-demo/tour/${horizon}/${step}`
}

export function parseTourStep(stepParam: string | undefined): number {
  const n = Number(stepParam)
  if (!Number.isFinite(n) || n < 1) return 1
  return Math.floor(n)
}

export function isTourHorizon(value: string | undefined): value is TourHorizon {
  return value === 'post-50' || value === 'tech-preview'
}
