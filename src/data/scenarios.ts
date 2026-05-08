import type { DemoState, ScenarioName } from '../types'
import { SEED_PODS } from './seedPods'

const now = () => new Date().toISOString()

const baseProjects = [{ id: 'proj-1', name: 'sally-project', owner: 'platform-team', workloads: 3 }]

const healthyState: DemoState = {
  scenarioName: 'healthy',
  projects: baseProjects,
  workloads: [
    {
      id: 'wk-1',
      name: 'frontend',
      project: 'sally-project',
      replicas: '2/2',
      health: 'Running',
      kind: 'Deployment',
    },
    {
      id: 'wk-2',
      name: 'payments-api',
      project: 'sally-project',
      replicas: '1/1',
      health: 'Running',
      kind: 'Deployment',
    },
    {
      id: 'wk-3',
      name: 'logging-sidecar',
      project: 'sally-project',
      replicas: '1/1',
      health: 'Running',
      kind: 'DeploymentConfig',
    },
  ],
  pods: SEED_PODS,
  configMaps: [
    {
      id: 'cm-1',
      name: 'frontend-config',
      project: 'sally-project',
      createdAt: '2026-04-20T09:12:00.000Z',
    },
    {
      id: 'cm-2',
      name: 'payments-feature-flags',
      project: 'sally-project',
      createdAt: '2026-04-21T11:35:00.000Z',
    },
  ],
  events: [
    {
      id: 'ev-1',
      resource: 'frontend',
      message: 'Scaled deployment to 2 replicas.',
      timestamp: '2026-04-22T10:15:00.000Z',
      type: 'Normal',
    },
    {
      id: 'ev-2',
      resource: 'payments-api',
      message: 'Successfully rolled out new version.',
      timestamp: '2026-04-22T10:18:00.000Z',
      type: 'Normal',
    },
  ],
}

const degradedState: DemoState = {
  ...healthyState,
  scenarioName: 'degraded',
  workloads: healthyState.workloads.map((workload) =>
    workload.name === 'payments-api'
      ? { ...workload, health: 'Degraded', replicas: '0/1' }
      : workload,
  ),
  pods: healthyState.pods.map((pod) =>
    pod.name.startsWith('payments-api')
      ? { ...pod, phase: 'Failed' as const, ready: '0/1', restarts: 12 }
      : pod,
  ),
  events: [
    {
      id: 'ev-3',
      resource: 'payments-api',
      message: 'Liveness probe failed on pod payments-api-7f44c7.',
      timestamp: now(),
      type: 'Warning',
    },
    ...healthyState.events,
  ],
}

const scenarioByName: Record<ScenarioName, DemoState> = {
  healthy: healthyState,
  degraded: degradedState,
}

export const getScenarioState = (scenarioName: ScenarioName): DemoState =>
  structuredClone(scenarioByName[scenarioName])

export const getDefaultState = (): DemoState => getScenarioState('healthy')
