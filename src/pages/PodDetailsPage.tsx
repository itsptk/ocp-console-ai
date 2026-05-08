import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Alert,
  AlertActionLink,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  ButtonVariant,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListGroup,
  DescriptionListTerm,
  Flex,
  FlexItem,
  Label,
  Split,
  SplitItem,
  Tab,
  Tabs,
  TabTitleText,
  Title,
} from '@patternfly/react-core'
import {
  AngleDownIcon,
  ArrowsAltHIcon,
  OutlinedCalendarAltIcon,
  OutlinedCheckCircleIcon,
  OutlinedStarIcon,
  PencilAltIcon,
  SearchIcon,
  SyncAltIcon,
} from '@patternfly/react-icons'
import { AiErrorIcon, AiTroubleshootIcon } from '../components/AiIcons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { PodEnvironmentTab, PodEventsTab, PodLogsTab, PodMetricsTab } from '../components/PodDetailDemoTabs'
import { PodYamlViewer } from '../components/PodYamlViewer'
import { buildExamplePodManifestYaml } from '../data/examplePodManifestYaml'
import { POD_DETAIL_BY_NAME } from '../data/seedPods'
import { useDemoState } from '../state/demoState'
import { useRegisterPageContext } from '../state/useLightspeedPageContext'
import { useLightspeedUi } from '../state/useLightspeedUi'
import type { Pod, PodDetailFields } from '../types'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

const ownerBadgeLabel = (kind: Pod['ownerKind']): string => {
  switch (kind) {
    case 'StatefulSet':
      return 'SS'
    case 'Deployment':
      return 'D'
    case 'DeploymentConfig':
      return 'DC'
    case 'DaemonSet':
      return 'DS'
    default:
      return '?'
  }
}

const fallbackDetail = (): PodDetailFields => ({
  podIP: '—',
  hostIP: '—',
  nodeName: '—',
  restartPolicy: 'Always restart',
  activeDeadlineSeconds: 'Not configured',
  imagePullSecret: '—',
  pdbName: '—',
  labels: [],
  nodeSelector: '—',
  tolerationsSummary: '—',
  annotationsSummary: '—',
  receivingTraffic: false,
})

export const PodDetailsPage = () => {
  const { podName: podNameParam = '' } = useParams<{ podName: string }>()
  const podName = useMemo(() => decodeURIComponent(podNameParam), [podNameParam])
  const { pods, events } = useDemoState()
  const { openWithContext } = useLightspeedUi()
  useRegisterPageContext({
    source: 'pod-details-page',
    title: `Pod: ${podName}`,
    summary: `Namespace ${pods.find((p) => p.name === podName)?.namespace ?? '—'} · Phase ${pods.find((p) => p.name === podName)?.phase ?? '—'}`,
  })
  const [activeTab, setActiveTab] = useState<string | number>(0)
  /** Bumps when Metrics tab is selected so charts replay entrance / draw animations. */
  const [metricsChartAnimCycle, setMetricsChartAnimCycle] = useState(0)

  const pod = useMemo(() => {
    const found = pods.find((p) => p.name === podName)
    if (!found) return undefined
    const detail = found.detail ?? POD_DETAIL_BY_NAME[found.name] ?? fallbackDetail()
    return { ...found, detail }
  }, [pods, podName])

  const manifestYaml = useMemo(() => buildExamplePodManifestYaml(), [])

  if (!podName) {
    return <Navigate to="/workloads/pods" replace />
  }

  if (!pod) {
    return <Navigate to="/workloads/pods" replace />
  }

  const { detail } = pod

  return (
    <div className="co-pod-detail-page">
      <ConsoleProjectToggle />

      <Breadcrumb className="co-pod-detail-breadcrumb">
        <BreadcrumbItem component={Link} to="/workloads/pods">
          Pods
        </BreadcrumbItem>
        <BreadcrumbItem isActive>Pod details</BreadcrumbItem>
      </Breadcrumb>

      <div className="co-pod-detail-header">
        <Split hasGutter>
          <SplitItem isFilled>
            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
              <FlexItem>
                <span className="co-pod-detail-resource-p" aria-hidden>
                  P
                </span>
              </FlexItem>
              <FlexItem>
                <Title headingLevel="h1" size="2xl" className="co-pod-detail-title">
                  {pod.name}
                </Title>
              </FlexItem>
              <FlexItem>
                <Label
                  color={pod.phase === 'CrashLoopBackOff' || pod.phase === 'Failed' ? 'red' : pod.phase === 'Pending' ? 'orange' : 'green'}
                  icon={<OutlinedCheckCircleIcon />}
                  className="co-pod-detail-status-label"
                >
                  {pod.phase}
                </Label>
              </FlexItem>
            </Flex>
          </SplitItem>
          <SplitItem>
            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
              <FlexItem>
                <Button variant={ButtonVariant.plain} aria-label="Favorite" icon={<OutlinedStarIcon />} />
              </FlexItem>
              <FlexItem>
                <Button variant={ButtonVariant.secondary} icon={<AngleDownIcon />} iconPosition="end">
                  Actions
                </Button>
              </FlexItem>
              <FlexItem>
                {pod.phase === 'CrashLoopBackOff' ? (
                  <Button
                    variant={ButtonVariant.secondary}
                    icon={<AiTroubleshootIcon size="1em" />}
                    onClick={() =>
                      openWithContext({
                        source: 'pod-details-header',
                        title: `Troubleshoot: ${pod.name}`,
                        summary: `Pod ${pod.name} in namespace ${pod.namespace} is in CrashLoopBackOff with ${pod.restarts} restarts.`,
                        suggestedPrompt: `Pod ${pod.name} in namespace ${pod.namespace} is in CrashLoopBackOff with ${pod.restarts} restarts. What are the most likely causes and how do I fix it?`,
                      })
                    }
                  >
                    Troubleshoot with AI
                  </Button>
                ) : (
                  <Button
                    variant={ButtonVariant.secondary}
                    onClick={() =>
                      openWithContext({
                        source: 'pod-details-header',
                        title: `Pod: ${pod.name}`,
                        summary: `Namespace ${pod.namespace} · Phase ${pod.phase}. Mock console only — no live cluster data.`,
                        suggestedPrompt: `Explain the health, events, and logs I should check for pod ${pod.name} in namespace ${pod.namespace}.`,
                      })
                    }
                  >
                    Ask Lightspeed
                  </Button>
                )}
              </FlexItem>
            </Flex>
          </SplitItem>
        </Split>
      </div>

      {pod.phase === 'CrashLoopBackOff' && (
        <Alert
          variant="danger"
          title={
            <span className="co-pod-detail-crashloop-alert__title">
              <AiErrorIcon size="1em" className="co-pod-detail-crashloop-alert__icon" />
              Pod is in CrashLoopBackOff
            </span>
          }
          className="co-pod-detail-crashloop-alert"
          actionLinks={
            <>
              <AlertActionLink
                onClick={() =>
                  openWithContext({
                    source: 'pod-crashloop-alert',
                    title: `Troubleshoot: ${pod.name}`,
                    summary: `Pod ${pod.name} in namespace ${pod.namespace} is in CrashLoopBackOff with ${pod.restarts} restarts. The container is repeatedly crashing on startup.`,
                    suggestedPrompt: `Pod ${pod.name} in namespace ${pod.namespace} is in CrashLoopBackOff with ${pod.restarts} restarts. What are the most likely causes and how do I fix it?`,
                  })
                }
              >
                <Flex gap={{ default: 'gapXs' }} alignItems={{ default: 'alignItemsCenter' }} display={{ default: 'inlineFlex' }}>
                  <FlexItem><AiTroubleshootIcon size="1em" /></FlexItem>
                  <FlexItem>Diagnose with AI</FlexItem>
                </Flex>
              </AlertActionLink>
              <AlertActionLink onClick={() => setActiveTab(4)}>View logs</AlertActionLink>
              <AlertActionLink onClick={() => setActiveTab(5)}>View events</AlertActionLink>
            </>
          }
        >
          Container has restarted <strong>{pod.restarts} times</strong>. AI has identified likely crash causes in the
          logs and events below.
        </Alert>
      )}

      <Tabs
        activeKey={activeTab}
        onSelect={(_e, key) => {
          setActiveTab(key)
          if (key === 1) {
            setMetricsChartAnimCycle((c) => c + 1)
          }
        }}
        className="co-pod-detail-tabs"
        aria-label="Pod"
        inset={{ default: 'insetNone', md: 'insetSm' }}
        mountOnEnter
      >
        <Tab eventKey={0} title={<TabTitleText>Details</TabTitleText>}>
          <div className="co-pod-detail-tab-body">
            <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
              Pod details
            </Title>

            <div className="co-pod-detail-dl-grid">
              <DescriptionList isCompact className="co-pod-detail-dl">
                <DescriptionListGroup>
                  <DescriptionListTerm>Name</DescriptionListTerm>
                  <DescriptionListDescription>{pod.name}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Namespace</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--ns" aria-hidden>
                          NS
                        </span>
                      </FlexItem>
                      <FlexItem>
                        <Link to="/overview" className="pf-v6-c-button pf-m-link pf-m-inline">
                          {pod.namespace}
                        </Link>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Labels</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex
                      justifyContent={{ default: 'justifyContentSpaceBetween' }}
                      alignItems={{ default: 'alignItemsFlexStart' }}
                      gap={{ default: 'gapMd' }}
                    >
                      <FlexItem flex={{ default: 'flex_1' }}>
                        <Flex gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                          {detail.labels.map((lab) => (
                            <Label key={`${lab.key}=${lab.value}`} color="blue" isCompact>
                              {lab.key}={lab.value}
                            </Label>
                          ))}
                        </Flex>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline icon={<PencilAltIcon />} iconPosition="start">
                          Edit
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Node selector</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <SearchIcon className="co-pod-detail-inline-icon" />
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {detail.nodeSelector}
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Tolerations</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {detail.tolerationsSummary}
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.plain} aria-label="Edit tolerations" icon={<PencilAltIcon />} />
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Annotations</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {detail.annotationsSummary}
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.plain} aria-label="Edit annotations" icon={<PencilAltIcon />} />
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Created at</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <OutlinedCalendarAltIcon className="co-pod-detail-inline-icon" />
                      </FlexItem>
                      <FlexItem>{createdFmt.format(new Date(pod.createdAt))}</FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Owner</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <span className="co-pod-detail-owner-badge" aria-hidden>
                          {ownerBadgeLabel(pod.ownerKind)}
                        </span>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {pod.ownerName}
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>

              <DescriptionList isCompact className="co-pod-detail-dl">
                <DescriptionListGroup>
                  <DescriptionListTerm>Status</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} className="co-pod-detail-status-row">
                      <FlexItem>
                        <SyncAltIcon className="co-pod-detail-status-sync" />
                      </FlexItem>
                      <FlexItem>{pod.phase}</FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Restart policy</DescriptionListTerm>
                  <DescriptionListDescription>{detail.restartPolicy}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Active deadline seconds</DescriptionListTerm>
                  <DescriptionListDescription>{detail.activeDeadlineSeconds}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Pod IP</DescriptionListTerm>
                  <DescriptionListDescription>{detail.podIP}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Host IP</DescriptionListTerm>
                  <DescriptionListDescription>{detail.hostIP}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Node</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--node" aria-hidden>
                          N
                        </span>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {detail.nodeName}
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Image pull secret</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--secret" aria-hidden>
                          S
                        </span>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {detail.imagePullSecret}
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>PodDisruptionBudget</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--pdb" aria-hidden>
                          PDB
                        </span>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline>
                          {detail.pdbName}
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Receiving Traffic</DescriptionListTerm>
                  <DescriptionListDescription>
                    {detail.receivingTraffic ? (
                      <span className="co-pod-detail-traffic-wrap" role="img" aria-label="Receiving traffic">
                        <ArrowsAltHIcon className="co-pod-detail-traffic-icon" />
                      </span>
                    ) : (
                      '—'
                    )}
                  </DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>
            </div>
          </div>
        </Tab>
        <Tab eventKey={1} title={<TabTitleText>Metrics</TabTitleText>}>
          <PodMetricsTab pod={pod} chartAnimCycle={metricsChartAnimCycle} />
        </Tab>
        <Tab eventKey={2} title={<TabTitleText>YAML</TabTitleText>}>
          <div className="co-pod-detail-tab-body co-pod-detail-tab-body--yaml">
            <PodYamlViewer yaml={manifestYaml} />
          </div>
        </Tab>
        <Tab eventKey={3} title={<TabTitleText>Environment</TabTitleText>}>
          <PodEnvironmentTab pod={pod} nodeName={detail.nodeName} />
        </Tab>
        <Tab eventKey={4} title={<TabTitleText>Logs</TabTitleText>}>
          <PodLogsTab pod={pod} />
        </Tab>
        <Tab eventKey={5} title={<TabTitleText>Events</TabTitleText>}>
          <PodEventsTab pod={pod} nodeName={detail.nodeName} globalEvents={events} />
        </Tab>
        <Tab eventKey={6} title={<TabTitleText>Terminal</TabTitleText>}>
          <div className="co-pod-detail-tab-body co-pod-detail-tab-body--terminal">
            <PodTerminalPanel podName={pod.name} namespace={pod.namespace} />
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

function PodTerminalPanel({ podName, namespace }: { podName: string; namespace: string }) {
  return (
    <div className="co-pod-terminal" role="log" aria-live="polite">
      <div className="co-pod-terminal__chrome">
        <span className="co-pod-terminal__chrome-label">Terminal</span>
        <span className="co-pod-terminal__chrome-meta">
          {namespace} / {podName}
        </span>
      </div>
      <pre className="co-pod-terminal__screen">
        <span className="co-pod-terminal__prompt">$ </span>
        <span className="co-pod-terminal__ansi-white">sestatus</span>
        {'\n'}
        <span className="co-pod-terminal__out">SELinux status: </span>
        <span className="co-pod-terminal__ansi-green">enabled</span>
        {'\n'}
        <span className="co-pod-terminal__out">SELinuxfs mount: </span>
        <span className="co-pod-terminal__ansi-white">/sys/fs/selinux</span>
        {'\n'}
        <span className="co-pod-terminal__out">SELinux root directory: </span>
        <span className="co-pod-terminal__ansi-white">/etc/selinux</span>
        {'\n'}
        <span className="co-pod-terminal__out">Loaded policy name: </span>
        <span className="co-pod-terminal__ansi-green">targeted</span>
        {'\n'}
        <span className="co-pod-terminal__out">Current mode: </span>
        <span className="co-pod-terminal__ansi-green">enforcing</span>
        {'\n'}
        <span className="co-pod-terminal__out">Mode from config file: </span>
        <span className="co-pod-terminal__ansi-green">enforcing</span>
        {'\n'}
        <span className="co-pod-terminal__out">Policy MLS status: </span>
        <span className="co-pod-terminal__ansi-green">enabled</span>
        {'\n'}
        <span className="co-pod-terminal__out">Policy deny_unknown status: </span>
        <span className="co-pod-terminal__ansi-white">allowed</span>
        {'\n'}
        <span className="co-pod-terminal__out">Memory protection checking: </span>
        <span className="co-pod-terminal__ansi-white">actual (secure)</span>
        {'\n'}
        <span className="co-pod-terminal__out">Max kernel policy version: </span>
        <span className="co-pod-terminal__ansi-white">33</span>
        {'\n'}
        <span className="co-pod-terminal__prompt">$ </span>
        <span className="co-pod-terminal__ansi-white">█</span>
      </pre>
    </div>
  )
}
