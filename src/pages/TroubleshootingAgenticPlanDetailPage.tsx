import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  ButtonVariant,
  Content,
  Flex,
  FlexItem,
  Label,
  LabelGroup,
  Radio,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import { CheckCircleIcon, CopyIcon, DownloadIcon, ExclamationCircleIcon } from '@patternfly/react-icons'
import {
  buildRcaRevisionAssistantMessage,
  DETAIL_TROUBLESHOOTING_PLAN_NAME,
  SEED_TROUBLESHOOTING_PLANS,
  TROUBLESHOOTING_PLAN_DETAILS,
} from '../data/seedTroubleshootingPlans'
import { useLightspeedUi } from '../state/useLightspeedUi'
import './proposal-detail.css'
import './troubleshooting-plans.css'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

const tokensFmt = new Intl.NumberFormat('en-US')

function PlanSparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 0 L14.7 8.3 L23 11 L14.7 13.7 L12 22 L9.3 13.7 L1 11 L9.3 8.3 Z" />
    </svg>
  )
}

function ReversibilityLabel({ reversibility }: { reversibility: 'Reversible' | 'Partially reversible' }) {
  if (reversibility === 'Reversible') {
    return (
      <Label className="co-ts-plan-reversibility co-ts-plan-reversibility--reversible" isCompact>
        {reversibility}
      </Label>
    )
  }
  return (
    <Label className="co-ts-plan-reversibility co-ts-plan-reversibility--partial" isCompact>
      {reversibility}
    </Label>
  )
}

export const TroubleshootingAgenticPlanDetailPage = () => {
  const { planName } = useParams<{ planName: string }>()
  const decodedName = planName ? decodeURIComponent(planName) : ''
  const [selectedOptionId, setSelectedOptionId] = useState('rotate-secret')
  const { openWithContext } = useLightspeedUi()

  if (decodedName !== DETAIL_TROUBLESHOOTING_PLAN_NAME) {
    return <Navigate to="/observe/troubleshooting-agentic-plans" replace />
  }

  const plan = SEED_TROUBLESHOOTING_PLANS.find((p) => p.name === decodedName)
  const detail = TROUBLESHOOTING_PLAN_DETAILS[decodedName]
  if (!plan || !detail) {
    return <Navigate to="/observe/troubleshooting-agentic-plans" replace />
  }

  const createdLabel = createdFmt.format(new Date(plan.createdAt))

  const copyCommand = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command)
    } catch {
      /* prototype */
    }
  }

  const openReviseWithAi = () => {
    openWithContext({
      source: 'troubleshooting-plan-rca-revision',
      title: `Plan: ${plan.name}`,
      summary: detail.planSummary,
      displayMode: 'side',
      initialAssistantMessage: buildRcaRevisionAssistantMessage(detail),
    })
  }

  return (
    <div className="co-console-subpage co-ts-plan-detail co-proposal-detail">
      <Breadcrumb className="co-ts-plan-detail__breadcrumb">
        <BreadcrumbItem component={Link} to="/observe/troubleshooting-agentic-plans">
          Troubleshooting plans
        </BreadcrumbItem>
        <BreadcrumbItem isActive>Plan details</BreadcrumbItem>
      </Breadcrumb>

      <div className="co-ts-plan-detail__header">
        <Flex className="co-ts-plan-detail__title-row" gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
          <FlexItem>
            <span className="co-ts-plan-detail__title-icon" aria-hidden>
              <CheckCircleIcon />
            </span>
          </FlexItem>
          <FlexItem>
            <Title headingLevel="h1" size="2xl" className="co-ts-plan-detail__title">
              {plan.name}
            </Title>
          </FlexItem>
        </Flex>
        <div className="co-ts-plan-detail__meta">
          <Label className="co-ts-plan-status co-ts-plan-status--proposed" isCompact>
            {plan.status}
          </Label>
          <Content component="small" className="co-ts-plan-detail__created pf-v6-u-color-200">
            Created {createdLabel}
          </Content>
        </div>
      </div>

      <div className="co-console-subpage__main">
        <Stack hasGutter className="co-ts-plan-detail__sections">
          <StackItem>
            <Flex
              className="co-ts-plan-detail__rca-heading"
              justifyContent={{ default: 'justifyContentSpaceBetween' }}
              alignItems={{ default: 'alignItemsCenter' }}
              flexWrap={{ default: 'wrap' }}
              gap={{ default: 'gapMd' }}
            >
              <Title headingLevel="h2" size="lg" className="co-ts-plan-detail__section-heading">
                Root cause analysis (RCA)
              </Title>
              <div className="co-ts-plan-detail__rca-meta">
                <span>{tokensFmt.format(detail.analysisTokens)} tokens (analysis)</span>
                <Button
                  variant={ButtonVariant.link}
                  isInline
                  className="co-ts-plan-detail__revise-link"
                  icon={<PlanSparkleIcon className="co-ts-plan-detail__revise-sparkle" />}
                  onClick={openReviseWithAi}
                >
                  Revise with AI
                </Button>
              </div>
            </Flex>
            <div className="co-proposal-detail__rca-finding co-ts-plan-detail__rca">
              <div className="co-ts-plan-detail__detected-root-cause">
                <ExclamationCircleIcon className="co-ts-plan-detail__detected-icon" aria-hidden />
                <span>Detected root cause</span>
              </div>
              <Content component="p" className="co-ts-plan-detail__rca-text pf-v6-u-mb-0">
                {detail.rootCause}
              </Content>
            </div>
          </StackItem>

          <StackItem>
            <Flex
              className="co-ts-plan-detail__hub-heading"
              justifyContent={{ default: 'justifyContentSpaceBetween' }}
              alignItems={{ default: 'alignItemsCenter' }}
              flexWrap={{ default: 'wrap' }}
              gap={{ default: 'gapSm' }}
            >
              <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
                <Title headingLevel="h2" size="lg" className="pf-v6-u-mb-0">
                  Remediation hub
                </Title>
                <Label className="co-ts-plan-detail__option-count" isCompact>
                  {detail.remediationOptions.length} remediation options
                </Label>
              </Flex>
              <Content component="small" className="pf-v6-u-color-200 pf-v6-u-mb-0">
                Created {createdLabel}
              </Content>
            </Flex>

            <Stack hasGutter className="co-ts-plan-detail__options">
              {detail.remediationOptions.map((option, index) => {
                const isSelected = option.id === selectedOptionId
                const isExpanded = isSelected && option.command

                if (!isExpanded) {
                  return (
                    <StackItem key={option.id}>
                      <div
                        className={`co-ts-plan-detail__option-collapsed${isSelected ? ' co-ts-plan-detail__option-collapsed--selected' : ''}`}
                        onClick={() => setSelectedOptionId(option.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelectedOptionId(option.id)
                          }
                        }}
                        role="button"
                        tabIndex={0}
                      >
                        <Flex
                          justifyContent={{ default: 'justifyContentSpaceBetween' }}
                          alignItems={{ default: 'alignItemsCenter' }}
                          gap={{ default: 'gapMd' }}
                        >
                          <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'wrap' }}>
                            <span className="co-ts-plan-detail__option-label">Option {index + 1}</span>
                            <ReversibilityLabel reversibility={option.reversibility} />
                            <Title headingLevel="h3" size="md" className="co-ts-plan-detail__option-title pf-v6-u-mb-0">
                              {option.title}
                            </Title>
                          </Flex>
                          <span onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                            <Radio
                              id={`remediation-${option.id}`}
                              name="remediation-option"
                              label=""
                              isChecked={isSelected}
                              onChange={() => setSelectedOptionId(option.id)}
                            />
                          </span>
                        </Flex>
                      </div>
                    </StackItem>
                  )
                }

                return (
                  <StackItem key={option.id}>
                    <div className="co-proposal-detail__remediation-option co-proposal-detail__remediation-option--primary co-ts-plan-detail__option-expanded">
                      <div className="co-proposal-detail__remediation-header">
                        <Flex
                          justifyContent={{ default: 'justifyContentSpaceBetween' }}
                          alignItems={{ default: 'alignItemsCenter' }}
                          gap={{ default: 'gapMd' }}
                        >
                          <LabelGroup>
                            <span className="co-ts-plan-detail__option-label">Option {index + 1}</span>
                            <ReversibilityLabel reversibility={option.reversibility} />
                          </LabelGroup>
                          <Radio
                            id={`remediation-${option.id}`}
                            name="remediation-option"
                            label=""
                            isChecked={isSelected}
                            onChange={() => setSelectedOptionId(option.id)}
                          />
                        </Flex>
                        <Title headingLevel="h3" size="md" className="co-ts-plan-detail__option-heading pf-v6-u-mb-0">
                          {option.title}
                        </Title>
                        <Content component="p" className="co-ts-plan-detail__option-description pf-v6-u-mb-0 pf-v6-u-color-200">
                          {option.description}
                        </Content>
                        {option.analysisTokens != null && (
                          <Content component="small" className="co-ts-plan-detail__option-tokens pf-v6-u-color-200">
                            Analysis: {tokensFmt.format(option.analysisTokens)} tokens
                          </Content>
                        )}
                      </div>
                      <div className="co-proposal-detail__remediation-body">
                        <div className="co-ts-plan-detail__command-label">Command executed by agent</div>
                        <div className="co-ts-plan-detail__command-block">
                          <code className="co-ts-plan-detail__command-text">{option.command}</code>
                          <Button
                            variant={ButtonVariant.plain}
                            aria-label="Copy command"
                            className="co-ts-plan-detail__command-copy"
                            onClick={() => option.command && copyCommand(option.command)}
                          >
                            <CopyIcon />
                          </Button>
                        </div>
                        <Button variant={ButtonVariant.secondary} icon={<DownloadIcon />} className="co-ts-plan-detail__download-plan">
                          Download plan
                        </Button>
                      </div>
                    </div>
                  </StackItem>
                )
              })}
            </Stack>

            <Button variant={ButtonVariant.primary} className="co-ts-plan-detail__execute" size="lg">
              Execute remediation
            </Button>
          </StackItem>
        </Stack>
      </div>
    </div>
  )
}
