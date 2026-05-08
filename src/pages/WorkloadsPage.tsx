import { useState } from 'react'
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
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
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
import type { Workload } from '../types'

export const WorkloadsPage = () => {
  const { workloads, deleteWorkload, toggleWorkloadHealth } = useDemoState()
  const [pendingDelete, setPendingDelete] = useState<Workload | null>(null)

  return (
    <div className="co-console-subpage">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Deployments
          </Title>
          <Content component="small" className="co-console-subpage-meta">
            Project: {DEMO_PROJECT_NAME} | Namespace: {DEMO_PROJECT_NAME}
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
              <CardTitle>Deployments and deployment configs</CardTitle>
              <CardBody>
                <Table aria-label="Workloads table">
                  <Thead>
                    <Tr>
                      <Th>Name</Th>
                      <Th>Type</Th>
                      <Th>Project</Th>
                      <Th>Replicas</Th>
                      <Th>Health</Th>
                      <Th>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {workloads.map((workload) => (
                      <Tr key={workload.id}>
                        <Td dataLabel="Name">{workload.name}</Td>
                        <Td dataLabel="Type">{workload.kind}</Td>
                        <Td dataLabel="Project">{workload.project}</Td>
                        <Td dataLabel="Replicas">{workload.replicas}</Td>
                        <Td dataLabel="Health">
                          <Label color={workload.health === 'Running' ? 'green' : 'orange'}>{workload.health}</Label>
                        </Td>
                        <Td dataLabel="Actions">
                          <Flex spaceItems={{ default: 'spaceItemsSm' }}>
                            <FlexItem>
                              <Button variant="secondary" onClick={() => toggleWorkloadHealth(workload.id)}>
                                Toggle health
                              </Button>
                            </FlexItem>
                            <FlexItem>
                              <Button variant="danger" onClick={() => setPendingDelete(workload)}>
                                Delete
                              </Button>
                            </FlexItem>
                          </Flex>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </CardBody>
            </Card>
          </StackItem>
        </Stack>
      </div>

      <Modal isOpen={!!pendingDelete} onClose={() => setPendingDelete(null)}>
        <ModalHeader title="Delete workload?" />
        <ModalBody>
          This will remove <strong>{pendingDelete?.name}</strong> from the demo state.
        </ModalBody>
        <ModalFooter>
          <Button
            variant="danger"
            onClick={() => {
              if (pendingDelete) {
                deleteWorkload(pendingDelete.id)
              }
              setPendingDelete(null)
            }}
          >
            Delete
          </Button>
          <Button variant="link" onClick={() => setPendingDelete(null)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}
