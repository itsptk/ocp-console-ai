import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Button,
  ButtonVariant,
  Card,
  CardBody,
  Content,
  Label,
  MenuToggle,
  Select,
  SelectList,
  SelectOption,
  Split,
  SplitItem,
  Title,
} from '@patternfly/react-core'
import { CogIcon } from '@patternfly/react-icons'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import './recommendation-hub.css'

type Row = {
  id: string
  title: string
  type: 'ai' | 'deterministic'
  domain: string
  impact: number
  env: string
  clusters: string
  status: string
}

const ROWS: Row[] = [
  {
    id: 'np-rollback',
    title: 'Roll back NetworkPolicy deny-all-ingress to v2.1.0',
    type: 'ai',
    domain: 'Observability',
    impact: 87,
    env: 'prod',
    clusters: '3 clusters',
    status: 'Awaiting approval',
  },
  {
    id: 'acs-cve',
    title: 'Patch critical CVE in deployment payment-api',
    type: 'ai',
    domain: 'ACS',
    impact: 72,
    env: 'prod',
    clusters: 'prod-east-2',
    status: 'Investigating',
  },
  {
    id: 'pipeline-retry',
    title: 'Retry Tekton run — test stage timeout',
    type: 'ai',
    domain: 'Pipelines',
    impact: 41,
    env: 'staging',
    clusters: 'stg-central',
    status: 'Waiting',
  },
  {
    id: 'upgrade-416',
    title: 'Schedule assisted upgrade 4.15 → 4.16',
    type: 'deterministic',
    domain: 'Insights',
    impact: 55,
    env: 'prod',
    clusters: 'prod-west-1',
    status: 'Recommended',
  },
  {
    id: 'drift-reconcile',
    title: 'Reconcile cluster config drift (2 of 5 clusters)',
    type: 'deterministic',
    domain: 'Fleet',
    impact: 38,
    env: 'prod',
    clusters: 'Fleet',
    status: 'Recommended',
  },
]

type Perspective = 'fleet' | 'core'

const PERSPECTIVES: { id: Perspective; label: string }[] = [
  { id: 'fleet', label: 'Fleet management' },
  { id: 'core', label: 'Core platform' },
]

export const RecommendationHubPage = () => {
  const [perspective, setPerspective] = useState<Perspective>('fleet')
  const [perspectiveOpen, setPerspectiveOpen] = useState(false)
  const isFleet = perspective === 'fleet'
  const perspectiveLabel = PERSPECTIVES.find((p) => p.id === perspective)?.label ?? 'Fleet management'

  return (
    <div className="co-console-subpage">
      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Recommendation Hub
          </Title>
          <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
            {isFleet
              ? 'Unified inbox across your fleet — AI agent proposals and deterministic recommendations, impact-ranked.'
              : 'Recommendations for this cluster — same Proposal primitive, scoped to prod-east-2.'}
          </Content>
        </SplitItem>
      </Split>

      <div className="co-console-subpage__main">
        <div className="co-hub-perspective pf-v6-u-mb-md">
          <Select
            isOpen={perspectiveOpen}
            onOpenChange={setPerspectiveOpen}
            selected={perspective}
            onSelect={(_event, value) => {
              if (value && (value === 'fleet' || value === 'core')) {
                setPerspective(value)
              }
              setPerspectiveOpen(false)
            }}
            toggle={(toggleRef) => (
              <MenuToggle
                ref={toggleRef}
                aria-label="Console perspective"
                icon={<CogIcon className="co-perspective-icon" />}
                onClick={() => setPerspectiveOpen((open) => !open)}
                isExpanded={perspectiveOpen}
                className="co-hub-perspective__toggle"
              >
                {perspectiveLabel}
              </MenuToggle>
            )}
          >
            <SelectList>
              {PERSPECTIVES.map((p) => (
                <SelectOption key={p.id} value={p.id}>
                  {p.label}
                </SelectOption>
              ))}
            </SelectList>
          </Select>
        </div>

        <Content component="p" className="pf-v6-u-mb-md">
          <Label color="blue" className="pf-v6-u-mr-sm">
            Observability
          </Label>
          <Label color="purple" className="pf-v6-u-mr-sm">
            ACS
          </Label>
          <Label color="teal" className="pf-v6-u-mr-sm">
            Pipelines
          </Label>
          <Label color="grey">Insights · Fleet</Label>
        </Content>

        <Card>
          <CardBody>
            <Table aria-label="Recommendations" variant="compact">
              <Thead>
                <Tr>
                  <Th>Impact</Th>
                  <Th>Recommendation</Th>
                  <Th>Type</Th>
                  <Th>Domain</Th>
                  <Th>Environment</Th>
                  {isFleet && <Th>Scope</Th>}
                  <Th>Status</Th>
                  <Th />
                </Tr>
              </Thead>
              <Tbody>
                {ROWS.map((r) => (
                  <Tr key={r.id}>
                    <Td dataLabel="Impact">
                      <Label color={r.impact >= 70 ? 'red' : r.impact >= 40 ? 'orange' : 'grey'}>{r.impact}</Label>
                    </Td>
                    <Td dataLabel="Recommendation">{r.title}</Td>
                    <Td dataLabel="Type">
                      <Label color={r.type === 'ai' ? 'blue' : 'grey'}>{r.type === 'ai' ? 'AI agent' : 'Deterministic'}</Label>
                    </Td>
                    <Td dataLabel="Domain">{r.domain}</Td>
                    <Td dataLabel="Environment">
                      <Label variant="outline">{r.env}</Label>
                    </Td>
                    {isFleet && <Td dataLabel="Scope">{r.clusters}</Td>}
                    <Td dataLabel="Status">{r.status}</Td>
                    <Td dataLabel="Actions">
                      {r.type === 'ai' ? (
                        <Link to="/ai-interconnect-demo/tour/post-50/2">Review</Link>
                      ) : (
                        <Button variant={ButtonVariant.link} isInline>
                          View
                        </Button>
                      )}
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
