export type HealthStatus = 'Running' | 'Degraded'

export type Workload = {
  id: string
  name: string
  project: string
  replicas: string
  health: HealthStatus
  kind: 'Deployment' | 'DeploymentConfig'
}

export type PodPhase = 'Running' | 'Pending' | 'Failed' | 'Unknown' | 'CrashLoopBackOff'

export type PodOwnerKind = 'StatefulSet' | 'Deployment' | 'DeploymentConfig' | 'DaemonSet'

/** Extra fields for the Pod details view (demo) */
export type PodDetailFields = {
  podIP: string
  hostIP: string
  nodeName: string
  restartPolicy: string
  activeDeadlineSeconds: string
  imagePullSecret: string
  pdbName: string
  labels: { key: string; value: string }[]
  nodeSelector: string
  tolerationsSummary: string
  annotationsSummary: string
  receivingTraffic?: boolean
}

export type Pod = {
  id: string
  name: string
  namespace: string
  phase: PodPhase
  ready: string
  restarts: number
  ownerName: string
  ownerKind: PodOwnerKind
  memory: string
  cpu: string
  /** ISO timestamp for Created column */
  createdAt: string
  detail?: PodDetailFields
}

export type ConfigMap = {
  id: string
  name: string
  project: string
  createdAt: string
}

export type ConsoleEvent = {
  id: string
  resource: string
  message: string
  timestamp: string
  type: 'Normal' | 'Warning'
  reason?: string
}

export type Project = {
  id: string
  name: string
  owner: string
  workloads: number
}

export type ScenarioName = 'healthy' | 'degraded'

export type DemoState = {
  scenarioName: ScenarioName
  projects: Project[]
  workloads: Workload[]
  pods: Pod[]
  configMaps: ConfigMap[]
  events: ConsoleEvent[]
}
