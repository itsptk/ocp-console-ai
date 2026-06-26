import { Card, CardBody, Content, Title } from '@patternfly/react-core'

type Props = {
  title: string
}

/** Empty placeholder for Agentic Plans nav items (prototype). */
export const AgenticPlansStubPage = ({ title }: Props) => (
  <div className="co-console-subpage">
    <Title headingLevel="h1" size="2xl">
      {title}
    </Title>
    <div className="co-console-subpage__main pf-v6-u-mt-lg">
      <Card>
        <CardBody>
          <Content>No content in this prototype yet.</Content>
        </CardBody>
      </Card>
    </div>
  </div>
)
