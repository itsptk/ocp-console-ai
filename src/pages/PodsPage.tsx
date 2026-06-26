import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Button,
  ButtonVariant,
  Flex,
  FlexItem,
  Icon,
  MenuToggle,
  Pagination,
  PaginationVariant,
  Split,
  SplitItem,
  TextInput,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
  Title,
} from '@patternfly/react-core'
import type { ISortBy, OnSort } from '@patternfly/react-table'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import {
  EllipsisVIcon,
  FilterIcon,
  GlobeIcon,
  OutlinedStarIcon,
  SyncAltIcon,
  ThLargeIcon,
  UndoIcon,
} from '@patternfly/react-icons'
import { AiTroubleshootIcon } from '../components/AiIcons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'
import { useDemoState } from '../state/demoState'
import { useLightspeedPrototype } from '../state/lightspeedPrototypeContext'
import { useLightspeedUi } from '../state/useLightspeedUi'
import type { Pod, PodPhase } from '../types'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

const sortValue = (pod: Pod, columnIndex: number): string => {
  switch (columnIndex) {
    case 0:
      return pod.name
    case 1:
      return pod.phase
    case 2:
      return pod.ready
    case 3:
      return pod.memory
    case 4:
      return pod.cpu
    case 5:
      return pod.createdAt
    default:
      return ''
  }
}

const comparePods = (a: Pod, b: Pod, columnIndex: number, direction: 'asc' | 'desc'): number => {
  const mul = direction === 'asc' ? 1 : -1
  if (columnIndex === 5) {
    return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * mul
  }
  const va = sortValue(a, columnIndex)
  const vb = sortValue(b, columnIndex)
  return va.localeCompare(vb, undefined, { sensitivity: 'base' }) * mul
}

export const PodsPage = () => {
  const { pods } = useDemoState()
  const { openWithContext } = useLightspeedUi()
  const { inlineAiEnabled } = useLightspeedPrototype()
  const navigate = useNavigate()
  const [statusFilterOpen, setStatusFilterOpen] = useState(false)
  const [statusQuery, setStatusQuery] = useState('')
  const [sortBy, setSortBy] = useState<ISortBy>({ index: 0, direction: 'asc' })
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(25)

  const onSort: OnSort = (_event, columnIndex, direction) => {
    setSortBy({ index: columnIndex, direction })
  }

  const filtered = useMemo(() => {
    const q = statusQuery.trim().toLowerCase()
    if (!q) return pods
    return pods.filter((p) => p.phase.toLowerCase().includes(q))
  }, [pods, statusQuery])

  const sorted = useMemo(() => {
    const idx = sortBy.index ?? 0
    const dir = sortBy.direction ?? 'asc'
    return [...filtered].sort((a, b) => comparePods(a, b, idx, dir))
  }, [filtered, sortBy])

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage
    return sorted.slice(start, start + perPage)
  }, [sorted, page, perPage])

  const sortProps = (columnIndex: number) => ({
    columnIndex,
    sortBy,
    onSort,
  })

  return (
    <div className="co-pods-page">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Pods
          </Title>
        </SplitItem>
        <SplitItem>
          <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Favorite" icon={<OutlinedStarIcon />} />
            </FlexItem>
            <FlexItem>
              <Button variant={ButtonVariant.primary}>Create Pod</Button>
            </FlexItem>
          </Flex>
        </SplitItem>
      </Split>

      <Toolbar id="pods-toolbar" className="co-pods-toolbar" inset={{ default: 'insetNone' }}>
        <ToolbarContent className="co-pods-toolbar__content">
          <ToolbarGroup className="co-pods-toolbar__filter-cluster">
            <ToolbarItem>
              <Flex
                className="co-pods-toolbar__left-controls"
                gap={{ default: 'gapMd' }}
                alignItems={{ default: 'alignItemsCenter' }}
                flexWrap={{ default: 'nowrap' }}
              >
                <FlexItem>
                  <Flex
                    className="co-pods-toolbar__status-and-filter"
                    gap={{ default: 'gapSm' }}
                    alignItems={{ default: 'alignItemsCenter' }}
                    flexWrap={{ default: 'nowrap' }}
                  >
                    <FlexItem>
                      <MenuToggle
                        className="co-pods-status-toggle"
                        variant="secondary"
                        icon={<FilterIcon />}
                        isExpanded={statusFilterOpen}
                        onClick={() => setStatusFilterOpen((open) => !open)}
                        aria-label="Filter by status"
                      >
                        Status
                      </MenuToggle>
                    </FlexItem>
                    <FlexItem>
                      <TextInput
                        className="co-pods-filter-input"
                        aria-label="Filter by status"
                        placeholder="Filter by status"
                        value={statusQuery}
                        onChange={(_e, v) => {
                          setStatusQuery(v)
                          setPage(1)
                        }}
                      />
                    </FlexItem>
                  </Flex>
                </FlexItem>
                <FlexItem>
                  <Flex
                    className="co-pods-toolbar__icon-actions"
                    gap={{ default: 'gapNone' }}
                    alignItems={{ default: 'alignItemsCenter' }}
                  >
                    <FlexItem>
                      <Button variant={ButtonVariant.plain} aria-label="Manage columns" icon={<ThLargeIcon />} />
                    </FlexItem>
                    <FlexItem>
                      <Button
                        variant={ButtonVariant.plain}
                        aria-label="Reset filters"
                        icon={<UndoIcon />}
                        onClick={() => {
                          setStatusQuery('')
                          setPage(1)
                        }}
                      />
                    </FlexItem>
                  </Flex>
                </FlexItem>
              </Flex>
            </ToolbarItem>
          </ToolbarGroup>
          <ToolbarGroup align={{ default: 'alignEnd' }} gap={{ default: 'gapMd' }}>
            <ToolbarItem>
              <Pagination
                itemCount={sorted.length}
                page={page}
                perPage={perPage}
                variant={PaginationVariant.top}
                onSetPage={(_e, next) => setPage(next)}
                onPerPageSelect={(_e, nextPer) => {
                  setPerPage(nextPer)
                  setPage(1)
                }}
                toggleTemplate={({ firstIndex, lastIndex, itemCount }) => (
                  <span>{`${firstIndex} - ${lastIndex} of ${itemCount}`}</span>
                )}
                titles={{ paginationAriaLabel: 'Pods pagination' }}
                isCompact
              />
            </ToolbarItem>
          </ToolbarGroup>
        </ToolbarContent>
      </Toolbar>

      <div className="co-pods-table-wrap">
        <Table aria-label="Pods" borders variant="compact">
          <Thead>
            <Tr>
              <Th sort={sortProps(0)} hasRightBorder>
                Name
              </Th>
              <Th sort={sortProps(1)} hasRightBorder>
                Status
              </Th>
              <Th sort={sortProps(2)} hasRightBorder>
                Ready
              </Th>
              <Th sort={sortProps(3)} hasRightBorder>
                Memory
              </Th>
              <Th sort={sortProps(4)} hasRightBorder>
                CPU
              </Th>
              <Th sort={sortProps(5)} hasRightBorder>
                Created
              </Th>
              <Th screenReaderText="Row actions" />
            </Tr>
          </Thead>
          <Tbody>
            {paginated.map((pod) => (
              <Tr key={pod.id}>
                <Td dataLabel="Name" hasRightBorder modifier="breakWord" className="co-pods-col-name">
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                    <FlexItem>
                      <span className="co-pods-resource-p" aria-hidden>
                        P
                      </span>
                    </FlexItem>
                    <FlexItem>
                      <Link
                        to={`/workloads/pods/${encodeURIComponent(pod.name)}`}
                        className="pf-v6-c-button pf-m-link pf-m-inline co-pods-name-link"
                      >
                        {pod.name}
                      </Link>
                    </FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Status" hasRightBorder>
                  <PodStatusCell phase={pod.phase} />
                </Td>
                <Td dataLabel="Ready" hasRightBorder>
                  {pod.ready}
                </Td>
                <Td dataLabel="Memory" hasRightBorder>
                  {pod.memory}
                </Td>
                <Td dataLabel="CPU" hasRightBorder>
                  {pod.cpu}
                </Td>
                <Td dataLabel="Created" hasRightBorder>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                    <FlexItem>
                      <Icon size="sm" className="co-pods-created-globe">
                        <GlobeIcon />
                      </Icon>
                    </FlexItem>
                    <FlexItem>{createdFmt.format(new Date(pod.createdAt))}</FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Actions" isActionCell>
                  {pod.phase === 'CrashLoopBackOff' && inlineAiEnabled ? (
                    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                      <FlexItem>
                        <Button
                          variant={ButtonVariant.secondary}
                          icon={<AiTroubleshootIcon size="1em" />}
                          size="sm"
                          onClick={() => {
                            openWithContext({
                              source: 'pods-list-row',
                              title: `Troubleshoot: ${pod.name}`,
                              summary: `Pod ${pod.name} in namespace ${pod.namespace} is in CrashLoopBackOff with ${pod.restarts} restarts.`,
                              suggestedPrompt: `Pod ${pod.name} in namespace ${pod.namespace} is in CrashLoopBackOff with ${pod.restarts} restarts. What are the most likely causes and how do I fix it?`,
                            })
                            navigate(`/workloads/pods/${encodeURIComponent(pod.name)}`)
                          }}
                        >
                          Troubleshoot with AI
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant={ButtonVariant.plain} aria-label={`Actions for ${pod.name}`} icon={<EllipsisVIcon />} />
                      </FlexItem>
                    </Flex>
                  ) : (
                    <Button variant={ButtonVariant.plain} aria-label={`Actions for ${pod.name}`} icon={<EllipsisVIcon />} />
                  )}
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}

function PodStatusCell({ phase }: { phase: PodPhase }) {
  const syncClass =
    phase === 'CrashLoopBackOff'
      ? 'co-pods-status co-pods-status--crashloop'
      : phase === 'Failed'
        ? 'co-pods-status co-pods-status--failed'
        : phase === 'Pending'
          ? 'co-pods-status co-pods-status--pending'
          : 'co-pods-status co-pods-status--running'

  return (
    <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} className={syncClass}>
      <FlexItem>
        <Icon size="sm">
          <SyncAltIcon />
        </Icon>
      </FlexItem>
      <FlexItem>{phase}</FlexItem>
    </Flex>
  )
}
