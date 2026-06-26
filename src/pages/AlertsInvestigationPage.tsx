import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { isTourHorizon, tourPath } from '../walkthrough/tourConfig'
import {
  Button,
  ButtonVariant,
  Card,
  CardBody,
  Content,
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
  BellIcon,
  ClockIcon,
  ExclamationCircleIcon,
  ExternalLinkAltIcon,
} from '@patternfly/react-icons'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import { LightspeedMark } from '../components/lightspeed/LightspeedMark'
import './alerts-investigation.css'

type AlertDetail = {
  name: string
  severity: 'critical' | 'warning'
  cluster: string
  firing: string
  description: string
  component: string
  labels: string[]
  namespace: string
  resource: string
  runbook: string
}

const ALERTS: AlertDetail[] = [
  {
    name: 'etcdHighNumberOfFailedGRPCRequests',
    severity: 'critical',
    cluster: 'prod-east-2',
    firing: '2h',
    description: 'etcd is receiving a high number of failed gRPC requests.',
    component: 'kube-etcd',
    labels: ['openshift-etcd', 'platform'],
    namespace: 'openshift-etcd',
    resource: 'etcd-prod-east-2',
    runbook: 'https://github.com/openshift/runbooks/etcd',
  },
  {
    name: 'KubeAPIErrorBudgetBurn',
    severity: 'critical',
    cluster: 'prod-east-2',
    firing: '1h 45m',
    description: 'The API server error budget is burning too fast.',
    component: 'kube-apiserver',
    labels: ['openshift-apiserver', 'platform'],
    namespace: 'openshift-apiserver',
    resource: 'api-prod-east-2',
    runbook: 'https://github.com/openshift/runbooks/apiserver',
  },
  {
    name: 'NodeFilesystemSpaceFillingUp',
    severity: 'warning',
    cluster: 'stg-central',
    firing: '45m',
    description: 'Node filesystem is predicted to run out of space within 24 hours.',
    component: 'node-exporter',
    labels: ['node', 'storage'],
    namespace: 'openshift-monitoring',
    resource: 'worker-stg-01',
    runbook: 'https://github.com/openshift/runbooks/node',
  },
]

const FOLLOW_UP_STEPS = [
  'View logs',
  'Troubleshoot with Signal Correlation',
  'See metrics',
  'See related incident',
] as const

function AlertDetailsPanel({ alert, proposalPath }: { alert: AlertDetail; proposalPath: string }) {
  const [activeTab, setActiveTab] = useState<string | number>(0)

  return (
    <Card className="co-alerts-investigation__panel">
      <CardBody className="co-alerts-investigation__panel-body">
        <Tabs
          activeKey={activeTab}
          onSelect={(_e, key) => setActiveTab(key)}
          aria-label="Alert details"
          className="co-alerts-investigation__tabs"
        >
          <Tab eventKey={0} title={<TabTitleText>Details</TabTitleText>}>
            <DescriptionList isCompact className="co-alerts-investigation__dl pf-v6-u-mt-md">
              <DescriptionListGroup>
                <DescriptionListTerm>Name</DescriptionListTerm>
                <DescriptionListDescription>
                  <strong>{alert.name}</strong>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Description</DescriptionListTerm>
                <DescriptionListDescription>{alert.description}</DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>State</DescriptionListTerm>
                <DescriptionListDescription>
                  <Flex direction={{ default: 'column' }} gap={{ default: 'gapXs' }}>
                    <FlexItem>
                      <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                        <BellIcon className="co-alerts-investigation__state-icon" />
                        <span>Firing</span>
                      </Flex>
                    </FlexItem>
                    <FlexItem>
                      <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                        <ClockIcon className="co-alerts-investigation__meta-icon" />
                        <Content component="small" className="pf-v6-u-color-200">
                          Since June 9, 2026 · firing {alert.firing}
                        </Content>
                      </Flex>
                    </FlexItem>
                  </Flex>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Severity</DescriptionListTerm>
                <DescriptionListDescription>
                  <Label
                    color={alert.severity === 'critical' ? 'red' : 'orange'}
                    icon={<ExclamationCircleIcon />}
                  >
                    {alert.severity === 'critical' ? 'Critical' : 'Warning'}
                  </Label>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Affected component</DescriptionListTerm>
                <DescriptionListDescription>{alert.component}</DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Labels</DescriptionListTerm>
                <DescriptionListDescription>
                  <Flex gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                    {alert.labels.map((label) => (
                      <FlexItem key={label}>
                        <Label variant="outline">{label}</Label>
                      </FlexItem>
                    ))}
                  </Flex>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Source</DescriptionListTerm>
                <DescriptionListDescription>Platform</DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Namespace</DescriptionListTerm>
                <DescriptionListDescription>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--ns" aria-hidden>
                      NS
                    </span>
                    {alert.namespace}
                  </Flex>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Resource</DescriptionListTerm>
                <DescriptionListDescription>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--node" aria-hidden>
                      N
                    </span>
                    <Button variant={ButtonVariant.link} isInline>
                      {alert.resource}
                    </Button>
                  </Flex>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Alert rule</DescriptionListTerm>
                <DescriptionListDescription>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <span className="co-pod-detail-kind-badge" aria-hidden>
                      AR
                    </span>
                    <Button variant={ButtonVariant.link} isInline>
                      {alert.name}
                    </Button>
                  </Flex>
                </DescriptionListDescription>
              </DescriptionListGroup>
              <DescriptionListGroup>
                <DescriptionListTerm>Runbook</DescriptionListTerm>
                <DescriptionListDescription>
                  <Button
                    variant={ButtonVariant.link}
                    isInline
                    icon={<ExternalLinkAltIcon />}
                    iconPosition="right"
                  >
                    {alert.runbook}
                  </Button>
                </DescriptionListDescription>
              </DescriptionListGroup>
            </DescriptionList>

            <div className="co-alerts-investigation__follow-up">
              <Title headingLevel="h3" size="md">
                Follow-up steps
              </Title>
              <ul className="co-alerts-investigation__follow-up-list">
                {FOLLOW_UP_STEPS.map((step) => (
                  <li key={step}>
                    <Button variant={ButtonVariant.link} isInline>
                      {step}
                    </Button>
                  </li>
                ))}
                <li>
                  <Link to={proposalPath} className="co-alerts-investigation__proposal-link">
                    <LightspeedMark size={14} />
                    Open recommendation proposal
                  </Link>
                </li>
              </ul>
            </div>
          </Tab>
          <Tab eventKey={1} title={<TabTitleText>Alert timeline</TabTitleText>}>
            <Content component="p" className="pf-v6-u-mt-md pf-v6-u-color-200">
              Alert timeline for {alert.name} on {alert.cluster}.
            </Content>
          </Tab>
          <Tab eventKey={2} title={<TabTitleText>YAML</TabTitleText>}>
            <Content component="p" className="pf-v6-u-mt-md pf-v6-u-color-200">
              Alert rule YAML (demo).
            </Content>
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  )
}

export const AlertsInvestigationPage = () => {
  const { horizon: horizonParam } = useParams<{ horizon?: string }>()
  const horizon = isTourHorizon(horizonParam) ? horizonParam : 'post-50'
  const proposalPath = tourPath(horizon, 2)
  const [selected, setSelected] = useState(0)
  const alert = ALERTS[selected]

  return (
    <div className="co-console-subpage co-alerts-investigation">
      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Alerts
          </Title>
          <Content component="small" className="co-console-subpage-meta">
            Firing alerts · open recommendation proposal to expand the investigation plugin
          </Content>
        </SplitItem>
      </Split>

      <div className="co-alerts-investigation__layout co-console-subpage__main">
        <Card className="co-alerts-investigation__list">
          <CardBody>
            <Table aria-label="Alerts" variant="compact">
              <Thead>
                <Tr>
                  <Th>Alert</Th>
                  <Th>Severity</Th>
                  <Th>Cluster</Th>
                </Tr>
              </Thead>
              <Tbody>
                {ALERTS.map((a, i) => (
                  <Tr key={a.name} className={i === selected ? 'co-alerts-investigation__row--selected' : undefined}>
                    <Td dataLabel="Alert">
                      <Button variant={ButtonVariant.link} isInline onClick={() => setSelected(i)}>
                        {a.name}
                      </Button>
                    </Td>
                    <Td dataLabel="Severity">
                      <Label color={a.severity === 'critical' ? 'red' : 'orange'}>{a.severity}</Label>
                    </Td>
                    <Td dataLabel="Cluster">{a.cluster}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </CardBody>
        </Card>

        <AlertDetailsPanel alert={alert} proposalPath={proposalPath} />
      </div>
    </div>
  )
}
