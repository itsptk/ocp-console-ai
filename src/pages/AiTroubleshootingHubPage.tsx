import {
  Alert,
  AlertActionCloseButton,
  Button,
  ButtonVariant,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Content,
  ExpandableSection,
  Flex,
  FlexItem,
  Grid,
  GridItem,
  Label,
  LabelGroup,
  Progress,
  ProgressSize,
  Split,
  SplitItem,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InfoCircleIcon,
} from '@patternfly/react-icons'
import { useState } from 'react'
import { LightspeedMark } from '../components/lightspeed/LightspeedMark'
import { useLightspeedUi } from '../state/useLightspeedUi'

const MOCK_CLUSTERS = [
  {
    name: 'prod-east-2',
    region: 'AWS us-east-2',
    status: 'Critical' as const,
    env: 'prod',
    criticalAlerts: 3,
    warningAlerts: 1,
    version: 'v4.15.8',
    nodes: 24,
  },
  {
    name: 'stg-central',
    region: 'GCP us-central-1',
    status: 'Degraded' as const,
    env: 'staging',
    criticalAlerts: 0,
    warningAlerts: 2,
    version: 'v4.15.6',
    nodes: 12,
  },
  {
    name: 'prod-west-1',
    region: 'AWS us-west-1',
    status: 'Healthy' as const,
    env: 'prod',
    criticalAlerts: 0,
    warningAlerts: 0,
    version: 'v4.15.8',
    nodes: 18,
  },
  {
    name: 'dr-secondary',
    region: 'Azure eastus',
    status: 'Degraded' as const,
    env: 'prod',
    criticalAlerts: 1,
    warningAlerts: 1,
    version: 'v4.14.12',
    nodes: 8,
  },
  {
    name: 'sandbox-dev',
    region: 'AWS us-east-1',
    status: 'Healthy' as const,
    env: 'staging',
    criticalAlerts: 0,
    warningAlerts: 0,
    version: 'v4.16.0-ec.2',
    nodes: 6,
  },
]

function statusLabelColor(status: (typeof MOCK_CLUSTERS)[number]['status']) {
  switch (status) {
    case 'Critical':
      return 'red'
    case 'Degraded':
      return 'orange'
    default:
      return 'green'
  }
}

export const AiTroubleshootingHubPage = () => {
  const [analysisOpen, setAnalysisOpen] = useState(true)
  const [clustersOpen, setClustersOpen] = useState(true)
  const [dismissed, setDismissed] = useState<Record<string, boolean>>({})
  const { openWithContext } = useLightspeedUi()

  return (
    <div className="co-console-subpage">
      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            AI Troubleshooting Hub
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
            Coordinate autonomous AI investigations, evidence collection, and guided remediation workflows for
            observability incidents from one hub.
          </Content>
        </SplitItem>
      </Split>

      <Stack hasGutter className="co-console-subpage__main">
      <StackItem>
        <ExpandableSection
          toggleText="Autonomous analysis"
          isExpanded={analysisOpen}
          onToggle={(_e, expanded) => setAnalysisOpen(expanded)}
        >
          <Stack hasGutter className="pf-v6-u-mt-md">
            <StackItem>
              <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
                <FlexItem>
                  <Content component="small" className="pf-v6-u-color-200">
                    Fleet management · 5 clusters · 78 nodes · full fleet view
                  </Content>
                </FlexItem>
                <FlexItem>
                  <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <Label color="blue">Agent remediating</Label>
                    <div style={{ minWidth: 200 }}>
                      <Progress
                        value={37.5}
                        title="Credits"
                        measureLocation="top"
                        size={ProgressSize.sm}
                        label="7.5K / 20K"
                      />
                    </div>
                  </Flex>
                </FlexItem>
              </Flex>
            </StackItem>

            <StackItem>
              <Title headingLevel="h4" size="md">
                While you were away
              </Title>
              <Label className="pf-v6-u-mt-sm" color="blue">
                New events across 5 clusters
              </Label>
              <Stack hasGutter className="pf-v6-u-mt-md">
                {!dismissed.critical && (
                  <Alert
                    variant="danger"
                    title="3 new critical alerts fired"
                    actionClose={<AlertActionCloseButton onClose={() => setDismissed((d) => ({ ...d, critical: true }))} />}
                  >
                    etcdHighNumberOfFailedGRPCRequests · KubeAPIErrorBudgetBurn · NodeFilesystemSpaceFillingUp
                  </Alert>
                )}
                {!dismissed.remediated && (
                  <Alert
                    variant="success"
                    title="Agent auto-remediated 3 incidents"
                    actionClose={<AlertActionCloseButton onClose={() => setDismissed((d) => ({ ...d, remediated: true }))} />}
                  >
                    Restarted unhealthy pods, scaled a stuck deployment, cleared a pending PVC.
                  </Alert>
                )}
                {!dismissed.degraded && (
                  <Alert
                    variant="warning"
                    title="1 cluster degraded → recovered"
                    actionClose={<AlertActionCloseButton onClose={() => setDismissed((d) => ({ ...d, degraded: true }))} />}
                  >
                    stg-central — control plane API latency returned to normal.
                  </Alert>
                )}
                {!dismissed.fleet && (
                  <Alert
                    variant="info"
                    title="Fleet alerts went 0 → 4 since last visit"
                    actionClose={<AlertActionCloseButton onClose={() => setDismissed((d) => ({ ...d, fleet: true }))} />}
                  >
                    Last check about 2 hours ago.
                  </Alert>
                )}
                {!dismissed.recommended && (
                  <Alert
                    variant="warning"
                    title="1 new recommended action"
                    actionClose={<AlertActionCloseButton onClose={() => setDismissed((d) => ({ ...d, recommended: true }))} />}
                  >
                    <Stack hasGutter>
                      <StackItem>
                        <Content component="small" style={{ textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }} className="pf-v6-u-color-200">
                          Recommended action
                        </Content>
                        <Content component="p" className="pf-v6-u-mt-xs">
                          Roll back NetworkPolicy deny-all-ingress to version v2.1.0 across all 3 clusters (prod-east-2, prod-eu-west-1, stg-central).{' '}
                          <Content component="small" className="pf-v6-u-color-200">~45s</Content>
                        </Content>
                      </StackItem>
                      <StackItem>
                        <div
                          style={{
                            background: 'var(--pf-t--global--background--color--secondary--default)',
                            borderRadius: 4,
                            padding: '8px 12px',
                            fontSize: '0.875rem',
                            color: 'var(--pf-t--global--text--color--subtle)',
                          }}
                        >
                          Use Remediation hub in Fleet management for governor-approved rollback across affected clusters.
                        </div>
                      </StackItem>
                      <StackItem>
                        <Button
                          variant={ButtonVariant.link}
                          isInline
                          icon={<LightspeedMark size={14} />}
                          onClick={() =>
                            openWithContext({
                              source: 'hub-recommended-action',
                              title: 'Recommended action: NetworkPolicy rollback',
                              summary:
                                'Roll back NetworkPolicy deny-all-ingress to v2.1.0 across prod-east-2, prod-eu-west-1, and stg-central.',
                              suggestedPrompt:
                                'I need to roll back NetworkPolicy deny-all-ingress to version v2.1.0 across 3 clusters (prod-east-2, prod-eu-west-1, stg-central). What are the steps, risks, and how can I verify the rollback succeeded?',
                              displayMode: 'side',
                            })
                          }
                        >
                          Discuss with Lightspeed
                        </Button>
                      </StackItem>
                      <StackItem>
                        <Flex gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                          <Button variant={ButtonVariant.primary}>Apply Fix (Autonomous)</Button>
                          <Button variant={ButtonVariant.secondary}>Escalate to human</Button>
                        </Flex>
                      </StackItem>
                    </Stack>
                  </Alert>
                )}
              </Stack>
            </StackItem>
          </Stack>
        </ExpandableSection>
      </StackItem>

      <StackItem>
        <Split hasGutter>
          <SplitItem isFilled>
            <Title headingLevel="h2" size="xl">
              Fleet summary
            </Title>
          </SplitItem>
          <SplitItem>
            <Content component="a" href="#clusters">
              View alerts
            </Content>
          </SplitItem>
        </Split>
        <Grid hasGutter className="pf-v6-u-mt-md">
          <GridItem span={12} sm={6} md={3}>
            <Card isFullHeight>
              <CardHeader>
                <CardTitle>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <ExclamationCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--danger--default)' }} />
                    Critical alerts
                  </Flex>
                </CardTitle>
              </CardHeader>
              <CardBody>
                <Title headingLevel="h3" size="4xl">
                  5
                </Title>
              </CardBody>
            </Card>
          </GridItem>
          <GridItem span={12} sm={6} md={3}>
            <Card isFullHeight>
              <CardHeader>
                <CardTitle>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <ExclamationTriangleIcon style={{ color: 'var(--pf-t--global--icon--color--status--warning--default)' }} />
                    Warning alerts
                  </Flex>
                </CardTitle>
              </CardHeader>
              <CardBody>
                <Title headingLevel="h3" size="4xl">
                  2
                </Title>
              </CardBody>
            </Card>
          </GridItem>
          <GridItem span={12} sm={6} md={3}>
            <Card isFullHeight>
              <CardHeader>
                <CardTitle>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <ExclamationTriangleIcon style={{ color: 'var(--pf-t--global--icon--color--status--warning--default)' }} />
                    Clusters degraded
                  </Flex>
                </CardTitle>
              </CardHeader>
              <CardBody>
                <Title headingLevel="h3" size="4xl">
                  4 / 5
                </Title>
              </CardBody>
            </Card>
          </GridItem>
          <GridItem span={12} sm={6} md={3}>
            <Card isFullHeight>
              <CardHeader>
                <CardTitle>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <InfoCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--info--default)' }} />
                    Total nodes
                  </Flex>
                </CardTitle>
              </CardHeader>
              <CardBody>
                <Title headingLevel="h3" size="4xl">
                  78
                </Title>
                <Content component="small" className="pf-v6-u-color-200">
                  across 5 clusters
                </Content>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </StackItem>

      <StackItem id="clusters">
        <ExpandableSection
          toggleText="Clusters"
          isExpanded={clustersOpen}
          onToggle={(_e, expanded) => setClustersOpen(expanded)}
        >
          <Content component="p" className="pf-v6-u-mt-md pf-v6-u-mb-md pf-v6-u-color-200">
            Click any cluster to drill in (prototype — links not wired).
          </Content>
          <Grid hasGutter>
            {MOCK_CLUSTERS.map((c) => (
              <GridItem key={c.name} span={12} md={6} xl={4}>
                <Card isFullHeight isCompact component="div">
                  <CardHeader>
                    <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                      <FlexItem>
                        <CardTitle>{c.name}</CardTitle>
                        <Content component="small" className="pf-v6-u-color-200">
                          {c.region}
                        </Content>
                      </FlexItem>
                      <FlexItem>
                        <Label color={statusLabelColor(c.status)}>{c.status}</Label>
                      </FlexItem>
                    </Flex>
                  </CardHeader>
                  <CardBody>
                    <LabelGroup>
                      <Label variant="outline">{c.env}</Label>
                    </LabelGroup>
                    <Flex gap={{ default: 'gapMd' }} className="pf-v6-u-mt-md">
                      {c.criticalAlerts > 0 && (
                        <Flex gap={{ default: 'gapXs' }} alignItems={{ default: 'alignItemsCenter' }}>
                          <ExclamationCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--danger--default)' }} />
                          <span>{c.criticalAlerts}</span>
                        </Flex>
                      )}
                      {c.warningAlerts > 0 && (
                        <Flex gap={{ default: 'gapXs' }} alignItems={{ default: 'alignItemsCenter' }}>
                          <ExclamationTriangleIcon style={{ color: 'var(--pf-t--global--icon--color--status--warning--default)' }} />
                          <span>{c.warningAlerts}</span>
                        </Flex>
                      )}
                      {c.criticalAlerts === 0 && c.warningAlerts === 0 && (
                        <Flex gap={{ default: 'gapXs' }} alignItems={{ default: 'alignItemsCenter' }}>
                          <CheckCircleIcon style={{ color: 'var(--pf-t--global--icon--color--status--success--default)' }} />
                          <Content component="small">No active alerts</Content>
                        </Flex>
                      )}
                    </Flex>
                  </CardBody>
                  <CardFooter>
                    <Content component="small" className="pf-v6-u-color-200">
                      {c.version} · {c.nodes} nodes
                    </Content>
                  </CardFooter>
                </Card>
              </GridItem>
            ))}
          </Grid>
        </ExpandableSection>
      </StackItem>
      </Stack>
    </div>
  )
}
