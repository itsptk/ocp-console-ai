import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  ButtonVariant,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListGroup,
  DescriptionListTerm,
  Flex,
  FlexItem,
  Split,
  SplitItem,
  Tab,
  Tabs,
  TabTitleText,
  Title,
} from '@patternfly/react-core'
import { AngleDownIcon, GlobeIcon, OutlinedStarIcon, PencilAltIcon } from '@patternfly/react-icons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { PodYamlViewer } from '../components/PodYamlViewer'
import { getUserDefinedNetworkByName, USER_DEFINED_NETWORK_YAML_BY_NAME } from '../data/seedUserDefinedNetworks'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

export const UserDefinedNetworkDetailsPage = () => {
  const { udnName: udnNameParam } = useParams<{ udnName: string }>()
  const udnName = udnNameParam ? decodeURIComponent(udnNameParam) : ''
  const udn = udnName ? getUserDefinedNetworkByName(udnName) : undefined
  const seedYaml = udnName ? USER_DEFINED_NETWORK_YAML_BY_NAME[udnName] : undefined

  const [activeTab, setActiveTab] = useState<string | number>(0)

  if (!udnName || !udn || !seedYaml) {
    return <Navigate to="/networking/user-defined-networks" replace />
  }

  return (
    <div className="co-pod-detail-page">
      <ConsoleProjectToggle />

      <Breadcrumb className="co-pod-detail-breadcrumb">
        <BreadcrumbItem component={Link} to="/networking/user-defined-networks">
          UserDefinedNetworks
        </BreadcrumbItem>
        <BreadcrumbItem isActive>UserDefinedNetwork details</BreadcrumbItem>
      </Breadcrumb>

      <div className="co-pod-detail-header">
        <Split hasGutter>
          <SplitItem isFilled>
            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
              <FlexItem>
                <span className="co-udn-resource-badge" aria-hidden>
                  UDN
                </span>
              </FlexItem>
              <FlexItem>
                <Title headingLevel="h1" size="2xl" className="co-pod-detail-title">
                  {udnName}
                </Title>
              </FlexItem>
            </Flex>
          </SplitItem>
          <SplitItem>
            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
              <FlexItem>
                <Button variant={ButtonVariant.plain} aria-label="Favorite" icon={<OutlinedStarIcon />} />
              </FlexItem>
              <FlexItem>
                <Button variant={ButtonVariant.secondary} icon={<AngleDownIcon />} iconPosition="end">
                  Actions
                </Button>
              </FlexItem>
            </Flex>
          </SplitItem>
        </Split>
      </div>

      <Tabs
        activeKey={activeTab}
        onSelect={(_e, key) => setActiveTab(key)}
        className="co-pod-detail-tabs"
        aria-label="UserDefinedNetwork"
        inset={{ default: 'insetNone', md: 'insetSm' }}
        mountOnEnter
      >
        <Tab eventKey={0} title={<TabTitleText>Details</TabTitleText>}>
          <div className="co-pod-detail-tab-body">
            <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
              UserDefinedNetwork details
            </Title>

            <div className="co-pod-detail-dl-grid">
              <DescriptionList isCompact className="co-pod-detail-dl">
                <DescriptionListGroup>
                  <DescriptionListTerm>Name</DescriptionListTerm>
                  <DescriptionListDescription>{udnName}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Namespace</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <span className="co-pod-detail-kind-badge co-pod-detail-kind-badge--ns" aria-hidden>
                          NS
                        </span>
                      </FlexItem>
                      <FlexItem>
                        <Link to="/overview" className="pf-v6-c-button pf-m-link pf-m-inline">
                          {udn.namespace}
                        </Link>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Labels</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
                      <FlexItem>
                        <span className="co-pod-detail-annotations-placeholder">No labels</span>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.link} isInline icon={<PencilAltIcon />} iconPosition="end">
                          Edit
                        </Button>
                      </FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Annotations</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Button variant={ButtonVariant.link} isInline icon={<PencilAltIcon />} iconPosition="end">
                      1 annotation
                    </Button>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Created at</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <GlobeIcon className="co-pod-detail-inline-icon" />
                      </FlexItem>
                      <FlexItem>{createdFmt.format(new Date(udn.createdAt))}</FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Owner</DescriptionListTerm>
                  <DescriptionListDescription>No owner</DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>

              <DescriptionList isCompact className="co-pod-detail-dl">
                <DescriptionListGroup>
                  <DescriptionListTerm>Topology</DescriptionListTerm>
                  <DescriptionListDescription>{udn.topology}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>MTU</DescriptionListTerm>
                  <DescriptionListDescription>{udn.mtuSummary}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Role</DescriptionListTerm>
                  <DescriptionListDescription>{udn.role}</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Subnets</DescriptionListTerm>
                  <DescriptionListDescription>
                    <DescriptionList isCompact>
                      <DescriptionListGroup>
                        <DescriptionListTerm>CIDR</DescriptionListTerm>
                        <DescriptionListDescription>{udn.cidr}</DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>HostSubnet</DescriptionListTerm>
                        <DescriptionListDescription>{udn.hostSubnetPrefix}</DescriptionListDescription>
                      </DescriptionListGroup>
                    </DescriptionList>
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>JoinSubnets</DescriptionListTerm>
                  <DescriptionListDescription>{udn.joinSubnetsSummary}</DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>
            </div>
          </div>
        </Tab>
        <Tab eventKey={1} title={<TabTitleText>YAML</TabTitleText>}>
          <div className="co-pod-detail-tab-body co-pod-detail-tab-body--yaml">
            <PodYamlViewer yaml={seedYaml} />
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}
