import { Link } from 'react-router-dom'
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
  Grid,
  GridItem,
  Label,
  List,
  ListItem,
  Page,
  PageSection,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { CheckCircleIcon, GlobeIcon, OutlinedClockIcon } from '@patternfly/react-icons'
import './landing-page.css'

const masthead = (
  <header className="co-landing-masthead">
    <div className="co-landing-masthead__inner">
      <Link to="/" className="co-landing-masthead__brand">
        <img
          src={`${import.meta.env.BASE_URL}openshift-masthead-logo.svg`}
          alt=""
          width={119}
          height={40}
        />
      </Link>
      <span className="co-landing-masthead__badge">Summit Act 1 · demo build</span>
    </div>
  </header>
)

export const LandingPage = () => {
  return (
    <Page masthead={masthead} id="landing-page" className="co-landing-page">
      <PageSection isWidthLimited className="co-landing-hero">
        <Stack hasGutter>
          <StackItem>
            <Label color="blue">Static mock console</Label>
          </StackItem>
          <StackItem>
            <Title headingLevel="h1" size="4xl" className="co-landing-hero__title">
              Summit Act 1 Demo
            </Title>
            <Content className="co-landing-hero__lead">
              OpenShift-style UI for stage and rehearsal: PatternFly 6, console chrome, seeded workloads and
              networking—no cluster, no API keys, works offline after you build once.
            </Content>
          </StackItem>
          <StackItem>
            <Flex gap={{ default: 'gapMd' }} flexWrap={{ default: 'wrap' }}>
              <FlexItem>
                <Link to="/workloads/pods" className="co-landing-cta-link">
                  <Button variant={ButtonVariant.primary} size="lg">
                    Open console demo
                  </Button>
                </Link>
              </FlexItem>
              <FlexItem>
                <Link to="/overview" className="co-landing-cta-link">
                  <Button variant={ButtonVariant.secondary} size="lg">
                    Open Overview
                  </Button>
                </Link>
              </FlexItem>
            </Flex>
          </StackItem>
        </Stack>
      </PageSection>

      <PageSection isWidthLimited variant="secondary" className="co-landing-features">
        <Grid hasGutter md={6} lg={4}>
          <GridItem>
            <Card isFullHeight className="co-landing-card">
              <CardTitle>
                <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                  <GlobeIcon className="co-landing-card__icon" />
                  Offline-safe
                </Flex>
              </CardTitle>
              <CardBody>
                <Content>
                  Ship the <code className="co-landing-code">dist/</code> folder or run <code className="co-landing-code">npm run demo</code>
                  —no backend required.
                </Content>
              </CardBody>
            </Card>
          </GridItem>
          <GridItem>
            <Card isFullHeight className="co-landing-card">
              <CardTitle>
                <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                  <OutlinedClockIcon className="co-landing-card__icon" />
                  Scenario-ready
                </Flex>
              </CardTitle>
              <CardBody>
                <Content>
                  Healthy / degraded presets, local persistence, and reset—so the story stays consistent take after take.
                </Content>
              </CardBody>
            </Card>
          </GridItem>
          <GridItem span={12} lg={4}>
            <Card isFullHeight className="co-landing-card">
              <CardTitle>
                <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                  <CheckCircleIcon className="co-landing-card__icon co-landing-card__icon--ok" />
                  What’s inside
                </Flex>
              </CardTitle>
              <CardBody>
                <List className="co-landing-list">
                  <ListItem>Overview, Workloads (Pods, Secrets), Networking (incl. UserDefinedNetworks)</ListItem>
                  <ListItem>Pod detail + YAML + terminal snippet</ListItem>
                  <ListItem>ConfigMaps, Topology, Events</ListItem>
                </List>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </PageSection>

      <PageSection isWidthLimited className="co-landing-share">
        <Title headingLevel="h2" size="xl">
          Share or host
        </Title>
        <Content className="co-landing-share__text">
          Send this URL as-is for a quick walkthrough, or host the static build on any static file host (GitLab Pages,
          S3, Netlify, etc.). For SPAs, configure the host to serve <code className="co-landing-code">index.html</code> for
          client routes.
        </Content>
        <div className="co-landing-terminal" aria-label="Example commands">
          <pre>
            npm install{'\n'}
            npm run build{'\n'}
            npm run demo{'  '}
            <span className="co-landing-terminal__hint"># then open http://localhost:4173</span>
          </pre>
        </div>
        <Divider className="co-landing-divider" />
        <Content component="small" className="co-landing-footnote">
          Not affiliated with a live OpenShift cluster. UI is for demonstration only.
        </Content>
      </PageSection>
    </Page>
  )
}
