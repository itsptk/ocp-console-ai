import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Button,
  ButtonVariant,
  Content,
  Flex,
  FlexItem,
  Label,
  MenuToggle,
  Pagination,
  PaginationVariant,
  TextInput,
  Title,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
} from '@patternfly/react-core'
import { EllipsisVIcon, FilterIcon } from '@patternfly/react-icons'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import {
  DETAIL_TROUBLESHOOTING_PLAN_NAME,
  SEED_TROUBLESHOOTING_PLANS,
  type TroubleshootingPlanStatus,
} from '../data/seedTroubleshootingPlans'
import './troubleshooting-plans.css'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

const tokensFmt = new Intl.NumberFormat('en-US')

function PlanSparkleIcon() {
  return (
    <svg
      className="co-ts-plans-page__sparkle"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 0 L14.7 8.3 L23 11 L14.7 13.7 L12 22 L9.3 13.7 L1 11 L9.3 8.3 Z" />
    </svg>
  )
}

function statusClass(status: TroubleshootingPlanStatus) {
  switch (status) {
    case 'Proposed':
      return 'co-ts-plan-status--proposed'
    case 'Completed':
      return 'co-ts-plan-status--completed'
    case 'Verifying':
      return 'co-ts-plan-status--verifying'
    case 'Executing':
      return 'co-ts-plan-status--executing'
  }
}

function PlanStatusLabel({ status }: { status: TroubleshootingPlanStatus }) {
  return (
    <Label className={`co-ts-plan-status ${statusClass(status)}`} isCompact>
      {status}
    </Label>
  )
}

export const TroubleshootingAgenticPlansPage = () => {
  const [nameQuery, setNameQuery] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 20

  const filtered = useMemo(() => {
    const q = nameQuery.trim().toLowerCase()
    if (!q) return SEED_TROUBLESHOOTING_PLANS
    return SEED_TROUBLESHOOTING_PLANS.filter((plan) => plan.name.toLowerCase().includes(q))
  }, [nameQuery])

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage
    return filtered.slice(start, start + perPage)
  }, [filtered, page, perPage])

  return (
    <div className="co-ts-plans-page">
      <div className="co-ts-plans-page__header">
        <div className="co-ts-plans-page__title-row">
          <PlanSparkleIcon />
          <div>
            <Title headingLevel="h1" size="2xl" className="co-ts-plans-page__title">
              Troubleshooting plans
            </Title>
            <Content component="p" className="co-ts-plans-page__description">
              Observability-triggered remediation plans generated from firing platform monitoring alerts — scoped to
              signal correlation, alert root cause, and targeted recovery actions.
            </Content>
            <p className="co-ts-plans-page__disclaimer">Always review AI-generated content prior to use.</p>
          </div>
        </div>
      </div>

      <Toolbar className="co-ts-plans-toolbar" inset={{ default: 'insetNone' }}>
        <ToolbarContent>
          <ToolbarGroup>
            <ToolbarItem>
              <MenuToggle variant="secondary" icon={<FilterIcon />} isExpanded={false} aria-label="Filter">
                Filter
              </MenuToggle>
            </ToolbarItem>
            <ToolbarItem>
              <MenuToggle variant="secondary" isExpanded={false} aria-label="Name">
                Name
              </MenuToggle>
            </ToolbarItem>
            <ToolbarItem>
              <TextInput
                className="co-ts-plans-toolbar__search"
                aria-label="Search by name"
                placeholder="Search by name…"
                value={nameQuery}
                onChange={(_e, v) => {
                  setNameQuery(v)
                  setPage(1)
                }}
              />
            </ToolbarItem>
          </ToolbarGroup>
          <ToolbarGroup align={{ default: 'alignEnd' }}>
            <ToolbarItem>
              <Pagination
                itemCount={filtered.length}
                page={page}
                perPage={perPage}
                variant={PaginationVariant.top}
                isCompact
                onSetPage={(_e, next) => setPage(next)}
              />
            </ToolbarItem>
          </ToolbarGroup>
        </ToolbarContent>
      </Toolbar>

      <div className="co-ts-plans-table-shell">
        <Table aria-label="Troubleshooting plans" variant="compact">
          <Thead>
            <Tr>
              <Th>Name</Th>
              <Th>Namespace</Th>
              <Th>Status</Th>
              <Th>Tokens consumed</Th>
              <Th>Created</Th>
              <Th screenReaderText="Actions" />
            </Tr>
          </Thead>
          <Tbody>
            {paginated.map((plan) => (
              <Tr key={plan.name}>
                <Td dataLabel="Name">
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <FlexItem>
                      <span className="co-ts-plan-resource-badge" aria-hidden>
                        P
                      </span>
                    </FlexItem>
                    <FlexItem>
                      {plan.name === DETAIL_TROUBLESHOOTING_PLAN_NAME ? (
                        <Link
                          to={`/observe/troubleshooting-agentic-plans/${encodeURIComponent(plan.name)}`}
                          className="pf-v6-c-button pf-m-link pf-m-inline"
                        >
                          {plan.name}
                        </Link>
                      ) : (
                        plan.name
                      )}
                    </FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Namespace">
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
                    <FlexItem>
                      <span className="co-ts-plan-ns-badge" aria-hidden>
                        NS
                      </span>
                    </FlexItem>
                    <FlexItem>{plan.namespace}</FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Status">
                  <PlanStatusLabel status={plan.status} />
                </Td>
                <Td dataLabel="Tokens consumed">
                  {plan.tokensConsumed === null ? '—' : tokensFmt.format(plan.tokensConsumed)}
                </Td>
                <Td dataLabel="Created">{createdFmt.format(new Date(plan.createdAt))}</Td>
                <Td isActionCell>
                  <Button variant={ButtonVariant.plain} aria-label={`Actions for ${plan.name}`} icon={<EllipsisVIcon />} />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}
