import {
  Button,
  ButtonVariant,
  Card,
  CardBody,
  CardTitle,
  Content,
  Divider,
  Flex,
  FlexItem,
  Gallery,
  GalleryItem,
  Label,
  Split,
  SplitItem,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import {
  ExpandArrowsAltIcon,
  MinusIcon,
  OutlinedStarIcon,
  PlusIcon,
  RedoIcon,
} from '@patternfly/react-icons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'
import { useDemoState } from '../state/demoState'

export const TopologyPage = () => {
  const { workloads } = useDemoState()

  return (
    <div className="co-console-subpage">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Topology
          </Title>
          <Content component="small" className="co-console-subpage-meta">
            Project: {DEMO_PROJECT_NAME} | Application graph (mocked from seeded workloads)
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
        <Split hasGutter>
          <SplitItem isFilled>
            <Card>
              <CardTitle>
                <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }}>
                  <FlexItem>Topology canvas</FlexItem>
                  <FlexItem>
                    <Flex spaceItems={{ default: 'spaceItemsXs' }}>
                      <FlexItem>
                        <Button variant="control" aria-label="Zoom in">
                          <PlusIcon />
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant="control" aria-label="Zoom out">
                          <MinusIcon />
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant="control" aria-label="Fit to screen">
                          <ExpandArrowsAltIcon />
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant="control" aria-label="Reset view">
                          <RedoIcon />
                        </Button>
                      </FlexItem>
                    </Flex>
                  </FlexItem>
                </Flex>
              </CardTitle>
              <CardBody>
                <Gallery hasGutter minWidths={{ default: '220px' }}>
                  {workloads.map((workload) => (
                    <GalleryItem key={workload.id}>
                      <Card isCompact>
                        <CardTitle>{workload.name}</CardTitle>
                        <CardBody>
                          <Content component="small">{workload.kind}</Content>
                          <br />
                          <Label isCompact color={workload.health === 'Running' ? 'green' : 'orange'}>
                            {workload.health}
                          </Label>
                        </CardBody>
                      </Card>
                    </GalleryItem>
                  ))}
                </Gallery>
              </CardBody>
            </Card>
          </SplitItem>
          <SplitItem>
            <Card>
              <CardTitle>Details</CardTitle>
              <CardBody>
                <Content component="small">Selected workload</Content>
                <Content component="p">frontend</Content>
                <Divider />
                <Content component="small">Project</Content>
                <Content component="p">{DEMO_PROJECT_NAME}</Content>
                <Divider />
                <Content component="small">Actions</Content>
                <Stack hasGutter>
                  <StackItem>
                    <Button variant="secondary" isBlock>
                      Edit application grouping
                    </Button>
                  </StackItem>
                  <StackItem>
                    <Button variant="secondary" isBlock>
                      View logs
                    </Button>
                  </StackItem>
                  <StackItem>
                    <Button variant="danger" isBlock>
                      Delete component
                    </Button>
                  </StackItem>
                </Stack>
              </CardBody>
            </Card>
          </SplitItem>
        </Split>
      </div>
    </div>
  )
}
