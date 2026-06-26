import { useState } from 'react'
import {
  Button,
  ButtonVariant,
  Content,
  ExpandableSection,
  Flex,
  FlexItem,
  Label,
  LabelGroup,
  Radio,
  Stack,
  StackItem,
  Tab,
  Tabs,
  TabTitleText,
  Title,
} from '@patternfly/react-core'
import {
  CheckCircleIcon,
  CopyIcon,
  ExclamationCircleIcon,
  InfoCircleIcon,
} from '@patternfly/react-icons'
import { LightspeedMark } from '../components/lightspeed/LightspeedMark'
import { useLightspeedUi } from '../state/useLightspeedUi'
import './proposal-detail.css'

const STAGES = ['Analysis', 'Execution', 'Verification'] as const

const TIMELINE = [
  {
    title: 'Queried primary etcd health metrics',
    detail: 'openshift-etcd · gRPC failure rate spike detected',
    duration: '340ms',
  },
  {
    title: 'Matched correlated NetworkPolicy change',
    detail: 'Correlator graph · deny-all-ingress revision 14',
    duration: '6.2s',
  },
]

const COMMANDS = `oc get networkpolicy -n openshift-etcd
oc annotate networkpolicy deny-all-ingress policy-change/reason=rollback`

export const AgenticProposalDetailPage = () => {
  const { openWithContext } = useLightspeedUi()
  const [activeStage, setActiveStage] = useState(1)
  const [evidenceOpen, setEvidenceOpen] = useState(true)
  const [logsOpen, setLogsOpen] = useState(false)
  const [timelineTab, setTimelineTab] = useState<string | number>(0)
  const [executionApproved, setExecutionApproved] = useState(false)

  return (
    <div className="co-console-subpage co-proposal-detail">
      <div className="co-proposal-detail__header">
        <Content component="small" className="pf-v6-u-color-200">
          <a href="/ai-interconnect-demo/tour/tech-preview/1">Proposals & approvals</a> › etcd-alert-followup
        </Content>
        <Flex className="pf-v6-u-mt-sm" gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
          <ExclamationCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--danger--default)' }} />
          <Title headingLevel="h1" size="2xl">
            etcdHighNumberOfFailedGRPCRequests
          </Title>
        </Flex>
        <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
          This alert indicates elevated failed gRPC requests to etcd on prod-east-2.
        </Content>
        <LabelGroup className="pf-v6-u-mt-sm">
          <Label color="purple">Awaiting execution approval</Label>
          <Label color="blue">Observability</Label>
          <Label color="red">Critical</Label>
          <Label variant="outline">prod</Label>
          <Label variant="outline">prod-east-2</Label>
        </LabelGroup>
      </div>

      <div className="co-console-subpage__main">
        <div className="co-proposal-detail__scope-trim pf-v6-u-mb-lg">
          <Title headingLevel="h3" size="md">
            5.0 scope — trimmed vs post-5.0
          </Title>
          <ul className="co-proposal-detail__scope-trim-list">
            <li>
              <strong>Single cluster</strong> — prod-east-2 only; no fleet targets or multicluster apply
            </li>
            <li>
              <strong>Severity + environment</strong> — no impact score badge
            </li>
            <li>
              <strong>Observability only</strong> — ACS and Pipelines scenarios are post-5.0
            </li>
          </ul>
        </div>

        <div className="co-proposal-detail__stage-bar">
          {STAGES.map((stage, i) => (
            <Button
              key={stage}
              variant={i === activeStage ? ButtonVariant.primary : ButtonVariant.secondary}
              onClick={() => setActiveStage(i)}
              icon={i < activeStage || (i === 0) ? <CheckCircleIcon /> : undefined}
              size="sm"
            >
              {stage}
              {i === 0 && ' complete'}
              {i === 1 && !executionApproved && ' · manual'}
            </Button>
          ))}
        </div>

        <Stack hasGutter>
          <StackItem>
            <div className="co-proposal-detail__insights">
              <div className="co-proposal-detail__insights-title">
                <LightspeedMark size={16} />
                AI insights
              </div>
              <Content component="p">
                A NetworkPolicy change applied 2 hours ago blocked monitoring traffic to etcd on prod-east-2. Failed
                gRPC requests spiked within 4 minutes, matching the Correlator pattern for policy-induced etcd
                isolation.
              </Content>
            </div>
          </StackItem>

          <StackItem>
            <ExpandableSection toggleText="Root cause analysis" isExpanded>
              <div className="co-proposal-detail__rca-finding pf-v6-u-mt-md">
                <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                  <Content component="p" className="pf-v6-u-mb-0">
                    <strong>Finding:</strong> Policy <strong>deny-all-ingress</strong> revision 14 blocks ingress from
                    the monitoring namespace. etcd gRPC health checks fail, triggering{' '}
                    <strong>etcdHighNumberOfFailedGRPCRequests</strong>.
                  </Content>
                  <Button variant={ButtonVariant.plain} aria-label="Copy finding">
                    <CopyIcon />
                  </Button>
                </Flex>
                <LabelGroup className="pf-v6-u-mt-md">
                  <Label color="green">Confidence: 94%</Label>
                  <Label variant="outline">Smart analysis</Label>
                  <Label color="green" icon={<CheckCircleIcon />}>
                    Acknowledged
                  </Label>
                </LabelGroup>
              </div>
            </ExpandableSection>
          </StackItem>

          <StackItem>
            <ExpandableSection
              toggleText={evidenceOpen ? 'Hide supporting evidence' : 'Show supporting evidence'}
              isExpanded={evidenceOpen}
              onToggle={(_e, v) => setEvidenceOpen(v)}
            >
              <Tabs
                activeKey={timelineTab}
                onSelect={(_e, key) => setTimelineTab(key)}
                aria-label="Evidence views"
                className="pf-v6-u-mt-md"
              >
                <Tab eventKey={0} title={<TabTitleText>Investigation timeline</TabTitleText>}>
                  <ul className="co-proposal-detail__timeline pf-v6-u-mt-md">
                    {TIMELINE.map((step) => (
                      <li key={step.title}>
                        <Content component="p" className="pf-v6-u-mb-xs">
                          <strong>{step.title}</strong>
                        </Content>
                        <Content component="small" className="pf-v6-u-color-200">
                          {step.detail}
                        </Content>
                        <Content component="small" className="pf-v6-u-color-200">
                          {step.duration}
                        </Content>
                      </li>
                    ))}
                  </ul>
                </Tab>
                <Tab eventKey={1} title={<TabTitleText>Topology view</TabTitleText>}>
                  <Content component="p" className="pf-v6-u-mt-md pf-v6-u-color-200">
                    Correlator topology: NetworkPolicy → etcd → monitoring alerts (demo).
                  </Content>
                </Tab>
              </Tabs>

              <ExpandableSection
                toggleText="Raw analysis logs"
                isExpanded={logsOpen}
                onToggle={(_e, v) => setLogsOpen(v)}
                className="pf-v6-u-mt-md"
              >
                <pre className="pf-v6-u-mt-sm pf-v6-u-font-family-mono pf-v6-u-font-size-sm pf-v6-u-color-200">
                  {`INFO  Analysis agent=smart stage=Analysis namespace=openshift-etcd
DEBUG Correlator matched policy revision 14 -> alert etcdHighNumberOfFailedGRPCRequests`}
                </pre>
              </ExpandableSection>
            </ExpandableSection>
          </StackItem>

          {activeStage >= 1 && (
            <StackItem>
              <ExpandableSection toggleText="Suggested remediation plans" isExpanded>
                <div className="co-proposal-detail__plan-card pf-v6-u-mt-md">
                  <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                    <Radio id="plan-1" name="plan" label="" isChecked />
                    <FlexItem flex={{ default: 'flex_1' }}>
                      <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
                        <Title headingLevel="h3" size="md">
                          Plan 1: Roll back NetworkPolicy to v2.1.0
                        </Title>
                        <Label color="purple" icon={<LightspeedMark size={12} />}>
                          Recommended by AI
                        </Label>
                      </Flex>
                      <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                        Revert deny-all-ingress and verify etcd gRPC health recovers on this cluster. Advisory-first —
                        copy commands or approve execution when ready.
                      </Content>
                      <div className="co-proposal-detail__single-cluster pf-v6-u-mt-md">
                        <Content component="small" className="pf-v6-u-color-200 pf-v6-u-mb-sm">
                          <strong>Scope (single cluster)</strong> — post-5.0 adds fleet target checkboxes and
                          multicluster apply
                        </Content>
                        <Label variant="outline">prod-east-2</Label>
                      </div>
                      <pre className="pf-v6-u-mt-md pf-v6-u-font-family-mono pf-v6-u-font-size-sm">{COMMANDS}</pre>
                      <Content component="small" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                        Created 2 hours ago by Lightspeed AI Agent · Analysis automatic, Execution manual per
                        ApprovalPolicy
                      </Content>
                      <Flex className="pf-v6-u-mt-md" gap={{ default: 'gapMd' }} flexWrap={{ default: 'wrap' }}>
                        <Button
                          variant={ButtonVariant.primary}
                          onClick={() => setExecutionApproved(true)}
                          isDisabled={executionApproved}
                        >
                          {executionApproved ? 'Execution approved' : 'Approve execution'}
                        </Button>
                        <Button variant={ButtonVariant.secondary}>Copy commands</Button>
                        <Button
                          variant={ButtonVariant.link}
                          icon={<LightspeedMark size={14} />}
                          onClick={() =>
                            openWithContext({
                              source: 'proposal-detail',
                              title: 'etcdHighNumberOfFailedGRPCRequests',
                              summary: 'Roll back NetworkPolicy deny-all-ingress on prod-east-2.',
                              suggestedPrompt:
                                'Help me verify etcd gRPC health after rolling back the NetworkPolicy change.',
                            })
                          }
                        >
                          Discuss with Lightspeed
                        </Button>
                      </Flex>
                    </FlexItem>
                  </Flex>
                </div>
              </ExpandableSection>
            </StackItem>
          )}

          {activeStage === 2 && (
            <StackItem>
              <div className="co-proposal-detail__rca-finding">
                <Title headingLevel="h3" size="md">
                  Verification
                </Title>
                <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                  {executionApproved
                    ? 'Post-execution checks: confirm etcd gRPC error rate returns to baseline and alert resolves.'
                    : 'Locked until execution is approved.'}
                </Content>
              </div>
            </StackItem>
          )}

          <StackItem>
            <Content component="small" className="co-proposal-detail__footer-note">
              <InfoCircleIcon className="pf-v6-u-mr-xs" />
              Always review AI-generated content prior to use.
            </Content>
          </StackItem>
        </Stack>
      </div>
    </div>
  )
}
