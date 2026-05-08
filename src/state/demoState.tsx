import {
  createContext,
  useContext,
  useState,
} from 'react'
import type { PropsWithChildren } from 'react'
import { getDefaultState, getScenarioState } from '../data/scenarios'
import type {
  ConfigMap,
  ConsoleEvent,
  DemoState,
  HealthStatus,
  Pod,
  ScenarioName,
} from '../types'

const STORAGE_KEY = 'summit-act1-demo-state'

type DemoActions = {
  createConfigMap: (payload: { name: string; project: string }) => void
  deleteWorkload: (workloadId: string) => void
  toggleWorkloadHealth: (workloadId: string) => void
  resetState: () => void
  applyScenario: (scenario: ScenarioName) => void
}

type DemoContextValue = DemoState & DemoActions

const DemoStateContext = createContext<DemoContextValue | null>(null)

const buildEvent = (resource: string, message: string, type: ConsoleEvent['type']): ConsoleEvent => ({
  id: `ev-${crypto.randomUUID()}`,
  resource,
  message,
  timestamp: new Date().toISOString(),
  type,
})

const loadInitialState = (): DemoState => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return getDefaultState()
  try {
    const parsed = JSON.parse(saved) as Partial<DemoState>
    const defaults = getDefaultState()
    const firstPod = parsed.pods?.[0] as Pod | undefined
    const podsLookCurrent = Boolean(firstPod && 'ownerName' in firstPod && 'createdAt' in firstPod)
    return {
      ...defaults,
      ...parsed,
      pods:
        Array.isArray(parsed.pods) && parsed.pods.length > 0 && podsLookCurrent
          ? (parsed.pods as Pod[])
          : defaults.pods,
    }
  } catch {
    return getDefaultState()
  }
}

export const DemoStateProvider = ({ children }: PropsWithChildren) => {
  const [state, setState] = useState<DemoState>(loadInitialState)

  const persist = (nextState: DemoState) => {
    setState(nextState)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
  }

  const createConfigMap = ({ name, project }: { name: string; project: string }) => {
    const newConfigMap: ConfigMap = {
      id: `cm-${crypto.randomUUID()}`,
      name,
      project,
      createdAt: new Date().toISOString(),
    }

    persist({
      ...state,
      configMaps: [newConfigMap, ...state.configMaps],
      events: [
        buildEvent(name, `ConfigMap ${name} created in project ${project}.`, 'Normal'),
        ...state.events,
      ],
    })
  }

  const deleteWorkload = (workloadId: string) => {
    const workload = state.workloads.find((item) => item.id === workloadId)
    if (!workload) return

    persist({
      ...state,
      workloads: state.workloads.filter((item) => item.id !== workloadId),
      events: [
        buildEvent(workload.name, `Deleted ${workload.kind} ${workload.name}.`, 'Normal'),
        ...state.events,
      ],
    })
  }

  const toggleWorkloadHealth = (workloadId: string) => {
    const workload = state.workloads.find((item) => item.id === workloadId)
    if (!workload) return

    const nextHealth: HealthStatus =
      workload.health === 'Running' ? 'Degraded' : 'Running'

    persist({
      ...state,
      workloads: state.workloads.map((item) =>
        item.id === workloadId
          ? {
              ...item,
              health: nextHealth,
              replicas: nextHealth === 'Running' ? '1/1' : '0/1',
            }
          : item,
      ),
      events: [
        buildEvent(
          workload.name,
          `${workload.name} health changed to ${nextHealth}.`,
          nextHealth === 'Running' ? 'Normal' : 'Warning',
        ),
        ...state.events,
      ],
    })
  }

  const resetState = () => {
    const nextState = getDefaultState()
    persist(nextState)
  }

  const applyScenario = (scenario: ScenarioName) => {
    persist(getScenarioState(scenario))
  }

  return (
    <DemoStateContext.Provider
      value={{
        ...state,
        createConfigMap,
        deleteWorkload,
        toggleWorkloadHealth,
        resetState,
        applyScenario,
      }}
    >
      {children}
    </DemoStateContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useDemoState = () => {
  const context = useContext(DemoStateContext)
  if (!context) {
    throw new Error('useDemoState must be used inside DemoStateProvider')
  }
  return context
}
