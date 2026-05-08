import { Link } from 'react-router-dom'
import {
  Button,
  ButtonVariant,
  Content,
  Flex,
  FlexItem,
  Split,
  SplitItem,
  Title,
} from '@patternfly/react-core'
import { EllipsisVIcon, OutlinedStarIcon, SyncAltIcon } from '@patternfly/react-icons'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'
import { SEED_NETWORK_POLICIES } from '../data/seedNetworkPolicies'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

export const NetworkPoliciesPage = () => {
  return (
    <div className="co-netpol-list-page">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl" className="co-netpol-list-title">
            NetworkPolicies
          </Title>
          <Content component="small" className="co-console-subpage-meta">
            Project: {DEMO_PROJECT_NAME} | Namespace: {DEMO_PROJECT_NAME}
          </Content>
        </SplitItem>
        <SplitItem>
          <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Favorite" icon={<OutlinedStarIcon />} />
            </FlexItem>
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Refresh" icon={<SyncAltIcon />} />
            </FlexItem>
            <FlexItem>
              <Button variant={ButtonVariant.secondary} icon={<EllipsisVIcon />} iconPosition="end">
                Actions
              </Button>
            </FlexItem>
          </Flex>
        </SplitItem>
      </Split>

      <div className="co-netpol-list-table-shell">
        <Table aria-label="NetworkPolicies" variant="compact">
          <Thead>
            <Tr>
              <Th>Name</Th>
              <Th>Namespace</Th>
              <Th>Pod selector</Th>
              <Th>Policy types</Th>
              <Th>Age</Th>
            </Tr>
          </Thead>
          <Tbody>
            {SEED_NETWORK_POLICIES.map((row) => (
              <Tr key={row.id}>
                <Td dataLabel="Name">
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <FlexItem>
                      <span className="co-np-resource-badge" aria-hidden>
                        NP
                      </span>
                    </FlexItem>
                    <FlexItem>
                      <Link
                        to={`/networking/networkpolicies/${encodeURIComponent(row.name)}`}
                        className="pf-v6-c-button pf-m-link pf-m-inline"
                      >
                        {row.name}
                      </Link>
                    </FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Namespace">{row.namespace}</Td>
                <Td dataLabel="Pod selector">{row.podSelector}</Td>
                <Td dataLabel="Policy types">{row.policyTypes}</Td>
                <Td dataLabel="Age">{createdFmt.format(new Date(row.createdAt))}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}
