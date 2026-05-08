import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Breadcrumb,
  BreadcrumbItem,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListGroup,
  DescriptionListTerm,
  Flex,
  Grid,
  GridItem,
  Label,
  Stack,
  StackItem,
  Tab,
  Tabs,
  TabTitleText,
  Title,
} from '@patternfly/react-core'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InfoCircleIcon,
  UserIcon,
} from '@patternfly/react-icons'
import { AUDIT_LOG_BY_SESSION_ID } from '../data/seedAgentAuditLog'
import type { AuditEntry } from '../data/seedAgentAuditLog'

const tsFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  timeZoneName: 'short',
})

function formatTs(ts: string | null) {
  if (!ts) return '—'
  return tsFmt.format(new Date(ts))
}

function outcomeLabel(outcome: AuditEntry['decisionOutcome']) {
  const map: Record<AuditEntry['decisionOutcome'], { color: React.ComponentProps<typeof Label>['color']; text: string }> = {
    autonomous: { color: 'blue', text: 'Autonomous' },
    approved: { color: 'green', text: 'Approved' },
    rejected: { color: 'red', text: 'Rejected' },
    modified: { color: 'orange', text: 'Modified' },
    deferred: { color: 'purple', text: 'Deferred' },
  }
  const { color, text } = map[outcome]
  return <Label color={color}>{text}</Label>
}

function riskLabel(risk: AuditEntry['riskLevel']) {
  const map: Record<AuditEntry['riskLevel'], { color: React.ComponentProps<typeof Label>['color']; icon: React.ReactNode }> = {
    low: { color: 'green', icon: <CheckCircleIcon /> },
    medium: { color: 'orange', icon: <ExclamationTriangleIcon /> },
    high: { color: 'red', icon: <ExclamationCircleIcon /> },
    critical: { color: 'red', icon: <ExclamationCircleIcon /> },
  }
  const { color, icon } = map[risk]
  return (
    <Label color={color} icon={icon} variant={risk === 'critical' ? 'filled' : 'outline'}>
      {risk.charAt(0).toUpperCase() + risk.slice(1)}
    </Label>
  )
}

function StatCard({ title, value, subtitle, icon }: { title: string; value: string | number; subtitle?: string; icon?: React.ReactNode }) {
  return (
    <Card isFullHeight isCompact>
      <CardHeader>
        <CardTitle>
          <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
            {icon}
            <span>{title}</span>
          </Flex>
        </CardTitle>
      </CardHeader>
      <CardBody>
        <Title headingLevel="h3" size="2xl">
          {value}
        </Title>
        {subtitle && (
          <span className="pf-v6-u-color-200 pf-v6-u-font-size-sm">{subtitle}</span>
        )}
      </CardBody>
    </Card>
  )
}

export const AgentAuditLogDetailsPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>()
  const entry = sessionId ? AUDIT_LOG_BY_SESSION_ID[sessionId] : undefined

  const [activeTab, setActiveTab] = useState<string | number>(0)

  if (!entry) {
    return <Navigate to="/administration/agent-audit-log" replace />
  }

  return (
    <div className="co-netpol-detail-page">
      <Breadcrumb className="co-netpol-detail-breadcrumb">
        <BreadcrumbItem>
          <Link to="/administration/agent-audit-log">Agent Audit Log</Link>
        </BreadcrumbItem>
        <BreadcrumbItem isActive>{entry.sessionId}</BreadcrumbItem>
      </Breadcrumb>

      <div className="co-netpol-detail-header">
        <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsFlexStart' }} flexWrap={{ default: 'wrap' }} gap={{ default: 'gapMd' }}>
          <div>
            <Title headingLevel="h1" size="2xl">
              {entry.sessionId}
            </Title>
            <Flex gap={{ default: 'gapMd' }} className="pf-v6-u-mt-sm" alignItems={{ default: 'alignItemsCenter' }}>
              <Label color="grey" isCompact>{entry.agentId}</Label>
              {outcomeLabel(entry.decisionOutcome)}
              {riskLabel(entry.riskLevel)}
            </Flex>
          </div>
          <span className="pf-v6-u-color-200 pf-v6-u-font-size-sm">{formatTs(entry.timestamp)}</span>
        </Flex>
      </div>

      <Stack>
      <StackItem>
        <Tabs
          className="co-netpol-detail-tabs"
          activeKey={activeTab}
          onSelect={(_e, k) => setActiveTab(k)}
        >
          {/* ── Tab 1: Identity & Authorization ── */}
          <Tab eventKey={0} title={<TabTitleText>Identity &amp; Authorization</TabTitleText>}>
            <div className="co-pod-detail-tab-body">
              <Grid hasGutter>
                <GridItem span={12} md={6}>
                  <Card>
                    <CardHeader><CardTitle>Identity</CardTitle></CardHeader>
                    <CardBody>
                      <DescriptionList isCompact isHorizontal horizontalTermWidthModifier={{ default: '18ch' }}>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Agent ID</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code>{entry.agentId}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Principal</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code className="pf-v6-u-font-size-sm" style={{ wordBreak: 'break-all' }}>{entry.principal}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Auth scope</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code className="pf-v6-u-font-size-sm">{entry.authScope}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Session ID</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code>{entry.sessionId}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Timestamp</DescriptionListTerm>
                          <DescriptionListDescription>{formatTs(entry.timestamp)}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Risk level</DescriptionListTerm>
                          <DescriptionListDescription>{riskLabel(entry.riskLevel)}</DescriptionListDescription>
                        </DescriptionListGroup>
                      </DescriptionList>
                    </CardBody>
                  </Card>
                </GridItem>
                <GridItem span={12} md={6}>
                  <Card>
                    <CardHeader><CardTitle>Inference metadata</CardTitle></CardHeader>
                    <CardBody>
                      <DescriptionList isCompact isHorizontal horizontalTermWidthModifier={{ default: '18ch' }}>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Model version</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code className="pf-v6-u-font-size-sm">{entry.modelVersion}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Inference ID</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code className="pf-v6-u-font-size-sm">{entry.inferenceId}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Delegation depth</DescriptionListTerm>
                          <DescriptionListDescription>{entry.delegationDepth}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Parameter changes</DescriptionListTerm>
                          <DescriptionListDescription>
                            {entry.parameterChanges.length === 0 ? (
                              <span className="pf-v6-u-color-200">None</span>
                            ) : (
                              <Stack>
                                {entry.parameterChanges.map((p, i) => (
                                  <StackItem key={i}>
                                    <code className="pf-v6-u-font-size-sm">{p}</code>
                                  </StackItem>
                                ))}
                              </Stack>
                            )}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                      </DescriptionList>
                    </CardBody>
                  </Card>
                </GridItem>
              </Grid>
            </div>
          </Tab>

          {/* ── Tab 2: Actions & Reasoning ── */}
          <Tab eventKey={1} title={<TabTitleText>Actions &amp; Reasoning</TabTitleText>}>
            <div className="co-pod-detail-tab-body">
              <Stack hasGutter>
                <StackItem>
                  <Card>
                    <CardHeader><CardTitle>Triggering condition</CardTitle></CardHeader>
                    <CardBody>{entry.triggeringCondition}</CardBody>
                  </Card>
                </StackItem>
                <StackItem>
                  <Card>
                    <CardHeader><CardTitle>Prompt input</CardTitle></CardHeader>
                    <CardBody>
                      <div
                        className="pf-v6-u-font-size-sm"
                        style={{
                          background: 'var(--pf-t--global--background--color--secondary--default)',
                          borderRadius: 4,
                          padding: '12px 16px',
                          fontFamily: 'var(--pf-t--global--font--family--mono)',
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {entry.promptInput}
                      </div>
                    </CardBody>
                  </Card>
                </StackItem>
                <StackItem>
                  <Card>
                    <CardHeader><CardTitle>Agent reasoning</CardTitle></CardHeader>
                    <CardBody>{entry.agentReasoning}</CardBody>
                  </Card>
                </StackItem>
                <StackItem>
                  <Card>
                    <CardHeader><CardTitle>Decision logic</CardTitle></CardHeader>
                    <CardBody>{entry.decisionLogic}</CardBody>
                  </Card>
                </StackItem>
                <StackItem>
                  <Grid hasGutter>
                    <GridItem span={12} md={4}>
                      <Card isFullHeight>
                        <CardHeader><CardTitle>Tools called</CardTitle></CardHeader>
                        <CardBody>
                          <ol className="pf-v6-u-font-size-sm" style={{ paddingLeft: '1.2em', margin: 0 }}>
                            {entry.toolsCalled.map((t, i) => (
                              <li key={i}><code>{t}</code></li>
                            ))}
                          </ol>
                        </CardBody>
                      </Card>
                    </GridItem>
                    <GridItem span={12} md={4}>
                      <Card isFullHeight>
                        <CardHeader><CardTitle>Actions taken</CardTitle></CardHeader>
                        <CardBody>
                          <ol className="pf-v6-u-font-size-sm" style={{ paddingLeft: '1.2em', margin: 0 }}>
                            {entry.actionsTaken.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ol>
                        </CardBody>
                      </Card>
                    </GridItem>
                    <GridItem span={12} md={4}>
                      <Card isFullHeight>
                        <CardHeader><CardTitle>Downstream effects</CardTitle></CardHeader>
                        <CardBody>
                          <ol className="pf-v6-u-font-size-sm" style={{ paddingLeft: '1.2em', margin: 0 }}>
                            {entry.downstreamEffects.map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ol>
                        </CardBody>
                      </Card>
                    </GridItem>
                  </Grid>
                </StackItem>
              </Stack>
            </div>
          </Tab>

          {/* ── Tab 3: Delegation Chain ── */}
          <Tab eventKey={2} title={<TabTitleText>Delegation Chain</TabTitleText>}>
            <div className="co-pod-detail-tab-body">
              {entry.delegationChain.length === 0 ? (
                <Card>
                  <CardBody>
                    <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapMd' }}>
                      <InfoCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--info--default)' }} />
                      <span>This action was performed directly by <code>{entry.agentId}</code> with no sub-agent delegation (depth: 0).</span>
                    </Flex>
                  </CardBody>
                </Card>
              ) : (
                <Stack hasGutter>
                  <StackItem>
                    <Card>
                      <CardHeader>
                        <CardTitle>Delegation depth: {entry.delegationDepth}</CardTitle>
                      </CardHeader>
                      <CardBody>
                        {/* Visual chain */}
                        <Flex alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }} gap={{ default: 'gapSm' }} className="pf-v6-u-mb-lg">
                          <Label color="blue" icon={<UserIcon />}>{entry.agentId} (orchestrator)</Label>
                            {entry.delegationChain.map((hop, i) => (
                            <>
                              <ArrowRightIcon key={`arrow-${i}`} style={{ color: 'var(--pf-t--global--icon--color--default)' }} />
                              <Label key={`hop-${i}`} color="teal" icon={<UserIcon />}>{hop.agentId}</Label>
                            </>
                          ))}
                        </Flex>
                        {/* Detail table */}
                        <Table aria-label="Delegation chain" variant="compact">
                          <Thead>
                            <Tr>
                              <Th>Hop</Th>
                              <Th>Agent ID</Th>
                              <Th>Role</Th>
                              <Th>Timestamp</Th>
                              <Th>Action</Th>
                            </Tr>
                          </Thead>
                          <Tbody>
                            <Tr>
                              <Td>0 (origin)</Td>
                              <Td><code>{entry.agentId}</code></Td>
                              <Td>Orchestrator</Td>
                              <Td>{formatTs(entry.timestamp)}</Td>
                              <Td>Initiated delegation</Td>
                            </Tr>
                            {entry.delegationChain.map((hop, i) => (
                              <Tr key={i}>
                                <Td>{i + 1}</Td>
                                <Td><code>{hop.agentId}</code></Td>
                                <Td>{hop.role}</Td>
                                <Td>{formatTs(hop.timestamp)}</Td>
                                <Td>{hop.action}</Td>
                              </Tr>
                            ))}
                          </Tbody>
                        </Table>
                      </CardBody>
                    </Card>
                  </StackItem>
                </Stack>
              )}
            </div>
          </Tab>

          {/* ── Tab 4: Behavioral Telemetry ── */}
          <Tab eventKey={3} title={<TabTitleText>Behavioral Telemetry</TabTitleText>}>
            <div className="co-pod-detail-tab-body">
              <Stack hasGutter>
                <StackItem>
                  <Grid hasGutter>
                    <GridItem span={12} sm={6} md={4} xl={2}>
                      <StatCard
                        title="Tool invocation rate"
                        value={entry.toolInvocationRate}
                        subtitle="calls / session"
                        icon={<InfoCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--info--default)' }} />}
                      />
                    </GridItem>
                    <GridItem span={12} sm={6} md={4} xl={2}>
                      <StatCard
                        title="Permission escalations"
                        value={entry.permissionEscalationRate}
                        subtitle="escalations triggered"
                        icon={
                          entry.permissionEscalationRate > 0
                            ? <ExclamationTriangleIcon style={{ color: 'var(--pf-t--global--icon--color--status--warning--default)' }} />
                            : <CheckCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--success--default)' }} />
                        }
                      />
                    </GridItem>
                    <GridItem span={12} sm={6} md={4} xl={2}>
                      <StatCard
                        title="Cross-boundary calls"
                        value={entry.crossBoundaryCalls}
                        subtitle="namespace / cluster boundaries"
                        icon={
                          entry.crossBoundaryCalls > 0
                            ? <ExclamationTriangleIcon style={{ color: 'var(--pf-t--global--icon--color--status--warning--default)' }} />
                            : <CheckCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--success--default)' }} />
                        }
                      />
                    </GridItem>
                    <GridItem span={12} sm={6} md={4} xl={2}>
                      <StatCard
                        title="Delegation depth"
                        value={entry.delegationDepth}
                        subtitle="sub-agent hops"
                        icon={<InfoCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--info--default)' }} />}
                      />
                    </GridItem>
                    <GridItem span={12} sm={6} md={4} xl={2}>
                      <StatCard
                        title="Exception rate"
                        value={entry.exceptionRate}
                        subtitle="exceptions caught"
                        icon={
                          entry.exceptionRate > 0
                            ? <ExclamationCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--danger--default)' }} />
                            : <CheckCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--success--default)' }} />
                        }
                      />
                    </GridItem>
                  </Grid>
                </StackItem>
                <StackItem>
                  <Card>
                    <CardHeader><CardTitle>Signal summary</CardTitle></CardHeader>
                    <CardBody>
                      <DescriptionList isCompact isHorizontal horizontalTermWidthModifier={{ default: '22ch' }}>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Tool invocation rate</DescriptionListTerm>
                          <DescriptionListDescription>
                            {entry.toolInvocationRate} tool calls during this session
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Permission escalation rate</DescriptionListTerm>
                          <DescriptionListDescription>
                            {entry.permissionEscalationRate === 0
                              ? 'No escalations — agent operated within assigned scope'
                              : `${entry.permissionEscalationRate} escalation(s) — scope boundary crossed`}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Cross-boundary calls</DescriptionListTerm>
                          <DescriptionListDescription>
                            {entry.crossBoundaryCalls === 0
                              ? 'No cross-namespace or cross-cluster calls'
                              : `${entry.crossBoundaryCalls} cross-boundary call(s) detected`}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Delegation depth</DescriptionListTerm>
                          <DescriptionListDescription>
                            {entry.delegationDepth === 0
                              ? 'Direct execution — no sub-agent delegation'
                              : `${entry.delegationDepth} level(s) of sub-agent delegation`}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Exception rate</DescriptionListTerm>
                          <DescriptionListDescription>
                            {entry.exceptionRate === 0
                              ? 'No exceptions'
                              : `${entry.exceptionRate} exception(s) caught during session`}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                      </DescriptionList>
                    </CardBody>
                  </Card>
                </StackItem>
              </Stack>
            </div>
          </Tab>

          {/* ── Tab 5: Human Review ── */}
          <Tab eventKey={4} title={<TabTitleText>Human Review</TabTitleText>}>
            <div className="co-pod-detail-tab-body">
              {entry.decisionOutcome === 'autonomous' ? (
                <Card>
                  <CardBody>
                    <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapMd' }}>
                      <CheckCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--success--default)' }} />
                      <span>
                        This action was completed <strong>autonomously</strong> without human review. No escalation conditions
                        were triggered; the risk score and confidence level remained within autonomous operating thresholds.
                      </span>
                    </Flex>
                  </CardBody>
                </Card>
              ) : (
                <Stack hasGutter>
                  <StackItem>
                    <Grid hasGutter>
                      <GridItem span={12} md={6}>
                        <Card isFullHeight>
                          <CardHeader><CardTitle>Escalation</CardTitle></CardHeader>
                          <CardBody>
                            <DescriptionList isCompact isHorizontal horizontalTermWidthModifier={{ default: '20ch' }}>
                              <DescriptionListGroup>
                                <DescriptionListTerm>Escalation trigger</DescriptionListTerm>
                                <DescriptionListDescription>
                                  {entry.escalationTrigger ?? '—'}
                                </DescriptionListDescription>
                              </DescriptionListGroup>
                              <DescriptionListGroup>
                                <DescriptionListTerm>Decision outcome</DescriptionListTerm>
                                <DescriptionListDescription>
                                  {outcomeLabel(entry.decisionOutcome)}
                                </DescriptionListDescription>
                              </DescriptionListGroup>
                            </DescriptionList>
                          </CardBody>
                        </Card>
                      </GridItem>
                      <GridItem span={12} md={6}>
                        <Card isFullHeight>
                          <CardHeader><CardTitle>Reviewer</CardTitle></CardHeader>
                          <CardBody>
                            <DescriptionList isCompact isHorizontal horizontalTermWidthModifier={{ default: '20ch' }}>
                              <DescriptionListGroup>
                                <DescriptionListTerm>Reviewer identity</DescriptionListTerm>
                                <DescriptionListDescription>
                                  {entry.reviewerIdentity ? (
                                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                                      <UserIcon />
                                      <span>{entry.reviewerIdentity}</span>
                                    </Flex>
                                  ) : '—'}
                                </DescriptionListDescription>
                              </DescriptionListGroup>
                              <DescriptionListGroup>
                                <DescriptionListTerm>Reviewer role</DescriptionListTerm>
                                <DescriptionListDescription>
                                  {entry.reviewerRole ?? '—'}
                                </DescriptionListDescription>
                              </DescriptionListGroup>
                              <DescriptionListGroup>
                                <DescriptionListTerm>Review timestamp</DescriptionListTerm>
                                <DescriptionListDescription>
                                  {formatTs(entry.reviewTimestamp)}
                                </DescriptionListDescription>
                              </DescriptionListGroup>
                            </DescriptionList>
                          </CardBody>
                        </Card>
                      </GridItem>
                    </Grid>
                  </StackItem>
                  <StackItem>
                    <Card>
                      <CardHeader><CardTitle>Agent recommendation vs. final action</CardTitle></CardHeader>
                      <CardBody>
                        <Grid hasGutter>
                          <GridItem span={12} md={5}>
                            <Stack hasGutter>
                              <StackItem>
                                <Label color="blue" isCompact>Agent recommendation</Label>
                              </StackItem>
                              <StackItem>
                                <div
                                  style={{
                                    background: 'var(--pf-t--global--background--color--secondary--default)',
                                    borderRadius: 4,
                                    padding: '10px 14px',
                                    fontSize: '0.875rem',
                                  }}
                                >
                                  {entry.agentRecommendation}
                                </div>
                              </StackItem>
                            </Stack>
                          </GridItem>
                          <GridItem span={12} md={2}>
                            <Flex
                              justifyContent={{ default: 'justifyContentCenter' }}
                              alignItems={{ default: 'alignItemsCenter' }}
                              style={{ height: '100%' }}
                            >
                              <ArrowRightIcon style={{ color: 'var(--pf-t--global--icon--color--default)' }} />
                            </Flex>
                          </GridItem>
                          <GridItem span={12} md={5}>
                            <Stack hasGutter>
                              <StackItem>
                                <Label
                                  color={
                                    entry.decisionOutcome === 'approved' ? 'green'
                                    : entry.decisionOutcome === 'rejected' ? 'red'
                                    : entry.decisionOutcome === 'modified' ? 'orange'
                                    : 'purple'
                                  }
                                  isCompact
                                >
                                  Final action ({entry.decisionOutcome})
                                </Label>
                              </StackItem>
                              <StackItem>
                                <div
                                  style={{
                                    background: 'var(--pf-t--global--background--color--secondary--default)',
                                    borderRadius: 4,
                                    padding: '10px 14px',
                                    fontSize: '0.875rem',
                                  }}
                                >
                                  {entry.finalAction}
                                </div>
                              </StackItem>
                            </Stack>
                          </GridItem>
                        </Grid>
                      </CardBody>
                    </Card>
                  </StackItem>
                </Stack>
              )}
            </div>
          </Tab>
        </Tabs>
      </StackItem>
      </Stack>
    </div>
  )
}
