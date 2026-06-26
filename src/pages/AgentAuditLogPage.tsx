import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Badge,
  Button,
  ButtonVariant,
  Flex,
  FlexItem,
  Label,
  LabelGroup,
  MenuToggle,
  Select,
  SelectList,
  SelectOption,
  Split,
  SplitItem,
  Switch,
  TextInput,
  Title,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
} from '@patternfly/react-core'
import type { ISortBy, OnSort } from '@patternfly/react-table'
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table'
import { FilterIcon, SyncAltIcon } from '@patternfly/react-icons'
import { SEED_AUDIT_LOG } from '../data/seedAgentAuditLog'
import type { AuditEntry } from '../data/seedAgentAuditLog'

const tsFmt = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZoneName: 'short',
})

function formatTs(ts: string) {
  return tsFmt.format(new Date(ts))
}

function outcomeLabel(outcome: AuditEntry['decisionOutcome']) {
  const map: Record<AuditEntry['decisionOutcome'], { color: React.ComponentProps<typeof Label>['color']; text: string }> = {
    autonomous: { color: 'blue', text: 'Autonomous' },
    approved: { color: 'green', text: 'Approved' },
    rejected: { color: 'red', text: 'Rejected' },
    modified: { color: 'orange', text: 'Modified' },
    deferred: { color: 'purple', text: 'Deferred' },
  }
  const { color, text } = map[outcome]
  return <Label color={color} isCompact>{text}</Label>
}

function riskLabel(risk: AuditEntry['riskLevel']) {
  const map: Record<AuditEntry['riskLevel'], React.ComponentProps<typeof Label>['color']> = {
    low: 'green',
    medium: 'orange',
    high: 'red',
    critical: 'red',
  }
  return (
    <Label color={map[risk]} isCompact variant={risk === 'critical' ? 'filled' : 'outline'}>
      {risk.charAt(0).toUpperCase() + risk.slice(1)}
    </Label>
  )
}

const ALL_OUTCOMES: AuditEntry['decisionOutcome'][] = ['autonomous', 'approved', 'rejected', 'modified', 'deferred']
const ALL_RISKS: AuditEntry['riskLevel'][] = ['low', 'medium', 'high', 'critical']

const sortValue = (entry: AuditEntry, colIdx: number): string => {
  switch (colIdx) {
    case 0: return entry.timestamp
    case 1: return entry.sessionId
    case 2: return entry.agentId
    case 3: return entry.principal
    case 4: return entry.actionsTaken[0] ?? ''
    case 5: return entry.decisionOutcome
    case 6: return entry.riskLevel
    default: return ''
  }
}

const riskOrder: Record<AuditEntry['riskLevel'], number> = { low: 0, medium: 1, high: 2, critical: 3 }

type Props = {
  showKillSwitch?: boolean
}

export const AgentAuditLogPage = ({ showKillSwitch }: Props) => {
  const [aiEnabled, setAiEnabled] = useState(true)
  const [textFilter, setTextFilter] = useState('')
  const [selectedOutcomes, setSelectedOutcomes] = useState<AuditEntry['decisionOutcome'][]>([])
  const [selectedRisks, setSelectedRisks] = useState<AuditEntry['riskLevel'][]>([])
  const [outcomeOpen, setOutcomeOpen] = useState(false)
  const [riskOpen, setRiskOpen] = useState(false)
  const [sortBy, setSortBy] = useState<ISortBy>({ index: 0, direction: 'desc' })

  const onSort: OnSort = (_e, index, direction) => setSortBy({ index, direction })

  const filtered = useMemo(() => {
    const q = textFilter.trim().toLowerCase()
    return SEED_AUDIT_LOG.filter((e) => {
      if (q && !e.sessionId.toLowerCase().includes(q) && !e.agentId.toLowerCase().includes(q) && !e.principal.toLowerCase().includes(q))
        return false
      if (selectedOutcomes.length > 0 && !selectedOutcomes.includes(e.decisionOutcome)) return false
      if (selectedRisks.length > 0 && !selectedRisks.includes(e.riskLevel)) return false
      return true
    })
  }, [textFilter, selectedOutcomes, selectedRisks])

  const sorted = useMemo(() => {
    const { index = 0, direction = 'desc' } = sortBy
    return [...filtered].sort((a, b) => {
      const mul = direction === 'asc' ? 1 : -1
      if (index === 0) {
        return (new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()) * mul
      }
      if (index === 6) {
        return (riskOrder[a.riskLevel] - riskOrder[b.riskLevel]) * mul
      }
      return sortValue(a, index).localeCompare(sortValue(b, index), undefined, { sensitivity: 'base' }) * mul
    })
  }, [filtered, sortBy])

  const toggleOutcome = (o: AuditEntry['decisionOutcome']) => {
    setSelectedOutcomes((prev) => (prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]))
  }
  const toggleRisk = (r: AuditEntry['riskLevel']) => {
    setSelectedRisks((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]))
  }

  const hasFilters = textFilter.trim() || selectedOutcomes.length > 0 || selectedRisks.length > 0

  return (
    <div className="co-pods-page">
      <Split className="co-pods-page__title-row">
        <SplitItem isFilled>
          <Title headingLevel="h1" size="2xl">
            Agent Audit Log
          </Title>
        </SplitItem>
        <SplitItem>
          <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapMd' }}>
            {showKillSwitch && (
              <FlexItem>
                <Switch
                  id="cluster-ai-kill-switch"
                  aria-label="Enable or stop all AI activity on the cluster"
                  isChecked={aiEnabled}
                  onChange={(_e, checked) => setAiEnabled(checked)}
                  label={aiEnabled ? 'AI active on cluster' : 'All AI stopped on cluster'}
                />
              </FlexItem>
            )}
            <FlexItem>
              <Button variant={ButtonVariant.plain} aria-label="Refresh">
                <SyncAltIcon />
              </Button>
            </FlexItem>
          </Flex>
        </SplitItem>
      </Split>

      <Toolbar id="audit-log-toolbar" className="co-pods-toolbar" inset={{ default: 'insetNone' }}>
        <ToolbarContent className="co-pods-toolbar__content">
          <ToolbarGroup className="co-pods-toolbar__filter-cluster">
            <ToolbarItem>
              <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                <FilterIcon />
                <TextInput
                  aria-label="Filter by agent or session"
                  placeholder="Filter by agent ID or session ID…"
                  value={textFilter}
                  onChange={(_e, v) => setTextFilter(v)}
                  style={{ minWidth: 240 }}
                />
              </Flex>
            </ToolbarItem>
            <ToolbarItem>
              <Select
                isOpen={outcomeOpen}
                onOpenChange={setOutcomeOpen}
                toggle={(ref) => (
                  <MenuToggle ref={ref} onClick={() => setOutcomeOpen((o) => !o)} isExpanded={outcomeOpen}>
                    Outcome
                    {selectedOutcomes.length > 0 && (
                      <Badge isRead className="pf-v6-u-ml-sm">{selectedOutcomes.length}</Badge>
                    )}
                  </MenuToggle>
                )}
              >
                <SelectList>
                  {ALL_OUTCOMES.map((o) => (
                    <SelectOption key={o} value={o} hasCheckbox isSelected={selectedOutcomes.includes(o)} onClick={() => toggleOutcome(o)}>
                      {o.charAt(0).toUpperCase() + o.slice(1)}
                    </SelectOption>
                  ))}
                </SelectList>
              </Select>
            </ToolbarItem>
            <ToolbarItem>
              <Select
                isOpen={riskOpen}
                onOpenChange={setRiskOpen}
                toggle={(ref) => (
                  <MenuToggle ref={ref} onClick={() => setRiskOpen((o) => !o)} isExpanded={riskOpen}>
                    Risk level
                    {selectedRisks.length > 0 && (
                      <Badge isRead className="pf-v6-u-ml-sm">{selectedRisks.length}</Badge>
                    )}
                  </MenuToggle>
                )}
              >
                <SelectList>
                  {ALL_RISKS.map((r) => (
                    <SelectOption key={r} value={r} hasCheckbox isSelected={selectedRisks.includes(r)} onClick={() => toggleRisk(r)}>
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </SelectOption>
                  ))}
                </SelectList>
              </Select>
            </ToolbarItem>
            {hasFilters && (
              <ToolbarItem>
                <Button variant={ButtonVariant.link} onClick={() => { setTextFilter(''); setSelectedOutcomes([]); setSelectedRisks([]) }}>
                  Clear all filters
                </Button>
              </ToolbarItem>
            )}
          </ToolbarGroup>
          <ToolbarItem align={{ default: 'alignEnd' }}>
            <span className="pf-v6-u-color-200 pf-v6-u-font-size-sm">{sorted.length} entries</span>
          </ToolbarItem>
        </ToolbarContent>
        {(selectedOutcomes.length > 0 || selectedRisks.length > 0) && (
          <ToolbarContent className="co-pods-toolbar__content">
            {selectedOutcomes.length > 0 && (
              <ToolbarItem>
                <LabelGroup categoryName="Outcome" numLabels={10}>
                  {selectedOutcomes.map((o) => (
                    <Label key={o} isCompact onClose={() => toggleOutcome(o)}>
                      {o.charAt(0).toUpperCase() + o.slice(1)}
                    </Label>
                  ))}
                </LabelGroup>
              </ToolbarItem>
            )}
            {selectedRisks.length > 0 && (
              <ToolbarItem>
                <LabelGroup categoryName="Risk" numLabels={10}>
                  {selectedRisks.map((r) => (
                    <Label key={r} isCompact onClose={() => toggleRisk(r)}>
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </Label>
                  ))}
                </LabelGroup>
              </ToolbarItem>
            )}
          </ToolbarContent>
        )}
      </Toolbar>

      <div className="co-pods-table-wrap">
      <Table aria-label="Agent Audit Log" variant="compact" isStickyHeader>
        <Thead>
          <Tr>
            <Th sort={{ sortBy, onSort, columnIndex: 0 }}>Timestamp</Th>
            <Th sort={{ sortBy, onSort, columnIndex: 1 }}>Session ID</Th>
            <Th sort={{ sortBy, onSort, columnIndex: 2 }}>Agent ID</Th>
            <Th sort={{ sortBy, onSort, columnIndex: 3 }}>Principal</Th>
            <Th>Action summary</Th>
            <Th sort={{ sortBy, onSort, columnIndex: 5 }}>Outcome</Th>
            <Th sort={{ sortBy, onSort, columnIndex: 6 }}>Risk</Th>
          </Tr>
        </Thead>
        <Tbody>
          {sorted.length === 0 ? (
            <Tr>
              <Td colSpan={7}>
                <Flex justifyContent={{ default: 'justifyContentCenter' }} className="pf-v6-u-py-xl">
                  <FlexItem>
                    <span className="pf-v6-u-color-200">No audit log entries match the current filters.</span>
                  </FlexItem>
                </Flex>
              </Td>
            </Tr>
          ) : (
            sorted.map((entry) => (
              <Tr key={entry.sessionId}>
                <Td dataLabel="Timestamp">
                  <span className="pf-v6-u-font-size-sm">{formatTs(entry.timestamp)}</span>
                </Td>
                <Td dataLabel="Session ID">
                  <Link to={`/administration/agent-audit-log/${entry.sessionId}`} className="pf-v6-u-font-family-mono pf-v6-u-font-size-sm">
                    {entry.sessionId}
                  </Link>
                </Td>
                <Td dataLabel="Agent ID">
                  <span className="pf-v6-u-font-size-sm">{entry.agentId}</span>
                </Td>
                <Td dataLabel="Principal">
                  <span className="pf-v6-u-font-family-mono pf-v6-u-font-size-sm" style={{ wordBreak: 'break-all' }}>
                    {entry.principal.split(':').pop()}
                  </span>
                </Td>
                <Td dataLabel="Action summary">
                  <span className="pf-v6-u-font-size-sm">{entry.actionsTaken[0]}</span>
                  {entry.actionsTaken.length > 1 && (
                    <span className="pf-v6-u-color-200 pf-v6-u-font-size-sm"> +{entry.actionsTaken.length - 1} more</span>
                  )}
                </Td>
                <Td dataLabel="Outcome">{outcomeLabel(entry.decisionOutcome)}</Td>
                <Td dataLabel="Risk">{riskLabel(entry.riskLevel)}</Td>
              </Tr>
            ))
          )}
        </Tbody>
      </Table>
      </div>
    </div>
  )
}
