import {
  Button,
  ButtonVariant,
  Card,
  CardBody,
  CardTitle,
  Content,
  Flex,
  FlexItem,
  Label,
  Split,
  SplitItem,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { OutlinedStarIcon } from '@patternfly/react-icons'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'
import { useDemoState } from '../state/demoState'

export const EventsPage = () => {
  const { events } = useDemoState()

  return (
    <div className="co-console-subpage">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Events
          </Title>
          <Content component="small" className="co-console-subpage-meta">
            Project: {DEMO_PROJECT_NAME} | Recent namespace and workload activity
          </Content>
        </SplitItem>
        <SplitItem>
          <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Favorite" icon={<OutlinedStarIcon />} />
            </FlexItem>
          </Flex>
        </SplitItem>
      </Split>

      <div className="co-console-subpage__main">
        <Stack hasGutter>
          <StackItem>
            <Card>
              <CardTitle>Event stream</CardTitle>
              <CardBody>
                <Table aria-label="Events table">
                  <Thead>
                    <Tr>
                      <Th>Type</Th>
                      <Th>Resource</Th>
                      <Th>Message</Th>
                      <Th>Timestamp</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {events.map((event) => (
                      <Tr key={event.id}>
                        <Td dataLabel="Type">
                          <Label color={event.type === 'Warning' ? 'orange' : 'green'}>{event.type}</Label>
                        </Td>
                        <Td dataLabel="Resource">{event.resource}</Td>
                        <Td dataLabel="Message">{event.message}</Td>
                        <Td dataLabel="Timestamp">{new Date(event.timestamp).toLocaleString()}</Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </CardBody>
            </Card>
          </StackItem>
        </Stack>
      </div>
    </div>
  )
}
