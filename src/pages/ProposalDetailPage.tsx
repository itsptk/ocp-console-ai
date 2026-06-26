import { useState } from 'react'
import {
  Button,
  ButtonVariant,
  Checkbox,
  Content,
  ExpandableSection,
  Flex,
  FlexItem,
  Label,
  LabelGroup,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { CheckCircleIcon, CodeBranchIcon } from '@patternfly/react-icons'
import { LightspeedMark } from '../components/lightspeed/LightspeedMark'
import { useLightspeedUi } from '../state/useLightspeedUi'
import './proposal-detail.css'

const TARGETS = [
  { id: 'prod-east-2', label: 'prod-east-2', checked: true },
  { id: 'prod-eu-west-1', label: 'prod-eu-west-1', checked: true },
  { id: 'stg-central', label: 'stg-central', checked: true },
  { id: 'sandbox-dev', label: 'sandbox-dev', checked: false },
]

const COMMANDS = `oc get networkpolicy deny-all-ingress -n sally-project -o yaml
oc rollout history deployment/network-policy-controller -n openshift-networking
# Roll back to revision 12 (v2.1.0)`

export const ProposalDetailPage = () => {
  const { openWithContext } = useLightspeedUi()
  const [reasoningOpen, setReasoningOpen] = useState(false)
  const [targets, setTargets] = useState(TARGETS)
  const [showCommands, setShowCommands] = useState(false)

  const selectedCount = targets.filter((t) => t.checked).length

  return (
    <div className="co-console-subpage co-proposal-detail">
      <div className="co-proposal-detail__header">
        <Content component="small" className="pf-v6-u-color-200">
          <a href="/ai-interconnect-demo/tour/post-50/1">Recommendation Hub</a> › NetworkPolicy rollback
        </Content>
        <Flex
          className="pf-v6-u-mt-sm"
          justifyContent={{ default: 'justifyContentSpaceBetween' }}
          alignItems={{ default: 'alignItemsFlexStart' }}
          flexWrap={{ default: 'wrap' }}
          gap={{ default: 'gapMd' }}
        >
          <FlexItem>
            <Title headingLevel="h1" size="2xl">
              Roll back NetworkPolicy deny-all-ingress to v2.1.0
            </Title>
            <LabelGroup className="pf-v6-u-mt-sm">
              <Label color="purple">Waiting approval</Label>
              <Label color="blue">AI agent</Label>
              <Label color="red">Impact 87</Label>
              <Label variant="outline">prod</Label>
            </LabelGroup>
          </FlexItem>
        </Flex>
      </div>

      <div className="co-console-subpage__main">
        <Stack hasGutter>
          <StackItem>
            <div className="co-proposal-detail__synthesis">
              <Title headingLevel="h3" size="md">
                AI synthesis
              </Title>
              <Content component="p" className="pf-v6-u-mt-sm">
                Automated analysis correlated 1 policy drift and 4 alerts from Observability across 3 clusters. The
                agent isolated the root cause — an overly broad deny-all NetworkPolicy deployed 2 hours ago — and
                prepared a remediation strategy with minimal blast radius.
              </Content>
            </div>
          </StackItem>

          <StackItem>
            <ExpandableSection
              toggleText="Active reasoning chain"
              isExpanded={reasoningOpen}
              onToggle={(_e, v) => setReasoningOpen(v)}
            >
              <Flex gap={{ default: 'gapSm' }} className="pf-v6-u-mb-sm pf-v6-u-color-200">
                <CodeBranchIcon />
                <span>Agent reasoning steps</span>
              </Flex>
              <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                Queried NetworkPolicy revision history → matched Correlator graph to etcd/API alerts → ranked rollback
                as lowest-risk remediation.
              </Content>
            </ExpandableSection>
          </StackItem>

          <StackItem>
            <div className="co-proposal-detail__section-title pf-v6-u-mb-sm">
              <Title headingLevel="h2" size="lg">
                Root cause analysis (RCA)
              </Title>
              <Label color="green">94% confidence</Label>
            </div>
            <div className="co-proposal-detail__rca-finding">
              <Content component="p">
                Policy <strong>deny-all-ingress</strong> revision 14 blocks ingress from the monitoring namespace,
                causing etcd gRPC failures and API error-budget burn across prod-east-2, prod-eu-west-1, and
                stg-central. Correlator evidence shows the policy change preceded alert firing by 4 minutes.
              </Content>
              <Flex className="pf-v6-u-mt-md" gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                <span className="co-proposal-detail__verified">
                  <CheckCircleIcon /> Diagnosis verified
                </span>
              </Flex>
            </div>
          </StackItem>

          <StackItem>
            <Title headingLevel="h2" size="lg" className="pf-v6-u-mb-md">
              Remediation hub
            </Title>
            <Stack hasGutter>
              <StackItem>
                <div className="co-proposal-detail__remediation-option co-proposal-detail__remediation-option--primary">
                  <div className="co-proposal-detail__remediation-header">
                    <LabelGroup>
                      <Label color="green">AI recommended</Label>
                      <Label color="green">Low risk</Label>
                      <Label variant="outline">1-click rollback</Label>
                      <Label color="blue">RBAC: Authorized</Label>
                    </LabelGroup>
                    <Title headingLevel="h3" size="md" className="pf-v6-u-mt-sm">
                      Automated fleet rollback via GitOps controller
                    </Title>
                    <Content component="p" className="pf-v6-u-mt-xs pf-v6-u-color-200">
                      Revert NetworkPolicy to revision 12 (v2.1.0) and trigger a fleet-wide sync via the GitOps
                      controller.
                    </Content>
                    <Flex className="pf-v6-u-mt-sm" gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <Label variant="outline">Smart model</Label>
                      <Button variant={ButtonVariant.link} isInline onClick={() => setShowCommands((v) => !v)}>
                        {showCommands ? 'Hide raw commands' : 'View raw commands'}
                      </Button>
                    </Flex>
                  </div>
                  <div className="co-proposal-detail__remediation-body">
                    {showCommands && (
                      <pre className="pf-v6-u-mb-md pf-v6-u-font-family-mono pf-v6-u-font-size-sm">{COMMANDS}</pre>
                    )}
                    <div className="co-proposal-detail__targets">
                      <div className="co-proposal-detail__targets-title">
                        Targets ({selectedCount} / {targets.length})
                      </div>
                      <Flex gap={{ default: 'gapMd' }} flexWrap={{ default: 'wrap' }}>
                        {targets.map((t) => (
                          <FlexItem key={t.id}>
                            <Checkbox
                              id={`target-${t.id}`}
                              label={t.label}
                              isChecked={t.checked}
                              onChange={(_e, checked) =>
                                setTargets((prev) =>
                                  prev.map((x) => (x.id === t.id ? { ...x, checked } : x)),
                                )
                              }
                            />
                          </FlexItem>
                        ))}
                      </Flex>
                    </div>
                    <Flex className="pf-v6-u-mt-lg" gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
                      <Button variant={ButtonVariant.primary}>Run sandbox test first</Button>
                      <Button variant={ButtonVariant.link}>Skip (not recommended)</Button>
                      <Button
                        variant={ButtonVariant.link}
                        icon={<LightspeedMark size={14} />}
                        onClick={() =>
                          openWithContext({
                            source: 'proposal-detail',
                            title: 'NetworkPolicy rollback',
                            summary: 'Roll back deny-all-ingress to v2.1.0 across selected clusters.',
                            suggestedPrompt:
                              'Walk me through rolling back NetworkPolicy deny-all-ingress to v2.1.0 and verifying success.',
                          })
                        }
                      >
                        Discuss with Lightspeed
                      </Button>
                    </Flex>
                  </div>
                </div>
              </StackItem>

              <StackItem>
                <div className="co-proposal-detail__fallback-grid">
                  <div className="co-proposal-detail__collapsed-option">
                    <LabelGroup>
                      <Label color="orange">Manual fallback</Label>
                      <Label color="orange">Medium risk</Label>
                      <Label variant="outline">1-click rollback</Label>
                    </LabelGroup>
                    <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                      Copy commands and apply manually cluster-by-cluster.
                    </Content>
                  </div>
                  <div className="co-proposal-detail__collapsed-option">
                    <LabelGroup>
                      <Label color="red">Manual fallback</Label>
                      <Label color="red">High risk</Label>
                      <Label variant="outline">Non-reversible</Label>
                    </LabelGroup>
                    <Content component="p" className="pf-v6-u-mt-sm pf-v6-u-color-200">
                      Emergency override — delete policy without rollback safety net.
                    </Content>
                  </div>
                </div>
              </StackItem>
            </Stack>
          </StackItem>

          <StackItem>
            <Content component="small" className="co-proposal-detail__footer-note">
              Always review AI-generated remediation plans prior to execution.
            </Content>
          </StackItem>
        </Stack>
      </div>
    </div>
  )
}
