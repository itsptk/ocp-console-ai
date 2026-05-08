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
import { SEED_USER_DEFINED_NETWORKS } from '../data/seedUserDefinedNetworks'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

export const UserDefinedNetworksPage = () => {
  return (
    <div className="co-netpol-list-page">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl" className="co-netpol-list-title">
            UserDefinedNetworks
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
        <Table aria-label="UserDefinedNetworks" variant="compact">
          <Thead>
            <Tr>
              <Th>Name</Th>
              <Th>Namespace</Th>
              <Th>Topology</Th>
              <Th>Role</Th>
              <Th>Subnet (CIDR)</Th>
              <Th>Age</Th>
            </Tr>
          </Thead>
          <Tbody>
            {SEED_USER_DEFINED_NETWORKS.map((row) => (
              <Tr key={row.id}>
                <Td dataLabel="Name">
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <FlexItem>
                      <span className="co-udn-resource-badge" aria-hidden>
                        UDN
                      </span>
                    </FlexItem>
                    <FlexItem>
                      <Link
                        to={`/networking/user-defined-networks/${encodeURIComponent(row.name)}`}
                        className="pf-v6-c-button pf-m-link pf-m-inline"
                      >
                        {row.name}
                      </Link>
                    </FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Namespace">{row.namespace}</Td>
                <Td dataLabel="Topology">{row.topology}</Td>
                <Td dataLabel="Role">{row.role}</Td>
                <Td dataLabel="Subnet (CIDR)">{row.cidr}</Td>
                <Td dataLabel="Age">{createdFmt.format(new Date(row.createdAt))}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}
