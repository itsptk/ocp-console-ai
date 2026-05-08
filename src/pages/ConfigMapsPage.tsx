import { useMemo, useState } from 'react'
import {
  Alert,
  Button,
  ButtonVariant,
  Card,
  CardBody,
  CardTitle,
  Content,
  Flex,
  FlexItem,
  Split,
  SplitItem,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { OutlinedStarIcon } from '@patternfly/react-icons'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import { CreateConfigMapModal } from '../components/CreateConfigMapModal'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'
import { useDemoState } from '../state/demoState'

export const ConfigMapsPage = () => {
  const { configMaps } = useDemoState()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const newestConfigMapName = useMemo(() => configMaps[0]?.name, [configMaps])

  return (
    <div className="co-console-subpage">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            ConfigMaps
          </Title>
          <Content component="small" className="co-console-subpage-meta">
            Project: {DEMO_PROJECT_NAME} | Showing all config maps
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
            <Button onClick={() => setIsCreateOpen(true)}>Create ConfigMap</Button>
          </StackItem>
          {newestConfigMapName && (
            <StackItem>
              <Alert variant="success" title={`Latest resource update: ${newestConfigMapName}`} isInline />
            </StackItem>
          )}
          <StackItem>
            <Card>
              <CardTitle>Resource list</CardTitle>
              <CardBody>
                <Table aria-label="ConfigMaps table">
                  <Thead>
                    <Tr>
                      <Th>Name</Th>
                      <Th>Project</Th>
                      <Th>Created</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {configMaps.map((configMap) => (
                      <Tr key={configMap.id}>
                        <Td dataLabel="Name">{configMap.name}</Td>
                        <Td dataLabel="Project">{configMap.project}</Td>
                        <Td dataLabel="Created">{new Date(configMap.createdAt).toLocaleString()}</Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </CardBody>
            </Card>
          </StackItem>
        </Stack>
      </div>

      <CreateConfigMapModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </div>
  )
}
