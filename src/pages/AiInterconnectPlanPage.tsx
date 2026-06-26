import {
  Alert,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Content,
  Divider,
  Label,
  LabelGroup,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { Link } from 'react-router-dom'
import './ai-interconnect-plan.css'

/** Actual Proposal CR spec fields (agentic-operator, Jun 2026) */
const BACKEND_PROPOSAL_CR = `apiVersion: agentic.openshift.io/v1alpha1
kind: Proposal
metadata:
  name: test-investigation
  namespace: openshift-lightspeed
spec:
  request: "<natural-language investigation request>"
  targetNamespaces:
    - openshift-lightspeed
  analysis:
    agent: smart          # references Agent CR: default | smart | fast

# Operator drives status through ApprovalPolicy stages:
#   Analysis      → Automatic (creates AnalysisResult, sandbox pod)
#   Execution     → Manual
#   Verification  → Manual`

/** Post-5.0 ideal — console / UX layer atop the same primitive */
const POST50_PROPOSAL_MODEL = `Proposal (console model) {
  // Maps to Proposal CR + derived status objects
  id, title, status
  source                     // observability | acs | pipelines | insights | fleet
  type                       // ai-agent | deterministic
  impactScore?               // post-5.0 prioritization
  clusters[]                 // multicluster scope
  signals[]                  // alerts, violations, events that triggered creation
  stages {
    analysis                 // RCA + evidence (Correlator)
    execution                // remediation options + raw commands
    verification             // post-apply checks
  }
  remediationOptions[]
  rbac, riskLevel
}`

const BACKEND_CRDS = [
  { kind: 'Proposal', api: 'agentic.openshift.io/v1alpha1', role: 'User/agent creates investigation; operator orchestrates stages' },
  { kind: 'Agent', api: 'agentic.openshift.io/v1alpha1', role: 'LLM config per stage (model, timeouts, maxTurns) — default, smart, fast' },
  { kind: 'LLMProvider', api: 'agentic.openshift.io/v1alpha1', role: 'OpenAI / other provider + credentials secret' },
  { kind: 'ApprovalPolicy', api: 'agentic.openshift.io/v1alpha1', role: 'Per-stage approval: Automatic vs Manual' },
  { kind: 'AnalysisResult', api: 'agentic.openshift.io/v1alpha1', role: 'Structured output from analysis stage (options, title, etc.)' },
  { kind: 'SandboxTemplate', api: 'extensions.agents.x-k8s.io/v1alpha1', role: 'Agent pod image, probes, env; operator derives per-proposal templates' },
  { kind: 'Sandbox / SandboxClaim', api: 'agent-sandbox', role: 'Ephemeral agent runtime for each investigation' },
]

const BACKEND_SNAPSHOT = [
  'Proposal CR orchestrates Analysis → Execution → Verification via ApprovalPolicy',
  'Investigations scoped to spec.targetNamespaces on a single cluster today',
  'Operator + sandbox runtime exist; console dynamic plugin is the 5.0 UX delivery vehicle',
  'Agent CRs (default/smart/fast) are configurable — UX should not hardcode personas',
  'Sandbox RBAC / kubeconfig wiring still being hardened (known issues as of 2026-06-04)',
]

const UX_DEFERS_POST_50 = [
  'Recommendation Hub merging AI + deterministic recs with impact scoring',
  'Fleet / multicluster apply and prioritization across clusters',
  'ACS, Pipelines, Insights, and fleet drift as first-class signal sources',
  'Fully automated alert → proposal creation without user initiation',
]

type CapabilityRow = {
  capability: string
  post50: string
  techPreview: string
  owner?: string
}

const CAPABILITY_MATRIX: CapabilityRow[] = [
  {
    capability: 'Central list of proposals',
    post50: 'Recommendation Hub — AI + deterministic items, impact-ranked',
    techPreview: 'Proposals & approvals inbox — severity + env sorted queue on one cluster',
    owner: 'Foday / Shiri (UX); console dynamic plugin',
  },
  {
    capability: 'Proposal detail experience',
    post50: 'Full-page drill-down; reusable troubleshooting plugin',
    techPreview: 'Status driven by Analysis → Execution → Verification stages; AnalysisResult CR',
    owner: 'Foday / Shiri (UX); Gabriel (plugin shell)',
  },
  {
    capability: 'Multicluster surfacing',
    post50: 'Fleet + single-cluster views; per-cluster checkboxes on apply',
    techPreview: 'spec.targetNamespaces[] on single cluster only',
    owner: 'Open — platform architecture',
  },
  {
    capability: 'Signal sources',
    post50: 'Observability, ACS, Pipelines, Insights, fleet drift',
    techPreview: 'Observability first — user starts from Alerting or creates investigation; other domains post-5.0',
    owner: 'Shiri (alerting); Vanessa (domain flows)',
  },
  {
    capability: 'Agent configuration',
    post50: 'Configurable agent list per stage (not hardcoded smart/fast)',
    techPreview: 'Agent CRs: default, smart, fast — model, timeouts, maxTurns; ApprovalPolicy cluster-wide',
    owner: 'Eng CRDs; UX labels per observability meeting',
  },
  {
    capability: 'Sandbox execution',
    post50: 'Sandbox test before apply; skip for experienced SREs',
    techPreview: 'SandboxTemplate + ephemeral Sandbox pod; agent runs in-cluster with RBAC',
    owner: 'agentic-sandbox + operator',
  },
  {
    capability: 'Contextual entry points',
    post50: 'Same plugin in Hub, Alerting, ACS, Pipelines, resource inline',
    techPreview: 'Alerting side panel + full-page expand; reusable troubleshooting plugin',
    owner: 'Shiri (alerting); Gabriel (plugin shell)',
  },
  {
    capability: 'Impact score / noise reduction',
    post50: 'AI-assisted ranking; fleet KPIs (MTTR, noise reduction)',
    techPreview: 'Severity + environment labels on queue; full impact score post-5.0',
    owner: 'Foday (Fleet Overview vision)',
  },
  {
    capability: 'Remediation workflow',
    post50: 'Verify → sandbox → apply / copy commands / discuss with Lightspeed',
    techPreview: 'Advisory-first: RCA + commands primary; Analysis auto, Execution/Verification manual',
    owner: 'Foday / Shiri',
  },
  {
    capability: 'AI audit log',
    post50: 'Execution ledger, token usage, cryptographic receipts',
    techPreview: 'Required for 5.0 legal — not in operator doc; console surface needed',
    owner: 'Foday (vision); console + eng (5.0)',
  },
  {
    capability: 'AI kill switch',
    post50: 'Global halt for all AI activity across fleet',
    techPreview: 'Cluster-wide halt in console — all AI stopped on cluster',
    owner: 'Eng + console (settings / admin)',
  },
  {
    capability: 'Lightspeed handoff',
    post50: 'Pre-loaded context from any proposal surface',
    techPreview: 'Separate chat path; no Proposal ↔ Lightspeed link in operator today',
    owner: 'Console + Lightspeed',
  },
]

const DOMAIN_EXAMPLES = [
  {
    domain: 'Observability',
    source: 'ai-agent',
    signal: 'etcdHighNumberOfFailedGRPCRequests + NetworkPolicy change',
    proposal: 'Roll back deny-all-ingress to v2.1.0 across 3 clusters',
    entry: 'AI Hub, Alerting side panel, Fleet management',
    prototypeLink: '/ai-troubleshooting-hub',
  },
  {
    domain: 'ACS',
    source: 'ai-agent',
    signal: 'Critical CVE in deployment image (quay.io/app:1.2.3)',
    proposal: 'Update image to patched tag; quarantine workload if patch unavailable',
    entry: 'Recommendation Hub, ACS Violations view',
    prototypeLink: null,
  },
  {
    domain: 'Pipelines',
    source: 'ai-agent',
    signal: 'Tekton PipelineRun failed — test stage timeout',
    proposal: 'Retry with increased timeout; or revert last commit on main',
    entry: 'Recommendation Hub, Pipelines run details',
    prototypeLink: null,
  },
  {
    domain: 'Insights',
    source: 'deterministic',
    signal: 'Cluster upgrade path available (4.15 → 4.16)',
    proposal: 'Schedule assisted upgrade during maintenance window',
    entry: 'Overview tile → Recommendation Hub',
    prototypeLink: '/overview',
  },
  {
    domain: 'Fleet / OM',
    source: 'deterministic',
    signal: 'Config drift detected across 2 of 5 managed clusters',
    proposal: 'Reconcile cluster config to fleet desired state',
    entry: 'Fleet management, Recommendation Hub',
    prototypeLink: null,
  },
]

function CompareColumn({
  variant,
  title,
  subtitle,
  children,
}: {
  variant: 'post' | 'now'
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="co-ai-plan__compare-col">
      <div className={`co-ai-plan__compare-header co-ai-plan__compare-header--${variant}`}>
        <div>{title}</div>
        <Content component="small" className="pf-v6-u-color-200">
          {subtitle}
        </Content>
      </div>
      <div className="co-ai-plan__compare-body">{children}</div>
    </div>
  )
}

export const AiInterconnectPlanPage = () => {
  return (
    <div className="co-console-subpage co-ai-plan">
      <Title headingLevel="h1" size="2xl">
        AI recommendation interconnect plan
      </Title>
      <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
        Working backwards from the post-5.0 vision to a customer-backed 5.0 tech preview — then using the agentic
        Lightspeed backend as a feasibility check, not the UX spec. Architecture overlay for UX review; not a replacement
        for Foday / Shiri detailed designs.
      </Content>

      <Alert variant="info" title="Audience: UX team" isInline className="pf-v6-u-mt-md">
        This page documents interconnects and release scope. Detailed hub, alerting, and remediation flows remain owned
        by Foday Kargbo and Shiri Mordechay.
      </Alert>

      <Stack hasGutter className="co-console-subpage__main pf-v6-u-mt-lg">
        <StackItem>
          <nav className="co-ai-plan__toc" aria-label="On this page">
            <Title headingLevel="h3" size="md">
              On this page
            </Title>
            <ul className="co-ai-plan__toc-list">
              <li>
                <a href="#approach">Planning approach</a>
              </li>
              <li>
                <a href="#backend-today">Backend snapshot</a>
              </li>
              <li>
                <a href="#architecture">Architecture diagram</a>
              </li>
              <li>
                <a href="#compare">Post-5.0 vs 5.0</a>
              </li>
              <li>
                <a href="#proposal">Proposal primitive</a>
              </li>
              <li>
                <a href="#domains">Domain examples</a>
              </li>
              <li>
                <a href="#entry-points">Entry points</a>
              </li>
              <li>
                <a href="#open-questions">Open questions</a>
              </li>
            </ul>
          </nav>
        </StackItem>

        <StackItem id="approach" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Planning approach
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm">
            Start with the post-5.0 target and Summit customer evidence, define what 5.0 must deliver for trust and
            adoption, then check the backend for feasibility. Light deviation from today&apos;s operator is acceptable —
            there are still months to close gaps.
          </Content>
          <ol className="pf-v6-u-mt-md">
            <li>
              <strong>Define post-5.0</strong> — Recommendation Hub, multicluster, multi-domain signals, full-page
              proposal details, audit + kill switch, reusable plugin.
            </li>
            <li>
              <strong>Define 5.0 UX from customers</strong> — Proposals & approvals queue, advisory-first investigation
              plugin, contextual Alerting entry, audit log + cluster AI kill switch (Summit + legal).
            </li>
            <li>
              <strong>Inventory backend</strong> — <code>agentic-operator</code> + <code>agentic-sandbox</code> in{' '}
              <code>openshift-lightspeed</code>: Proposal / Agent / ApprovalPolicy CRs, sandbox pods, three stages.
              Informs feasibility; does not dictate console layout.
            </li>
            <li>
              <strong>Defer post-5.0 only</strong> — Fleet hub, impact scoring, multicluster apply, cross-domain ingest,
              automated proposal storms without human initiation.
            </li>
          </ol>
        </StackItem>

        <StackItem id="backend-today" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Backend snapshot (feasibility check)
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm">
            Source: agentic sandbox cluster setup (Jun 2026). The operator is real — an in-cluster controller, not a mock.
            Use this section to understand what engineering can orchestrate today; 5.0 console UX is defined separately
            from customer needs and may run ahead of the backend where justified.
          </Content>

          <Card isCompact className="pf-v6-u-mt-md">
            <CardHeader>
              <CardTitle>Operator stack</CardTitle>
            </CardHeader>
            <CardBody>
              <Stack hasGutter>
                <StackItem>
                  <strong>agentic-operator</strong> — controller in <code>openshift-lightspeed</code>; watches Proposal,
                  drives ApprovalPolicy stages, provisions sandbox.
                </StackItem>
                <StackItem>
                  <strong>agentic-sandbox</strong> — agent image run in ephemeral Sandbox pods; calls LLM, cluster API.
                </StackItem>
                <StackItem>
                  <strong>LLMProvider + secret</strong> — e.g. OpenAI via <code>llm-credentials</code> secret.
                </StackItem>
                <StackItem>
                  <strong>Default ApprovalPolicy</strong> — Analysis: Automatic · Execution: Manual · Verification: Manual
                  (max 3 attempts).
                </StackItem>
              </Stack>
            </CardBody>
          </Card>

          <Card isCompact className="pf-v6-u-mt-md">
            <CardHeader>
              <CardTitle>CRDs in scope</CardTitle>
            </CardHeader>
            <CardBody>
              <div style={{ overflowX: 'auto' }}>
                <table className="pf-v6-c-table pf-m-compact" style={{ width: '100%', fontSize: '0.875rem' }}>
                  <thead>
                    <tr>
                      <th>Kind</th>
                      <th>API</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BACKEND_CRDS.map((c) => (
                      <tr key={c.kind}>
                        <td>
                          <code>{c.kind}</code>
                        </td>
                        <td>
                          <Content component="small">{c.api}</Content>
                        </td>
                        <td>{c.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>

          <div className="co-ai-plan__wireframe pf-v6-u-mt-md">
            <Title headingLevel="h4" size="md">
              Example Proposal CR (how investigations start today)
            </Title>
            <pre className="co-ai-plan__schema pf-v6-u-mt-sm">{BACKEND_PROPOSAL_CR}</pre>
          </div>

          <Alert variant="info" title="What the operator supports today" className="pf-v6-u-mt-md">
            <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
              {BACKEND_SNAPSHOT.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </Alert>

          <Alert variant="warning" title="Explicitly post-5.0 (not 5.0 UX cuts)" className="pf-v6-u-mt-md">
            <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
              {UX_DEFERS_POST_50.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </Alert>
        </StackItem>

        <StackItem id="architecture" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Architecture diagram
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
            One troubleshooting plugin injected into multiple console surfaces. Post-5.0 adds Recommendation Hub as the
            aggregation layer above domain-specific entry points.
          </Content>

          <div className="co-ai-plan__legend pf-v6-u-mt-md pf-v6-u-mb-md">
            <span className="co-ai-plan__legend-item">
              <span className="co-ai-plan__legend-swatch co-ai-plan__legend-swatch--owned" aria-hidden />
              UX-owned detailed design
            </span>
            <span className="co-ai-plan__legend-item">
              <span className="co-ai-plan__legend-swatch co-ai-plan__legend-swatch--plugin" aria-hidden />
              Shared plugin (build once)
            </span>
            <span className="co-ai-plan__legend-item">
              <span className="co-ai-plan__legend-swatch co-ai-plan__legend-swatch--gap" aria-hidden />
              5.0 gap / TBD
            </span>
          </div>

          <div className="co-ai-plan__wireframe co-ai-plan__diagram">
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--hub">
                <strong>Recommendation Hub</strong>
                <br />
                <Content component="small">Post-5.0 · AI + deterministic</Content>
              </div>
            </div>
            <div className="co-ai-plan__diagram-arrow">↓ aggregates</div>
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--owned">
                Fleet Overview
                <br />
                <Content component="small">Foday</Content>
              </div>
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--owned">
                Plans &amp; Approvals
                <br />
                <Content component="small">Foday</Content>
              </div>
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--owned">
                Audit &amp; Logs
                <br />
                <Content component="small">Foday · 5.0 required</Content>
              </div>
            </div>
            <div className="co-ai-plan__diagram-arrow">↓ entry points</div>
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node">Alerting</div>
              <div className="co-ai-plan__diagram-node">ACS</div>
              <div className="co-ai-plan__diagram-node">Pipelines</div>
              <div className="co-ai-plan__diagram-node">Overview / Insights</div>
              <div className="co-ai-plan__diagram-node">Resource inline</div>
            </div>
            <div className="co-ai-plan__diagram-arrow">↓ same component</div>
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--plugin">
                <strong>Troubleshooting plugin</strong>
                <br />
                <Content component="small">Proposal detail flow</Content>
              </div>
            </div>
            <div className="co-ai-plan__diagram-arrow">↔ cross-cutting</div>
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--cross">
                Lightspeed panel
                <br />
                <Content component="small">Discuss with context</Content>
              </div>
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--cross co-ai-plan__wireframe--gap">
                Kill switch
                <br />
                <Content component="small">5.0 · placement TBD</Content>
              </div>
              <div className="co-ai-plan__diagram-node co-ai-plan__diagram-node--cross">
                Agent audit log
                <br />
                <Content component="small">
                  <Link to="/administration/agent-audit-log">prototype</Link>
                </Content>
              </div>
            </div>
            <div className="co-ai-plan__diagram-arrow">↑ reads / writes</div>
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node">
                Console dynamic plugin
                <br />
                <Content component="small">5.0 · list Proposal CRs · stage UI</Content>
              </div>
            </div>
            <div className="co-ai-plan__diagram-arrow">↑ watches</div>
            <div className="co-ai-plan__diagram-row">
              <div className="co-ai-plan__diagram-node">
                agentic-operator
                <br />
                <Content component="small">Proposal · Agent · ApprovalPolicy</Content>
              </div>
              <div className="co-ai-plan__diagram-node">
                Sandbox pod
                <br />
                <Content component="small">agentic-sandbox · LLM + cluster API</Content>
              </div>
            </div>
          </div>
        </StackItem>

        <StackItem id="compare" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Post-5.0 vs 5.0 tech preview
          </Title>
          <div className="co-ai-plan__compare pf-v6-u-mt-md">
            <CompareColumn variant="post" title="Post-5.0 target" subtitle="Long-term vision · Foday / Shiri designs">
              <Stack hasGutter>
                <StackItem>
                  <Label color="blue">Recommendation Hub</Label> — single place for AI proposals and deterministic
                  recommendations (Insights, fleet drift).
                </StackItem>
                <StackItem>
                  <Label color="purple">Multicluster</Label> — fleet overview + scoped single-cluster views; per-cluster
                  apply checkboxes.
                </StackItem>
                <StackItem>
                  <Label color="teal">Multi-domain</Label> — observability, ACS, pipelines, upgrades, config drift as
                  signal sources.
                </StackItem>
                <StackItem>
                  <Label color="green">Full-page proposal details</Label> — avoids panel-on-panel with Lightspeed;
                  reusable plugin.
                </StackItem>
                <StackItem>
                  <Label color="orange">Impact scoring</Label> — prioritization, noise reduction KPIs, top-N queue.
                </StackItem>
                <StackItem>
                  <Label color="grey">Trust workflow</Label> — verify RCA, sandbox, view raw commands, manual execution
                  path.
                </StackItem>
              </Stack>
            </CompareColumn>
            <CompareColumn
              variant="now"
              title="5.0 tech preview"
              subtitle="October · Summit-backed UX on one cluster"
            >
              <Stack hasGutter>
                <StackItem>
                  <Label color="blue">Proposals & approvals</Label> — severity + environment queue; clear investigation
                  status.
                </StackItem>
                <StackItem>
                  <Label color="purple">Single cluster</Label> — namespace-scoped investigations; fleet deferred.
                </StackItem>
                <StackItem>
                  <Label color="teal">Alerting entry</Label> — user starts from firing alert; same plugin as proposals
                  list.
                </StackItem>
                <StackItem>
                  <Label color="green">Advisory-first plugin</Label> — RCA + commands; Analysis auto, Execution/Verification
                  manual.
                </StackItem>
                <StackItem>
                  <Label color="grey">Trust workflow</Label> — sandbox optional; copy commands path; Lightspeed handoff.
                </StackItem>
                <StackItem>
                  <Label color="orange">Severity sorting</Label> — not full impact score; fleet ranking post-5.0.
                </StackItem>
                <StackItem>
                  <Label color="red">Audit + kill switch</Label> — legally required; all AI stopped on cluster.
                </StackItem>
              </Stack>
            </CompareColumn>
          </div>

          <Card isCompact className="pf-v6-u-mt-lg">
            <CardHeader>
              <CardTitle>Capability matrix</CardTitle>
            </CardHeader>
            <CardBody>
              <div style={{ overflowX: 'auto' }}>
                <table className="pf-v6-c-table pf-m-compact" style={{ width: '100%', fontSize: '0.875rem' }}>
                  <thead>
                    <tr>
                      <th>Capability</th>
                      <th>Post-5.0</th>
                      <th>5.0 tech preview</th>
                      <th>Owner / notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CAPABILITY_MATRIX.map((row) => (
                      <tr key={row.capability}>
                        <td>
                          <strong>{row.capability}</strong>
                        </td>
                        <td>{row.post50}</td>
                        <td>{row.techPreview}</td>
                        <td>
                          <Content component="small" className="pf-v6-u-color-200">
                            {row.owner}
                          </Content>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        </StackItem>

        <StackItem id="proposal" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Proposal primitive
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm">
            The <code>Proposal</code> CR is the shared backend primitive today. Post-5.0 console layers (impact score,
            signals, multicluster) extend the same object — observability, ACS, pipelines all converge here.
          </Content>
          <div className="co-ai-plan__compare pf-v6-u-mt-md">
            <div className="co-ai-plan__compare-col">
              <div className="co-ai-plan__compare-header co-ai-plan__compare-header--now">
                <div>5.0 — Proposal CR (exists)</div>
                <Content component="small" className="pf-v6-u-color-200">
                  agentic.openshift.io/v1alpha1
                </Content>
              </div>
              <div className="co-ai-plan__compare-body">
                <pre className="co-ai-plan__schema">{BACKEND_PROPOSAL_CR}</pre>
              </div>
            </div>
            <div className="co-ai-plan__compare-col">
              <div className="co-ai-plan__compare-header co-ai-plan__compare-header--post">
                <div>Post-5.0 — console model (target)</div>
                <Content component="small" className="pf-v6-u-color-200">
                  UX layer · Foday / Shiri designs
                </Content>
              </div>
              <div className="co-ai-plan__compare-body">
                <pre className="co-ai-plan__schema">{POST50_PROPOSAL_MODEL}</pre>
              </div>
            </div>
          </div>
          <Content component="p" className="pf-v6-u-mt-md pf-v6-u-color-200">
            Backend stages are <strong>Analysis</strong>, <strong>Execution</strong>, <strong>Verification</strong>{' '}
            (ApprovalPolicy). Token consumption is per stage; approval can be automatic or manual per stage. Agent CRs
            supply model/timeouts — UX uses “agent configuration,” not fixed “smart/fast” personas.
          </Content>
        </StackItem>

        <StackItem id="domains" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Domain examples
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
            Same proposal lifecycle; different signals and entry points. Only observability is in scope for 5.0; others
            illustrate post-5.0 expansion.
          </Content>
          <Stack hasGutter className="pf-v6-u-mt-md">
            {DOMAIN_EXAMPLES.map((ex) => (
              <StackItem key={ex.domain}>
                <Card isCompact>
                  <CardHeader>
                    <CardTitle>
                      <FlexTitle domain={ex.domain} source={ex.source} />
                    </CardTitle>
                  </CardHeader>
                  <CardBody>
                    <Content component="p">
                      <strong>Signal:</strong> {ex.signal}
                    </Content>
                    <Content component="p" className="pf-v6-u-mt-sm">
                      <strong>Proposal:</strong> {ex.proposal}
                    </Content>
                    <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                      <strong>Entry points:</strong> {ex.entry}
                      {ex.prototypeLink ? (
                        <>
                          {' '}
                          ·{' '}
                          <Link to={ex.prototypeLink}>see prototype</Link>
                        </>
                      ) : null}
                    </Content>
                  </CardBody>
                </Card>
              </StackItem>
            ))}
          </Stack>
        </StackItem>

        <StackItem id="entry-points" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Entry points &amp; surface modes
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm">
            The troubleshooting plugin renders in different modes depending on context. Post-5.0 standardizes on
            full-page for dense flows; alerting may keep a side panel with expand-to-page.
          </Content>
          <div className="co-ai-plan__entry-grid pf-v6-u-mt-md">
            <div className="co-ai-plan__entry-card">
              <Title headingLevel="h4" size="md">
                Hub list → full page
              </Title>
              <Content component="small" className="pf-v6-u-color-200">
                Recommendation Hub / AI Hub · Post-5.0 default
              </Content>
              <div className="pf-v6-u-mt-sm">
                <Link to="/ai-troubleshooting-hub">AI Troubleshooting Hub prototype</Link>
              </div>
            </div>
            <div className="co-ai-plan__entry-card">
              <Title headingLevel="h4" size="md">
                Alerting → side panel
              </Title>
              <Content component="small" className="pf-v6-u-color-200">
                Keep alert context visible · Shiri · expand to full page optional
              </Content>
            </div>
            <div className="co-ai-plan__entry-card">
              <Title headingLevel="h4" size="md">
                Resource → inline card
              </Title>
              <Content component="small" className="pf-v6-u-color-200">
                Pod crash loop, policy detail, etc.
              </Content>
              <div className="pf-v6-u-mt-sm">
                <Link to="/workloads/pods/auth-service">Pod details example</Link>
              </div>
            </div>
            <div className="co-ai-plan__entry-card">
              <Title headingLevel="h4" size="md">
                Any surface → Lightspeed
              </Title>
              <Content component="small" className="pf-v6-u-color-200">
                Pre-loaded prompt + summary · shifts content left, not overlay
              </Content>
            </div>
            <div className="co-ai-plan__entry-card">
              <Title headingLevel="h4" size="md">
                Administration → audit
              </Title>
              <Content component="small" className="pf-v6-u-color-200">
                Legal requirement · 5.0
              </Content>
              <div className="pf-v6-u-mt-sm">
                <Link to="/administration/agent-audit-log">Agent Audit Log prototype</Link>
              </div>
            </div>
            <div className="co-ai-plan__entry-card co-ai-plan__wireframe--gap">
              <Title headingLevel="h4" size="md">
                Settings → kill switch
              </Title>
              <Content component="small" className="pf-v6-u-color-200">
                Halt all AI planning · 5.0 · placement TBD
              </Content>
            </div>
          </div>
        </StackItem>

        <StackItem id="open-questions" className="co-ai-plan__section">
          <Title headingLevel="h2" size="xl">
            Open questions for UX
          </Title>
          <Divider className="pf-v6-u-mt-sm" />
          <Stack hasGutter className="pf-v6-u-mt-md">
            <StackItem>
              <strong>Naming:</strong> AI Hub vs Recommendation Hub vs other — Allison Wolf process underway.
            </StackItem>
            <StackItem>
              <strong>Multicluster in Core Platforms view:</strong> Same hub with scoped data, or fleet-only? Precedent
              from virtualization fleet perspective.
            </StackItem>
            <StackItem>
              <strong>Side panel vs full page:</strong> Default for hub drill-down; alerting exception with expand?
            </StackItem>
            <StackItem>
              <strong>Deterministic + AI in one list:</strong> Shared hub with type badges, or separate tabs?
            </StackItem>
            <StackItem>
              <strong>5.0 console wrap:</strong> Dynamic plugin listing Proposal CRs + stage actions — what maps to
              AnalysisResult / Execution / Verification status fields?
            </StackItem>
            <StackItem>
              <strong>Alert → Proposal:</strong> 5.0 UX assumes user-initiated from Alerting; eng still to decide
              webhook vs console API for Proposal creation.
            </StackItem>
            <StackItem>
              <strong>Kill switch placement:</strong> Administration, cluster settings, or operator config?
            </StackItem>
            <StackItem>
              <strong>RBAC for read-only users:</strong> Can view RCA but not remediate — block entry or show gated UI?
            </StackItem>
          </Stack>
        </StackItem>

        <StackItem>
          <Content component="small" className="pf-v6-u-color-200">
            Last updated June 2026 · OpenShift UXD · For discussion with Foday Kargbo, Shiri Mordechay, and stakeholders
          </Content>
        </StackItem>
      </Stack>
    </div>
  )
}

function FlexTitle({ domain, source }: { domain: string; source: string }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
      {domain}
      <LabelGroup>
        <Label color={source === 'ai-agent' ? 'blue' : 'grey'} isCompact>
          {source === 'ai-agent' ? 'AI agent' : 'Deterministic'}
        </Label>
        {domain === 'Observability' && (
          <Label color="green" isCompact>
            5.0 scope
          </Label>
        )}
        {domain !== 'Observability' && (
          <Label color="purple" isCompact>
            Post-5.0
          </Label>
        )}
      </LabelGroup>
    </span>
  )
}
