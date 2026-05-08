import type { Pod, PodDetailFields, PodOwnerKind } from '../types'

type SeedRow = {
  name: string
  namespace: string
  ownerKind: PodOwnerKind
  ownerName: string
  ready: string
  memory: string
  cpu: string
  restarts: number
  /** minutes offset from base time for Created column */
  createdOffsetMin: number
}

const rows: SeedRow[] = [
  {
    name: 'openclaw',
    namespace: 'sally-project',
    ownerKind: 'Deployment',
    ownerName: 'openclaw',
    ready: '1/1',
    memory: '84.6 MiB',
    cpu: '0.004 cores',
    restarts: 0,
    createdOffsetMin: 0,
  },
  {
    name: 'auth-service',
    namespace: 'sally-project',
    ownerKind: 'Deployment',
    ownerName: 'auth-service',
    ready: '0/1',
    memory: '12.1 MiB',
    cpu: '0.001 cores',
    restarts: 18,
    createdOffsetMin: 30,
  },
]

const baseCreated = new Date('2026-04-27T09:45:00.000Z').getTime()

const openclawDetail: PodDetailFields = {
  podIP: '10.131.0.15',
  hostIP: '10.0.128.3',
  nodeName: 'chat-bot-benqt-t27opc-cpfxz-worker-b-bmmmx',
  restartPolicy: 'Always restart',
  activeDeadlineSeconds: 'Not configured',
  imagePullSecret: 'openclaw-dockercfg-bnmj6',
  pdbName: 'openclaw',
  labels: [
    { key: 'app.kubernetes.io/name', value: 'openclaw' },
    { key: 'app.kubernetes.io/part-of', value: 'sally-project' },
    { key: 'app.kubernetes.io/version', value: '0.21.1' },
    { key: 'pod-template-hash', value: '7f44c7d6bd' },
  ],
  nodeSelector: 'kubernetes.io/os=linux',
  tolerationsSummary: '3 tolerations',
  annotationsSummary: '6 annotations',
  receivingTraffic: true,
}

const authServiceDetail: PodDetailFields = {
  podIP: '10.131.0.22',
  hostIP: '10.0.128.3',
  nodeName: 'chat-bot-benqt-t27opc-cpfxz-worker-b-bmmmx',
  restartPolicy: 'Always restart',
  activeDeadlineSeconds: 'Not configured',
  imagePullSecret: 'auth-service-dockercfg-x9q2k',
  pdbName: '—',
  labels: [
    { key: 'app.kubernetes.io/name', value: 'auth-service' },
    { key: 'app.kubernetes.io/part-of', value: 'sally-project' },
    { key: 'app.kubernetes.io/version', value: '1.4.2' },
    { key: 'pod-template-hash', value: 'b83d9f1c2a' },
  ],
  nodeSelector: 'kubernetes.io/os=linux',
  tolerationsSummary: '2 tolerations',
  annotationsSummary: '4 annotations',
  receivingTraffic: false,
}

export const POD_DETAIL_BY_NAME: Partial<Record<string, PodDetailFields>> = {
  openclaw: openclawDetail,
  'auth-service': authServiceDetail,
}

export const SEED_PODS: Pod[] = rows.map((row, i) => ({
  id: `pod-seed-${i}`,
  name: row.name,
  namespace: row.namespace,
  phase: row.name === 'auth-service' ? 'CrashLoopBackOff' : 'Running',
  ready: row.ready,
  restarts: row.restarts,
  ownerName: row.ownerName,
  ownerKind: row.ownerKind,
  memory: row.memory,
  cpu: row.cpu,
  createdAt: new Date(baseCreated - row.createdOffsetMin * 60 * 1000).toISOString(),
  detail: POD_DETAIL_BY_NAME[row.name],
}))
