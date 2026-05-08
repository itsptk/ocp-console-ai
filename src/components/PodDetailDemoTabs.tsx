import { useMemo } from 'react'
import { Content, Flex, FlexItem, Grid, GridItem, Label, Stack, Title } from '@patternfly/react-core'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import type { ConsoleEvent, Pod } from '../types'
import { PodMetricChartCard } from './PodMetricChartCard'
import {
  buildCpuSeries,
  buildFilesystemSeries,
  buildMemorySeries,
  buildNetworkInSeries,
} from './podMetricSeries'

type PodTabProps = { pod: Pod }

type PodEnvTabProps = PodTabProps & { nodeName: string }

type PodEventsTabProps = PodTabProps & { nodeName: string; globalEvents: ConsoleEvent[] }

const envRowsForPod = (pod: Pod, nodeName: string): { name: string; value: string }[] => {
  const base = [
    { name: 'PATH', value: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin' },
    { name: 'HOSTNAME', value: pod.name },
    { name: 'NODE_NAME', value: nodeName },
    { name: 'POD_NAMESPACE', value: pod.namespace },
    { name: 'POD_IP', value: pod.detail?.podIP ?? '10.131.0.15' },
    { name: 'KUBERNETES_SERVICE_HOST', value: '172.30.0.1' },
    { name: 'KUBERNETES_SERVICE_PORT', value: '443' },
    { name: 'LANG', value: 'en_US.UTF-8' },
    { name: 'HOME', value: '/home/default' },
    { name: 'OPENSHIFT_BUILD_NAME', value: `${pod.name}-1` },
    { name: 'LOG_LEVEL', value: 'info' },
  ]
  return base
}

const logLinesForPod = (pod: Pod): string => {
  const ts = '2026-04-27T14:22:03Z'

  if (pod.phase === 'CrashLoopBackOff') {
    return [
      `${ts} Starting ${pod.name}…`,
      `${ts} [INFO] loading configuration from /etc/auth-service/config.yaml`,
      `${ts} [ERROR] failed to connect to database: dial tcp 10.96.0.5:5432: connection refused`,
      `${ts} [ERROR] startup prerequisite check failed: database unreachable`,
      `${ts} [FATAL] cannot continue without database connection, exiting`,
      `${ts} exit status 1`,
    ].join('\n')
  }

  return [
    `${ts} Starting ${pod.name}…`,
    `${ts} Waiting for dependencies…`,
    `${ts} [INFO] listening on :8080`,
    `${ts} [INFO] health check /readyz registered`,
    `${ts} [INFO] connected to upstream config service`,
    `${ts} [DEBUG] cache warm-up complete (42 keys)`,
    `${ts} [INFO] serving traffic`,
  ].join('\n')
}

function buildSyntheticPodEvents(pod: Pod, nodeName: string): ConsoleEvent[] {
  const t = pod.createdAt

  if (pod.phase === 'CrashLoopBackOff') {
    return [
      {
        id: `pod-ev-sched-${pod.id}`,
        resource: pod.name,
        message: `Successfully assigned ${pod.namespace}/${pod.name} to ${nodeName}`,
        timestamp: t,
        type: 'Normal',
      },
      {
        id: `pod-ev-pull-${pod.id}`,
        resource: pod.name,
        message: `Container image "registry.redhat.io/rh-sso-7/sso76-openshift-rhel8:latest" already present on machine`,
        timestamp: t,
        type: 'Normal',
      },
      {
        id: `pod-ev-backoff-${pod.id}`,
        resource: pod.name,
        reason: 'BackOff',
        message: `Back-off restarting failed container ${pod.name} in pod ${pod.name} (${pod.namespace})`,
        timestamp: new Date(new Date(t).getTime() + 2 * 60 * 1000).toISOString(),
        type: 'Warning',
      },
      {
        id: `pod-ev-liveness-${pod.id}`,
        resource: pod.name,
        reason: 'Unhealthy',
        message: `Liveness probe failed: Get "http://10.131.0.22:8080/healthz": dial tcp 10.131.0.22:8080: connect: connection refused`,
        timestamp: new Date(new Date(t).getTime() + 4 * 60 * 1000).toISOString(),
        type: 'Warning',
      },
      {
        id: `pod-ev-exit-${pod.id}`,
        resource: pod.name,
        reason: 'Failed',
        message: `Container ${pod.name} failed with exit code 1: database connection refused on startup`,
        timestamp: new Date(new Date(t).getTime() + 6 * 60 * 1000).toISOString(),
        type: 'Warning',
      },
    ]
  }

  return [
    {
      id: `pod-ev-start-${pod.id}`,
      resource: pod.name,
      message: `Started container ${pod.name}`,
      timestamp: t,
      type: 'Normal',
    },
    {
      id: `pod-ev-sched-${pod.id}`,
      resource: pod.name,
      message: `Successfully assigned ${pod.namespace}/${pod.name} to ${nodeName}`,
      timestamp: t,
      type: 'Normal',
    },
    {
      id: `pod-ev-pull-${pod.id}`,
      resource: pod.name,
      message: `Container image "registry.redhat.io/ubi9:latest" already present on machine`,
      timestamp: t,
      type: 'Normal',
    },
  ]
}

type PodMetricsTabProps = PodTabProps & { chartAnimCycle?: number }

export function PodMetricsTab({ pod, chartAnimCycle = 0 }: PodMetricsTabProps) {
  const memData = useMemo(() => buildMemorySeries(pod.id), [pod.id])
  const cpuData = useMemo(() => buildCpuSeries(pod.id), [pod.id])
  const fsData = useMemo(() => buildFilesystemSeries(pod.id), [pod.id])
  const netData = useMemo(() => buildNetworkInSeries(pod.id), [pod.id])

  const xTickFormatTime = (isFirst: boolean) => (isFirst ? '5:30 PM' : '6:00 PM')

  return (
    <div className="co-pod-detail-tab-body">
      <Stack hasGutter>
        <Flex
          justifyContent={{ default: 'justifyContentSpaceBetween' }}
          alignItems={{ default: 'alignItemsFlexStart' }}
          flexWrap={{ default: 'wrap' }}
        >
          <FlexItem grow={{ default: 'grow' }}>
            <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
              Pod metrics
            </Title>
          </FlexItem>
          <FlexItem>
            <Stack hasGutter>
              <Label color="green">Healthy</Label>
              <Content component="small">
                {pod.namespace} / {pod.name}
              </Content>
            </Stack>
          </FlexItem>
        </Flex>

        <Grid key={chartAnimCycle} hasGutter md={6} className="co-pod-metrics-chart-grid">
          <GridItem md={6} sm={12}>
            <PodMetricChartCard
              title="Memory usage"
              ariaTitle={`Memory usage for ${pod.name}`}
              areaData={memData}
              thresholdY={100}
              yDomain={[50, 100]}
              yTickValues={[50, 100]}
              yTickFormat={(v) => `${v} MiB`}
              xTickFormat={xTickFormatTime}
              chartAnimCycle={chartAnimCycle}
            />
          </GridItem>
          <GridItem md={6} sm={12}>
            <PodMetricChartCard
              title="CPU usage"
              ariaTitle={`CPU usage for ${pod.name}`}
              areaData={cpuData}
              thresholdY={9}
              yDomain={[5, 10]}
              yTickValues={[5, 10]}
              yTickFormat={(v) => `${v}m`}
              xTickFormat={xTickFormatTime}
              chartAnimCycle={chartAnimCycle}
            />
          </GridItem>
          <GridItem md={6} sm={12}>
            <PodMetricChartCard
              title="Filesystem"
              ariaTitle={`Filesystem usage for ${pod.name}`}
              areaData={fsData}
              thresholdY={180}
              yDomain={[80, 200]}
              yTickValues={[100, 150]}
              yTickFormat={(v) => `${v} KiB`}
              xTickFormat={xTickFormatTime}
              chartAnimCycle={chartAnimCycle}
            />
          </GridItem>
          <GridItem md={6} sm={12}>
            <PodMetricChartCard
              title="Network in"
              ariaTitle={`Network ingress for ${pod.name}`}
              areaData={netData}
              thresholdY={1.75}
              yDomain={[0, 2]}
              yTickValues={[0.5, 1, 1.5]}
              yTickFormat={(v) => `${v} MB/s`}
              xTickFormat={xTickFormatTime}
              chartAnimCycle={chartAnimCycle}
            />
          </GridItem>
        </Grid>
      </Stack>
    </div>
  )
}

export function PodEnvironmentTab({ pod, nodeName }: PodEnvTabProps) {
  const rows = useMemo(() => envRowsForPod(pod, nodeName), [pod, nodeName])
  return (
    <div className="co-pod-detail-tab-body">
      <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
        Environment variables
      </Title>
      <Content component="p" className="co-pod-metrics-intro">
        Variables visible to the primary container (demo data).
      </Content>
      <div className="co-pod-env-table-wrap">
        <Table aria-label="Pod environment variables" variant="compact">
          <Thead>
            <Tr>
              <Th>Name</Th>
              <Th>Value</Th>
            </Tr>
          </Thead>
          <Tbody>
            {rows.map((row) => (
              <Tr key={row.name}>
                <Td dataLabel="Name">
                  <span className="co-pod-env-name">{row.name}</span>
                </Td>
                <Td dataLabel="Value">
                  <code className="co-pod-env-value">{row.value}</code>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}

export function PodLogsTab({ pod }: PodTabProps) {
  const text = useMemo(() => logLinesForPod(pod), [pod])
  return (
    <div className="co-pod-detail-tab-body co-pod-detail-tab-body--logs">
      <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
        <FlexItem>
          <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
            Logs
          </Title>
        </FlexItem>
        <FlexItem>
          <Content component="small">Container: {pod.name}</Content>
        </FlexItem>
      </Flex>
      <pre className="co-pod-logs-pre" role="log">
        {text}
        {'\n'}
      </pre>
    </div>
  )
}

export function PodEventsTab({ pod, nodeName, globalEvents }: PodEventsTabProps) {
  const rows = useMemo(() => {
    const related = globalEvents.filter(
      (e) =>
        e.resource === pod.name ||
        e.resource === pod.ownerName ||
        e.message.toLowerCase().includes(pod.name.toLowerCase()),
    )
    const merged = [...buildSyntheticPodEvents(pod, nodeName), ...related]
    const seen = new Set<string>()
    return merged.filter((e) => {
      if (seen.has(e.id)) return false
      seen.add(e.id)
      return true
    })
  }, [pod, nodeName, globalEvents])

  return (
    <div className="co-pod-detail-tab-body">
      <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
        Events
      </Title>
      <Content component="p" className="co-pod-metrics-intro">
        Recent events involving this pod or its owner workload.
      </Content>
      <div className="co-pod-env-table-wrap">
        <Table aria-label="Pod events" variant="compact">
          <Thead>
            <Tr>
              <Th>Type</Th>
              <Th>Reason</Th>
              <Th>Message</Th>
              <Th>Last seen</Th>
            </Tr>
          </Thead>
          <Tbody>
            {rows.map((e) => (
              <Tr key={e.id}>
                <Td dataLabel="Type">
                  <Label color={e.type === 'Warning' ? 'orange' : 'green'}>{e.type}</Label>
                </Td>
                <Td dataLabel="Reason">{e.reason ?? '—'}</Td>
                <Td dataLabel="Message">{e.message}</Td>
                <Td dataLabel="Last seen">{new Date(e.timestamp).toLocaleString()}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}
