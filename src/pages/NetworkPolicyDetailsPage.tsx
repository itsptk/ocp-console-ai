import { useCallback, useMemo, useState } from 'react'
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
import { AngleDownIcon, DownloadIcon, GlobeIcon, OutlinedStarIcon, PencilAltIcon } from '@patternfly/react-icons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { PodYamlViewer } from '../components/PodYamlViewer'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'
import { NETWORK_POLICY_YAML_BY_NAME } from '../data/seedNetworkPolicies'
import { useRegisterPageContext } from '../state/useLightspeedPageContext'
import { useLightspeedUi } from '../state/useLightspeedUi'

type NetworkPolicyDetailsInnerProps = {
  policyName: string
  canonicalYaml: string
}

function NetworkPolicyDetailsInner({ policyName, canonicalYaml }: NetworkPolicyDetailsInnerProps) {
  const { openWithContext } = useLightspeedUi()
  useRegisterPageContext({
    source: 'netpol-details-page',
    title: `NetworkPolicy: ${policyName}`,
    summary: `Namespace ${DEMO_PROJECT_NAME}`,
  })
  const [activeTab, setActiveTab] = useState<string | number>(1)
  const [yamlDraft, setYamlDraft] = useState(canonicalYaml)
  const [savedFlash, setSavedFlash] = useState(false)

  const resetYaml = useCallback(() => {
    setYamlDraft(canonicalYaml)
  }, [canonicalYaml])

  const downloadYaml = useCallback(() => {
    const blob = new Blob([yamlDraft], { type: 'text/yaml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${policyName || 'networkpolicy'}.yaml`
    a.click()
    URL.revokeObjectURL(url)
  }, [policyName, yamlDraft])

  const onSave = useCallback(() => {
    setSavedFlash(true)
    window.setTimeout(() => setSavedFlash(false), 2000)
  }, [])

  return (
    <div className="co-netpol-detail-page">
      <ConsoleProjectToggle />

      <Breadcrumb className="co-netpol-detail-breadcrumb">
        <BreadcrumbItem component={Link} to="/networking/networkpolicies">
          NetworkPolicies
        </BreadcrumbItem>
        <BreadcrumbItem isActive>NetworkPolicy details</BreadcrumbItem>
      </Breadcrumb>

      <div className="co-netpol-detail-header">
        <Split hasGutter>
          <SplitItem isFilled>
            <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
              <FlexItem>
                <span className="co-np-resource-badge" aria-hidden>
                  NP
                </span>
              </FlexItem>
              <FlexItem>
                <Title headingLevel="h1" size="2xl" className="co-pod-detail-title">
                  {policyName}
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
        className="co-pod-detail-tabs co-netpol-detail-tabs"
        aria-label="NetworkPolicy"
        inset={{ default: 'insetNone', md: 'insetNone' }}
        mountOnEnter
      >
        <Tab eventKey={0} title={<TabTitleText>Details</TabTitleText>}>
          <div className="co-pod-detail-tab-body">
            <Title headingLevel="h2" size="xl" className="co-pod-detail-section-title">
              NetworkPolicy details
            </Title>
            <div className="co-pod-detail-dl-grid">
              <DescriptionList isCompact className="co-pod-detail-dl">
                <DescriptionListGroup>
                  <DescriptionListTerm>Name</DescriptionListTerm>
                  <DescriptionListDescription>{policyName}</DescriptionListDescription>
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
                          {DEMO_PROJECT_NAME}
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
                        {policyName === 'ai-agent-aap-only' ? (
                          <span>app.kubernetes.io/name=ai-agent</span>
                        ) : (
                          <span className="co-pod-detail-annotations-placeholder">No labels</span>
                        )}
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
                  <DescriptionListTerm>Created at</DescriptionListTerm>
                  <DescriptionListDescription>
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <FlexItem>
                        <GlobeIcon className="co-pod-detail-inline-icon" />
                      </FlexItem>
                      <FlexItem>Apr 27, 2026, 5:30 PM</FlexItem>
                    </Flex>
                  </DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>
              <DescriptionList isCompact className="co-pod-detail-dl">
                <DescriptionListGroup>
                  <DescriptionListTerm>Pod selector</DescriptionListTerm>
                  <DescriptionListDescription>
                    {policyName === 'ai-agent-aap-only' ? 'app=ai-agent' : 'all pods'}
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Policy types</DescriptionListTerm>
                  <DescriptionListDescription>
                    {policyName === 'ai-agent-aap-only' ? 'Ingress, Egress' : 'Egress'}
                  </DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>
            </div>
          </div>
        </Tab>
        <Tab eventKey={1} title={<TabTitleText>YAML</TabTitleText>}>
          <div className="co-pod-detail-tab-body co-pod-detail-tab-body--yaml">
            <div className="co-netpol-yaml-editor-card">
              <PodYamlViewer yaml={yamlDraft || canonicalYaml} />
              <div className="co-netpol-yaml-footer">
                <Flex
                  justifyContent={{ default: 'justifyContentSpaceBetween' }}
                  alignItems={{ default: 'alignItemsCenter' }}
                  flexWrap={{ default: 'wrap' }}
                  gap={{ default: 'gapMd' }}
                >
                  <FlexItem>
                    <Flex gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                      <FlexItem>
                        <Button variant={ButtonVariant.primary} onClick={onSave}>
                          Save
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.secondary} onClick={resetYaml}>
                          Reload
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.secondary} onClick={resetYaml}>
                          Cancel
                        </Button>
                      </FlexItem>
                      {savedFlash ? (
                        <FlexItem>
                          <span className="co-pod-yaml-copied">Saved (demo)</span>
                        </FlexItem>
                      ) : null}
                    </Flex>
                  </FlexItem>
                  <FlexItem>
                    <Flex gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                      <FlexItem>
                        <Button
                          variant={ButtonVariant.secondary}
                          onClick={() =>
                            openWithContext({
                              source: 'netpol-details-yaml',
                              title: `NetworkPolicy: ${policyName}`,
                              summary: `Namespace ${DEMO_PROJECT_NAME}. YAML editor context (demo).`,
                              suggestedPrompt: `Summarize what this NetworkPolicy allows and denies for policy ${policyName}.`,
                            })
                          }
                        >
                          Ask about this policy
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.secondary} icon={<DownloadIcon />} iconPosition="start" onClick={downloadYaml}>
                          Download
                        </Button>
                      </FlexItem>
                    </Flex>
                  </FlexItem>
                </Flex>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

export const NetworkPolicyDetailsPage = () => {
  const { policyName: policyNameParam } = useParams<{ policyName: string }>()
  const policyName = policyNameParam ? decodeURIComponent(policyNameParam) : ''
  const seedYaml = policyName ? NETWORK_POLICY_YAML_BY_NAME[policyName] : undefined

  const canonicalYaml = useMemo(() => seedYaml ?? '', [seedYaml])

  if (!policyName || !seedYaml) {
    return <Navigate to="/networking/networkpolicies" replace />
  }

  return <NetworkPolicyDetailsInner key={policyName} policyName={policyName} canonicalYaml={canonicalYaml} />
}
