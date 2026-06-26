import { Link } from 'react-router-dom'
import {
  Card,
  CardBody,
  Content,
  Label,
  Split,
  SplitItem,
  Title,
} from '@patternfly/react-core'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'

const PROPOSALS = [
  {
    name: 'etcd-alert-followup',
    summary: 'Investigate etcdHighNumberOfFailedGRPCRequests',
    env: 'prod',
    severity: 'critical' as const,
    stage: 'Awaiting execution approval',
  },
  {
    name: 'np-rollback-review',
    summary: 'Roll back NetworkPolicy deny-all-ingress to v2.1.0',
    env: 'prod',
    severity: 'high' as const,
    stage: 'Analysis complete',
  },
  {
    name: 'auth-service-pods',
    summary: 'Diagnose CrashLoopBackOff on auth-service pods',
    env: 'staging',
    severity: 'medium' as const,
    stage: 'Investigating',
  },
]

function severityColor(severity: (typeof PROPOSALS)[number]['severity']) {
  if (severity === 'critical') return 'red'
  if (severity === 'high') return 'orange'
  return 'grey'
}

export const AgenticProposalsListPage = () => {
  return (
    <div className="co-console-subpage">
      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Proposals & approvals
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
            Agentic Lightspeed proposals on this cluster — observability and troubleshooting signals, prioritized by
            severity and environment.
          </Content>
        </SplitItem>
      </Split>

      <div className="co-console-subpage__main">
        <Card>
          <CardBody>
            <Table aria-label="Proposals" variant="compact">
              <Thead>
                <Tr>
                  <Th>Severity</Th>
                  <Th>Investigation</Th>
                  <Th>Domain</Th>
                  <Th>Environment</Th>
                  <Th>Stage</Th>
                  <Th />
                </Tr>
              </Thead>
              <Tbody>
                {PROPOSALS.map((p) => (
                  <Tr key={p.name}>
                    <Td dataLabel="Severity">
                      <Label color={severityColor(p.severity)}>{p.severity}</Label>
                    </Td>
                    <Td dataLabel="Investigation">{p.summary}</Td>
                    <Td dataLabel="Domain">
                      <Label color="blue">Observability</Label>
                    </Td>
                    <Td dataLabel="Environment">
                      <Label variant="outline">{p.env}</Label>
                    </Td>
                    <Td dataLabel="Stage">{p.stage}</Td>
                    <Td dataLabel="Actions">
                      <Link to="/ai-interconnect-demo/tour/tech-preview/2">Review</Link>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
