import { Button, ButtonVariant, Card, CardBody, Content, Flex, FlexItem, Split, SplitItem, Title } from '@patternfly/react-core'
import { OutlinedStarIcon } from '@patternfly/react-icons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'

type Props = {
  title: string
  emptyMessage: string
}

export const WorkloadResourcePage = ({ title, emptyMessage }: Props) => {
  return (
    <div className="co-console-subpage">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            {title}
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
        <Card>
          <CardBody>
            <Content>{emptyMessage}</Content>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
