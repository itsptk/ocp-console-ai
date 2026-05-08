import {
  Button,
  Content,
  Flex,
  FlexItem,
  Label,
  Split,
  SplitItem,
} from '@patternfly/react-core'
import { useDemoState } from '../state/demoState'

export const ScenarioToolbar = () => {
  const { scenarioName, applyScenario, resetState } = useDemoState()

  return (
    <Split hasGutter>
      <SplitItem isFilled>
        <Flex
          alignItems={{ default: 'alignItemsCenter' }}
          spaceItems={{ default: 'spaceItemsMd' }}
        >
          <FlexItem>
            <Content component="small">Project: sally-project</Content>
          </FlexItem>
          <FlexItem>
            <Label isCompact color="blue">
              {scenarioName}
            </Label>
          </FlexItem>
        </Flex>
      </SplitItem>
      <SplitItem>
        <Flex spaceItems={{ default: 'spaceItemsSm' }}>
          <FlexItem>
            <Button variant="control" onClick={() => applyScenario('healthy')}>
              Load healthy
            </Button>
          </FlexItem>
          <FlexItem>
            <Button variant="control" onClick={() => applyScenario('degraded')}>
              Load degraded
            </Button>
          </FlexItem>
          <FlexItem>
            <Button variant="link" onClick={resetState}>
              Reset
            </Button>
          </FlexItem>
        </Flex>
      </SplitItem>
    </Split>
  )
}
