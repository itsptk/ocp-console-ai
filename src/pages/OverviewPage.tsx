import {
  Button,
  ButtonVariant,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Content,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListGroup,
  DescriptionListTerm,
  Divider,
  Flex,
  FlexItem,
  Grid,
  GridItem,
  Icon,
  Label,
  List,
  ListItem,
  Stack,
  StackItem,
  Tabs,
  Tab,
  TabTitleText,
  Title,
} from '@patternfly/react-core'
import {
  AngleDownIcon,
  AngleRightIcon,
  ClipboardCheckIcon,
  ExclamationTriangleIcon,
  ExternalLinkAltIcon,
  FlagIcon,
  GlobeIcon,
  OutlinedCheckCircleIcon,
  OutlinedQuestionCircleIcon,
  StarIcon,
  TimesIcon,
} from '@patternfly/react-icons'
import { useMemo, useState } from 'react'
import { OPENSHIFT_LIGHTSPEED_VERSION } from '../constants/lightspeed'
import { ScenarioToolbar } from '../components/ScenarioToolbar'
import { useDemoState } from '../state/demoState'
import { useLightspeedUi } from '../state/useLightspeedUi'

export const OverviewPage = () => {
  const { events } = useDemoState()
  const { openWithContext } = useLightspeedUi()
  const [gettingStartedOpen, setGettingStartedOpen] = useState(true)

  const recentEvents = useMemo(
    () =>
      [...events].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 8),
    [events],
  )

  return (
    <div className="co-overview-canvas">
      <div className="co-overview-shell">
        <div className="co-overview-header">
          <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsFlexStart' }}>
            <FlexItem>
              <Title headingLevel="h1" size="2xl" className="co-overview-page-title">
                Overview
              </Title>
            </FlexItem>
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Favorite">
                <StarIcon />
              </Button>
            </FlexItem>
          </Flex>
        </div>

        <Tabs defaultActiveKey={0} className="co-overview-tabs" aria-label="Overview">
          <Tab eventKey={0} title={<TabTitleText>Cluster</TabTitleText>}>
            <div className="co-overview-tab-panel">
              <Stack hasGutter>
                <StackItem>
                  <Card isPlain component="div" className="co-getting-started-card">
                    <CardHeader className="co-getting-started-card__header">
                      <Flex
                        justifyContent={{ default: 'justifyContentSpaceBetween' }}
                        alignItems={{ default: 'alignItemsCenter' }}
                        flexWrap={{ default: 'nowrap' }}
                      >
                        <FlexItem>
                          <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapMd' }}>
                            <Button
                              variant={ButtonVariant.plain}
                              aria-expanded={gettingStartedOpen}
                              aria-controls="getting-started-body"
                              id="getting-started-toggle"
                              onClick={() => setGettingStartedOpen((o) => !o)}
                              className="co-getting-started-chevron"
                            >
                              <AngleDownIcon />
                            </Button>
                            <Title headingLevel="h4" size="md" className="co-getting-started-title">
                              Getting started resources
                            </Title>
                            <Button variant={ButtonVariant.plain} aria-label="Learn about getting started resources">
                              <OutlinedQuestionCircleIcon />
                            </Button>
                          </Flex>
                        </FlexItem>
                        <FlexItem>
                          <Button variant={ButtonVariant.plain} aria-label="Dismiss getting started">
                            <TimesIcon />
                          </Button>
                        </FlexItem>
                      </Flex>
                    </CardHeader>
                    {gettingStartedOpen && (
                      <CardBody id="getting-started-body" className="co-getting-started-card__body">
                        <Grid hasGutter className="co-gs-three-col">
                          <GridItem span={12} md={4} className="co-gs-col co-gs-col--setup">
                            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                              <FlexItem>
                                <Icon size="lg" className="co-gs-setup-icon">
                                  <ClipboardCheckIcon />
                                </Icon>
                              </FlexItem>
                              <FlexItem flex={{ default: 'flex_1' }}>
                                <Title headingLevel="h5" size="md" className="co-gs-setup-title">
                                  Set up your cluster
                                </Title>
                                <Content component="p" className="co-gs-body-text">
                                  Finish setting up your cluster with recommended configurations.
                                </Content>
                                <List isPlain className="co-gs-link-list">
                                  <ListItem className="co-gs-link-row">
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-setup-link"
                                    >
                                      Take console tour
                                    </Button>
                                  </ListItem>
                                  <ListItem className="co-gs-link-row">
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-setup-link"
                                    >
                                      Add identity providers
                                    </Button>
                                  </ListItem>
                                  <ListItem className="co-gs-link-row">
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-setup-link"
                                    >
                                      Configure alert receivers
                                    </Button>
                                  </ListItem>
                                </List>
                                <Divider className="co-gs-section-divider" />
                                <Button
                                  variant={ButtonVariant.link}
                                  isInline
                                  className="co-doc-link"
                                  icon={<ExternalLinkAltIcon />}
                                  iconPosition="end"
                                >
                                  View all steps in documentation
                                </Button>
                              </FlexItem>
                            </Flex>
                          </GridItem>

                          <GridItem span={12} md={4} className="co-gs-col co-gs-col--docs">
                            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                              <FlexItem>
                                <Icon size="lg" className="co-gs-col-icon co-gs-col-icon--purple">
                                  <GlobeIcon />
                                </Icon>
                              </FlexItem>
                              <FlexItem flex={{ default: 'flex_1' }}>
                                <Title headingLevel="h5" size="md" className="co-gs-heading-purple">
                                  Build with guided documentation
                                </Title>
                                <Content component="p" className="co-gs-body-text co-gs-body-text--spaced">
                                  Follow guided documentation to build applications and familiarize yourself with key features.
                                </Content>
                                <List isPlain className="co-gs-link-list">
                                  <ListItem className="co-gs-link-row">
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-inline-link"
                                    >
                                      Enable the Developer Perspective
                                    </Button>
                                  </ListItem>
                                  <ListItem className="co-gs-link-row">
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-inline-link"
                                    >
                                      Impersonating the system:admin user
                                    </Button>
                                  </ListItem>
                                </List>
                                <Divider className="co-gs-section-divider" />
                                <Button variant={ButtonVariant.link} isInline className="co-doc-link">
                                  View all quick starts
                                </Button>
                              </FlexItem>
                            </Flex>
                          </GridItem>

                          <GridItem span={12} md={4} className="co-gs-col co-gs-col--explore">
                            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                              <FlexItem>
                                <Icon size="lg" className="co-gs-col-icon co-gs-col-icon--orange">
                                  <FlagIcon />
                                </Icon>
                              </FlexItem>
                              <FlexItem flex={{ default: 'flex_1' }}>
                                <Title headingLevel="h5" size="md" className="co-gs-heading-orange">
                                  Explore new features and capabilities
                                </Title>
                                <Stack hasGutter className="co-gs-feature-stack">
                                  <StackItem>
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-feature-title-link"
                                    >
                                      OpenShift AI
                                    </Button>
                                    <Content component="p" className="co-gs-muted">
                                      Build, deploy, and manage AI-enabled applications.
                                    </Content>
                                  </StackItem>
                                  <StackItem>
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-feature-title-link"
                                    >
                                      Trusted Software Supply Chain
                                    </Button>
                                    <Content component="p" className="co-gs-muted">
                                      Assess risk, validate integrity, secure artifacts, release safely.
                                    </Content>
                                  </StackItem>
                                  <StackItem>
                                    <Button
                                      variant={ButtonVariant.link}
                                      isInline
                                      icon={<AngleRightIcon />}
                                      iconPosition="end"
                                      className="co-gs-feature-title-link"
                                      onClick={() =>
                                        openWithContext({
                                          source: 'overview-getting-started',
                                          title: 'OpenShift Lightspeed',
                                          summary:
                                            'You opened Lightspeed from the cluster overview Getting Started card. In a real cluster, context would include the current perspective and selected project.',
                                          suggestedPrompt: 'What can OpenShift Lightspeed help me with on this cluster?',
                                        })
                                      }
                                    >
                                      OpenShift Lightspeed
                                    </Button>
                                    <Content component="p" className="co-gs-muted">
                                      Your personal AI helper.
                                    </Content>
                                  </StackItem>
                                </Stack>
                                <Divider className="co-gs-section-divider" />
                                <Button
                                  variant={ButtonVariant.link}
                                  isInline
                                  className="co-doc-link"
                                  icon={<ExternalLinkAltIcon />}
                                  iconPosition="end"
                                >
                                  See what&apos;s new in OpenShift 5.0
                                </Button>
                              </FlexItem>
                            </Flex>
                          </GridItem>
                        </Grid>
                      </CardBody>
                    )}
                  </Card>
                </StackItem>

                <StackItem>
                  <Grid hasGutter className="co-overview-bottom-grid">
                    <GridItem span={12} md={4}>
                      <Card isFullHeight className="co-overview-detail-card">
                        <CardHeader
                          actions={{
                            actions: (
                              <Button variant={ButtonVariant.link} isInline>
                                View settings
                              </Button>
                            ),
                          }}
                        >
                          <CardTitle>Details</CardTitle>
                        </CardHeader>
                        <CardBody>
                          <DescriptionList isCompact>
                            <DescriptionListGroup>
                              <DescriptionListTerm>Cluster API address</DescriptionListTerm>
                              <DescriptionListDescription>
                                <Button variant={ButtonVariant.link} isInline>
                                  https://api.thar11to.devcluster.openshift.com:6443
                                </Button>
                              </DescriptionListDescription>
                            </DescriptionListGroup>
                            <DescriptionListGroup>
                              <DescriptionListTerm>Cluster ID</DescriptionListTerm>
                              <DescriptionListDescription>
                                f8e7e6d5-c4b3-21a0-9876-543210fedcba ·{' '}
                                <Button variant={ButtonVariant.link} isInline>
                                  OpenShift Cluster Manager
                                </Button>
                              </DescriptionListDescription>
                            </DescriptionListGroup>
                            <DescriptionListGroup>
                              <DescriptionListTerm>Infrastructure provider</DescriptionListTerm>
                              <DescriptionListDescription>GCP</DescriptionListDescription>
                            </DescriptionListGroup>
                            <DescriptionListGroup>
                              <DescriptionListTerm>OpenShift version</DescriptionListTerm>
                              <DescriptionListDescription>5.0.0-ec.2026-04-27-091500</DescriptionListDescription>
                            </DescriptionListGroup>
                            <DescriptionListGroup>
                              <DescriptionListTerm>OpenShift Lightspeed version</DescriptionListTerm>
                              <DescriptionListDescription>{OPENSHIFT_LIGHTSPEED_VERSION}</DescriptionListDescription>
                            </DescriptionListGroup>
                            <DescriptionListGroup>
                              <DescriptionListTerm>Service Level Agreement (SLA)</DescriptionListTerm>
                              <DescriptionListDescription>
                                Self-support Red Hat OpenShift Service for Cloud Services · 60 days remaining ·{' '}
                                <Button variant={ButtonVariant.link} isInline>
                                  Manage subscription settings
                                </Button>
                              </DescriptionListDescription>
                            </DescriptionListGroup>
                            <DescriptionListGroup>
                              <DescriptionListTerm>Update channel</DescriptionListTerm>
                              <DescriptionListDescription>stable-5.0</DescriptionListDescription>
                            </DescriptionListGroup>
                          </DescriptionList>
                        </CardBody>
                      </Card>
                    </GridItem>

                    <GridItem span={12} md={4}>
                      <Card isFullHeight className="co-overview-detail-card">
                        <CardHeader
                          actions={{
                            actions: (
                              <Button variant={ButtonVariant.link} isInline>
                                View alerts
                              </Button>
                            ),
                          }}
                        >
                          <CardTitle>Status</CardTitle>
                        </CardHeader>
                        <CardBody>
                          <Stack hasGutter>
                            <StackItem>
                              <Flex spaceItems={{ default: 'spaceItemsMd' }} flexWrap={{ default: 'wrap' }}>
                                <FlexItem>
                                  <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                                    <FlexItem>
                                      <Icon status="success" size="sm">
                                        <OutlinedCheckCircleIcon />
                                      </Icon>
                                    </FlexItem>
                                    <FlexItem>
                                      <Content component="small">Cluster</Content>
                                    </FlexItem>
                                  </Flex>
                                </FlexItem>
                                <FlexItem>
                                  <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                                    <FlexItem>
                                      <Icon status="success" size="sm">
                                        <OutlinedCheckCircleIcon />
                                      </Icon>
                                    </FlexItem>
                                    <FlexItem>
                                      <Content component="small">Control Plane</Content>
                                    </FlexItem>
                                  </Flex>
                                </FlexItem>
                                <FlexItem>
                                  <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                                    <FlexItem>
                                      <Icon status="success" size="sm">
                                        <OutlinedCheckCircleIcon />
                                      </Icon>
                                    </FlexItem>
                                    <FlexItem>
                                      <Content component="small">Operators</Content>
                                    </FlexItem>
                                  </Flex>
                                </FlexItem>
                                <FlexItem>
                                  <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                                    <FlexItem>
                                      <Icon status="success" size="sm">
                                        <OutlinedCheckCircleIcon />
                                      </Icon>
                                    </FlexItem>
                                    <FlexItem>
                                      <Content component="small">Dynamic Plugins</Content>
                                    </FlexItem>
                                  </Flex>
                                </FlexItem>
                              </Flex>
                            </StackItem>
                            <StackItem>
                              <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                                <FlexItem>
                                  <Icon status="success" size="sm">
                                    <OutlinedCheckCircleIcon />
                                  </Icon>
                                </FlexItem>
                                <FlexItem>
                                  <Content component="small">Insights</Content>
                                </FlexItem>
                                <FlexItem>
                                  <Label color="green">0 issues found</Label>
                                </FlexItem>
                              </Flex>
                            </StackItem>
                            <StackItem>
                              <Divider />
                              <Stack hasGutter>
                                <StackItem>
                                  <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                                    <FlexItem>
                                      <Icon status="warning" size="sm">
                                        <ExclamationTriangleIcon />
                                      </Icon>
                                    </FlexItem>
                                    <FlexItem flex={{ default: 'flex_1' }}>
                                      <Title headingLevel="h4" size="md">
                                        CannotRetrieveUpdates
                                      </Title>
                                      <Content component="small">Mar 3, 2026, 9:37 AM</Content>
                                      <Content component="p">
                                        Unable to retrieve available updates from the cluster. View all alerts for more
                                        details.
                                      </Content>
                                      <Button variant={ButtonVariant.link} isInline>
                                        View details
                                      </Button>
                                    </FlexItem>
                                  </Flex>
                                </StackItem>
                                <StackItem>
                                  <Flex spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsFlexStart' }}>
                                    <FlexItem>
                                      <Icon status="warning" size="sm">
                                        <ExclamationTriangleIcon />
                                      </Icon>
                                    </FlexItem>
                                    <FlexItem flex={{ default: 'flex_1' }}>
                                      <Title headingLevel="h4" size="md">
                                        AlertmanagerReceiversNotConfigured
                                      </Title>
                                      <Content component="small">Mar 3, 2026, 9:36 AM</Content>
                                      <Content component="p">
                                        Configure notification receivers to receive relevant alerts based on severity.
                                      </Content>
                                      <Button variant={ButtonVariant.link} isInline>
                                        Configure
                                      </Button>
                                    </FlexItem>
                                  </Flex>
                                </StackItem>
                              </Stack>
                            </StackItem>
                          </Stack>
                        </CardBody>
                      </Card>
                    </GridItem>

                    <GridItem span={12} md={4}>
                      <Card isFullHeight className="co-overview-detail-card">
                        <CardHeader
                          actions={{
                            actions: (
                              <Button variant={ButtonVariant.link} isInline>
                                View all events
                              </Button>
                            ),
                          }}
                        >
                          <CardTitle>Activity</CardTitle>
                        </CardHeader>
                        <CardBody>
                          <Content component="small">Ongoing</Content>
                          <Content component="p">There are no ongoing activities.</Content>
                          <Divider />
                          <Flex
                            justifyContent={{ default: 'justifyContentSpaceBetween' }}
                            alignItems={{ default: 'alignItemsCenter' }}
                          >
                            <FlexItem>
                              <Content component="small">Recent events</Content>
                            </FlexItem>
                            <FlexItem>
                              <Button variant={ButtonVariant.link} isInline>
                                Pause
                              </Button>
                            </FlexItem>
                          </Flex>
                          <List isPlain>
                            {recentEvents.map((event) => (
                              <ListItem key={event.id}>
                                <Flex spaceItems={{ default: 'spaceItemsMd' }} alignItems={{ default: 'alignItemsCenter' }}>
                                  <FlexItem>
                                    <Content component="small">
                                      {new Date(event.timestamp).toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                      })}
                                    </Content>
                                  </FlexItem>
                                  <FlexItem>
                                    <Label color="teal">P</Label>
                                  </FlexItem>
                                  <FlexItem flex={{ default: 'flex_1' }}>
                                    <Content component="small">{event.message}</Content>
                                  </FlexItem>
                                  <FlexItem>
                                    <Button variant={ButtonVariant.plain} aria-label="Expand event">
                                      <AngleRightIcon />
                                    </Button>
                                  </FlexItem>
                                </Flex>
                              </ListItem>
                            ))}
                          </List>
                        </CardBody>
                      </Card>
                    </GridItem>
                  </Grid>
                </StackItem>

                <StackItem>
                  <Divider />
                  <ScenarioToolbar />
                </StackItem>
              </Stack>
            </div>
          </Tab>
        </Tabs>
      </div>
    </div>
  )
}
