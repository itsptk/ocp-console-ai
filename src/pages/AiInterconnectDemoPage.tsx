import { Link } from 'react-router-dom'
import {
  Alert,
  Button,
  ButtonVariant,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Content,
  Divider,
  Flex,
  Label,
  Split,
  SplitItem,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { ExternalLinkAltIcon } from '@patternfly/react-icons'
import { TOUR_STEPS, tourPath } from '../walkthrough/tourConfig'
import './ai-interconnect-plan.css'
import './ai-interconnect-demo.css'

const STAKEHOLDERS = [
  {
    who: 'Foday Kargbo · Shiri Mordechay · OpenShift UXD',
    what: 'AI Hub detailed UX — Fleet Overview, Plans & Approvals, contextual alerting, remediation flows',
    link: 'https://kuklas.github.io/HPUX-Prototypes/core/observe/ai-hub',
    label: 'HPUX prototype',
  },
  {
    who: 'Vanessa Martini · PM, Observability',
    what: 'Agentic Workflows vision — fleet + single-cluster AI Hub tabs, domain integrations, approval inbox patterns',
    link: 'https://docs.google.com/document/d/1OBgocr7rtZpDQBfqDkQw9eq7OcsJOHCGWOTX71lAxY0/edit',
    label: 'PM prototype doc',
  },
  {
    who: 'Ju Lim · PM, OpenShift',
    what: 'Fleet Intelligence product artifacts — convergence strategy, plan → approve → execute tenets, UI workflows',
    link: 'https://github.com/julienlim/ocp-fleet-mgt-poc',
    label: 'Fleet PoC repo',
  },
]

const RESEARCH_THEMES = [
  {
    theme: 'Advisory first, agentic second',
    signal: 'Very strong',
    evidence:
      'Publix, APS, CGI: want RCA + commands + expected outputs — not auto-apply. R2DTS: observe only, no actions.',
    drives: '5.0 ships Analysis stage + manual Execution/Verification; Apply is gated post-5.0',
  },
  {
    theme: 'Sandbox / dev before production trust',
    signal: 'Strong',
    evidence:
      'Auto Owners Insurance, APS, NIL: willing to try Apply in sandbox/dev after 20–30 tests; production is later.',
    drives: 'Sandbox stage in remediation workflow; env labels on proposals (prod vs sandbox)',
  },
  {
    theme: 'Alert fatigue → real impact ranking',
    signal: 'Strong',
    evidence:
      'Auto Owners: tens of thousands of alerts. CGI + Auto Owners: rank by user impact and prod vs test env.',
    drives: 'Post-5.0 impact score + Recommendation Hub prioritization (not flat CR list)',
  },
  {
    theme: 'Audit trail for buy-in',
    signal: 'Strong',
    evidence:
      'APS: "what I would say in a courtroom." CS Day: regulators need immutable logs of agent actions.',
    drives: 'Audit log required for 5.0 legal compliance — not deferred',
  },
  {
    theme: 'Deterministic + AI in one place',
    signal: 'Moderate',
    evidence:
      'Penske, NIL: prefer deterministic for upgrades. Amadeus: fleet-scale planning with tenant exceptions.',
    drives: 'Post-5.0 Recommendation Hub merges AI proposals + Insights / fleet drift recs',
  },
]

export const AiInterconnectDemoPage = () => {
  return (
    <div className="co-console-subpage co-ai-plan co-ai-demo">
      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            AI interconnect demo walkthrough
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
            A synthesis walkthrough for recording — not a competing hub design. Builds on existing PM and UX prototypes,
            grounded in Summit 2026 customer research. Post-5.0 first, then 5.0 tech preview scoped from customer needs
            — backend informs feasibility, it does not define the experience.
          </Content>
        </SplitItem>
      </Split>

      <Stack hasGutter className="co-console-subpage__main">
        <StackItem>
          <Alert variant="info" title="What this is / isn't">
            <strong>Is:</strong> interconnect story, release scope, research rationale.{' '}
            <strong>Isn't:</strong> replacement for Foday/Shiri UX, Vanessa Martini observability PM designs, or Ju Lim
            fleet designs.
          </Alert>
        </StackItem>
        <StackItem>
          <Card>
            <CardHeader>
              <CardTitle>Existing prototypes to build on</CardTitle>
            </CardHeader>
            <CardBody>
              <Stack hasGutter>
                {STAKEHOLDERS.map((s, i) => (
                  <StackItem key={s.who}>
                    {i > 0 && <Divider className="pf-v6-u-mb-md" />}
                    <div className="co-ai-demo__stakeholder">
                      <Title headingLevel="h4" size="md">
                        {s.who}
                      </Title>
                      <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                        {s.what}
                      </Content>
                      <Button
                        className="pf-v6-u-mt-sm"
                        variant={ButtonVariant.link}
                        isInline
                        icon={<ExternalLinkAltIcon />}
                        iconPosition="end"
                        component="a"
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {s.label}
                      </Button>
                    </div>
                  </StackItem>
                ))}
              </Stack>
            </CardBody>
          </Card>
        </StackItem>

        <StackItem>
          <Card>
            <CardHeader>
              <CardTitle>Customer research grounding (Summit 2026)</CardTitle>
            </CardHeader>
            <CardBody>
              <Content component="p" className="pf-v6-u-mb-md">
                <a
                  href="https://docs.google.com/document/d/1lriPFrreMq1d1qFiTNv0u-kEYfkaR8mWAKaSkstnqVo/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Summit 2026 OpenShift UXD notes &amp; sentiment analysis
                </a>
              </Content>
              <div className="co-ai-demo__research-grid">
                {RESEARCH_THEMES.map((r) => (
                  <div key={r.theme} className="co-ai-demo__research-card">
                    <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <Title headingLevel="h4" size="md">
                        {r.theme}
                      </Title>
                      <Label color="blue" isCompact>
                        {r.signal}
                      </Label>
                    </Flex>
                    <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                      {r.evidence}
                    </Content>
                    <Content component="p" className="pf-v6-u-mt-sm">
                      <strong>Decision:</strong> {r.drives}
                    </Content>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </StackItem>

        <StackItem>
          <Card>
            <CardHeader>
              <CardTitle>Interactive walkthrough</CardTitle>
            </CardHeader>
            <CardBody>
              <Content component="p">
                Each step opens a real prototype page in the console — not a wireframe. Use the toggle to switch between
                post-5.0 vision and 5.0 tech preview while you record.
              </Content>
              <div className="co-ai-demo__tour-launch pf-v6-u-mt-md">
                <Link to={tourPath('post-50', 1)}>
                  <Button variant={ButtonVariant.primary}>Start with Post-5.0 vision</Button>
                </Link>
                <Link to={tourPath('tech-preview', 1)}>
                  <Button variant={ButtonVariant.secondary}>Jump to 5.0 tech preview</Button>
                </Link>
              </div>
              <Divider className="pf-v6-u-my-lg" />
              <Title headingLevel="h4" size="md">
                Post-5.0 steps
              </Title>
              <ol className="co-ai-demo__tour-list pf-v6-u-mt-sm">
                {TOUR_STEPS['post-50'].map((s, i) => (
                  <li key={s.title}>
                    <Link to={tourPath('post-50', i + 1)}>{s.title}</Link>
                  </li>
                ))}
              </ol>
              <Title headingLevel="h4" size="md" className="pf-v6-u-mt-lg">
                5.0 tech preview steps
              </Title>
              <ol className="co-ai-demo__tour-list pf-v6-u-mt-sm">
                {TOUR_STEPS['tech-preview'].map((s, i) => (
                  <li key={s.title}>
                    <Link to={tourPath('tech-preview', i + 1)}>{s.title}</Link>
                  </li>
                ))}
              </ol>
            </CardBody>
          </Card>
        </StackItem>

        <StackItem>
          <Content component="small" className="co-ai-demo__footer pf-v6-u-color-200">
            Full architecture reference: <Link to="/ai-interconnect-plan">AI interconnect plan</Link> · Prototype
            concepts: <Link to="/ai-troubleshooting-hub">AI Troubleshooting Hub</Link> ·{' '}
            <Link to="/administration/agent-audit-log">Agent Audit Log</Link>
          </Content>
        </StackItem>
      </Stack>
    </div>
  )
}
