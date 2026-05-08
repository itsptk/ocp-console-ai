import { useMemo, useState } from 'react'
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
  TextInputGroup,
  TextInputGroupMain,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
  Title,
} from '@patternfly/react-core'
import type { ISortBy, OnSort } from '@patternfly/react-table'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import { AngleDownIcon, EllipsisVIcon, FilterIcon, GlobeIcon, OutlinedStarIcon, SearchIcon } from '@patternfly/react-icons'
import { ConsoleProjectToggle } from '../components/ConsoleProjectToggle'

const createdFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

type SecretRow = {
  id: string
  name: string
  type: string
  size: number
  createdAt: string
}

const SEED_SECRETS: SecretRow[] = [
  {
    id: '1',
    name: 'builder-dockercfg-wvpzj',
    type: 'kubernetes.io/dockercfg',
    size: 1,
    createdAt: '2026-04-27T17:30:00',
  },
  {
    id: '2',
    name: 'default-dockercfg-h6bhj',
    type: 'kubernetes.io/dockercfg',
    size: 1,
    createdAt: '2026-04-27T17:30:00',
  },
  {
    id: '3',
    name: 'deployer-dockercfg-hr2kv',
    type: 'kubernetes.io/dockercfg',
    size: 1,
    createdAt: '2026-04-27T17:30:00',
  },
  {
    id: '4',
    name: 'gcp-sa',
    type: 'Opaque',
    size: 1,
    createdAt: '2026-04-27T17:58:00',
  },
  {
    id: '5',
    name: 'openclaw-dockercfg-c8pms',
    type: 'kubernetes.io/dockercfg',
    size: 1,
    createdAt: '2026-04-27T17:58:00',
  },
  {
    id: '6',
    name: 'openclaw-oauth-config',
    type: 'Opaque',
    size: 2,
    createdAt: '2026-04-27T17:58:00',
  },
  {
    id: '7',
    name: 'openclaw-oauth-proxy-dockercfg-d9k96',
    type: 'kubernetes.io/dockercfg',
    size: 1,
    createdAt: '2026-04-27T17:58:00',
  },
  {
    id: '8',
    name: 'openclaw-proxy-tls',
    type: 'kubernetes.io/tls',
    size: 2,
    createdAt: '2026-04-27T17:58:00',
  },
  {
    id: '9',
    name: 'openclaw-registry-pull',
    type: 'kubernetes.io/dockerconfigjson',
    size: 1,
    createdAt: '2026-04-27T18:05:00',
  },
  {
    id: '10',
    name: 'openclaw-service-account-token',
    type: 'kubernetes.io/service-account-token',
    size: 3,
    createdAt: '2026-04-27T18:05:00',
  },
]

const sortValue = (row: SecretRow, columnIndex: number): string => {
  switch (columnIndex) {
    case 0:
      return row.name
    case 1:
      return row.type
    case 2:
      return String(row.size).padStart(6, '0')
    case 3:
      return row.createdAt
    default:
      return ''
  }
}

const compareSecrets = (a: SecretRow, b: SecretRow, columnIndex: number, direction: 'asc' | 'desc'): number => {
  const mul = direction === 'asc' ? 1 : -1
  if (columnIndex === 2) {
    return (a.size - b.size) * mul
  }
  if (columnIndex === 3) {
    return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * mul
  }
  const va = sortValue(a, columnIndex)
  const vb = sortValue(b, columnIndex)
  return va.localeCompare(vb, undefined, { sensitivity: 'base' }) * mul
}

export const SecretsPage = () => {
  const [nameFilterOpen, setNameFilterOpen] = useState(false)
  const [nameQuery, setNameQuery] = useState('')
  const [sortBy, setSortBy] = useState<ISortBy>({ index: 0, direction: 'asc' })
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const onSort: OnSort = (_event, columnIndex, direction) => {
    setSortBy({ index: columnIndex, direction })
  }

  const filtered = useMemo(() => {
    const q = nameQuery.trim().toLowerCase()
    if (!q) return SEED_SECRETS
    return SEED_SECRETS.filter((s) => s.name.toLowerCase().includes(q))
  }, [nameQuery])

  const sorted = useMemo(() => {
    const idx = sortBy.index ?? 0
    const dir = sortBy.direction ?? 'asc'
    return [...filtered].sort((a, b) => compareSecrets(a, b, idx, dir))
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
    <div className="co-secrets-page">
      <ConsoleProjectToggle />

      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Secrets
          </Title>
        </SplitItem>
        <SplitItem>
          <Flex gap={{ default: 'gapMd' }} alignItems={{ default: 'alignItemsCenter' }}>
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Favorite" icon={<OutlinedStarIcon />} />
            </FlexItem>
            <FlexItem>
              <div className="co-secrets-split-create" role="group" aria-label="Create Secret">
                <Button variant={ButtonVariant.primary}>Create</Button>
                <Button variant={ButtonVariant.primary} icon={<AngleDownIcon />} aria-label="Create options" />
              </div>
            </FlexItem>
          </Flex>
        </SplitItem>
      </Split>

      <Toolbar id="secrets-toolbar" className="co-pods-toolbar" inset={{ default: 'insetNone' }}>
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
                        isExpanded={nameFilterOpen}
                        onClick={() => setNameFilterOpen((open) => !open)}
                        aria-label="Filter by name"
                      >
                        Name
                      </MenuToggle>
                    </FlexItem>
                    <FlexItem>
                      <TextInputGroup className="co-secrets-name-filter">
                        <TextInputGroupMain
                          icon={<SearchIcon />}
                          aria-label="Filter by name"
                          placeholder="Filter by name"
                          value={nameQuery}
                          onChange={(_e, v) => {
                            setNameQuery(v)
                            setPage(1)
                          }}
                        />
                      </TextInputGroup>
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
                titles={{ paginationAriaLabel: 'Secrets pagination' }}
                isCompact
              />
            </ToolbarItem>
          </ToolbarGroup>
        </ToolbarContent>
      </Toolbar>

      <div className="co-pods-table-wrap">
        <Table aria-label="Secrets" borders variant="compact">
          <Thead>
            <Tr>
              <Th sort={sortProps(0)} hasRightBorder>
                Name
              </Th>
              <Th sort={sortProps(1)} hasRightBorder>
                Type
              </Th>
              <Th sort={sortProps(2)} hasRightBorder>
                Size
              </Th>
              <Th sort={sortProps(3)} hasRightBorder>
                Created
              </Th>
              <Th screenReaderText="Row actions" />
            </Tr>
          </Thead>
          <Tbody>
            {paginated.map((row) => (
              <Tr key={row.id}>
                <Td dataLabel="Name" hasRightBorder modifier="breakWord" className="co-pods-col-name">
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                    <FlexItem>
                      <span className="co-secrets-resource-s" aria-hidden>
                        S
                      </span>
                    </FlexItem>
                    <FlexItem>
                      <Button variant={ButtonVariant.link} isInline className="co-pods-name-link">
                        {row.name}
                      </Button>
                    </FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Type" hasRightBorder>
                  {row.type}
                </Td>
                <Td dataLabel="Size" hasRightBorder>
                  {row.size}
                </Td>
                <Td dataLabel="Created" hasRightBorder>
                  <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                    <FlexItem>
                      <Icon size="sm" className="co-pods-created-globe">
                        <GlobeIcon />
                      </Icon>
                    </FlexItem>
                    <FlexItem>{createdFmt.format(new Date(row.createdAt))}</FlexItem>
                  </Flex>
                </Td>
                <Td dataLabel="Actions" isActionCell>
                  <Button variant={ButtonVariant.plain} aria-label={`Actions for ${row.name}`} icon={<EllipsisVIcon />} />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}
