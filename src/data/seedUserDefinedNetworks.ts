/** Demo-only UserDefinedNetwork rows + YAML (no cluster). */

export type UserDefinedNetworkListRow = {
  id: string
  name: string
  namespace: string
  topology: string
  role: string
  /** Primary subnet CIDR for list column */
  cidr: string
  createdAt: string
}

export type UserDefinedNetworkDetail = UserDefinedNetworkListRow & {
  hostSubnetPrefix: string
  joinSubnetsSummary: string
  mtuSummary: string
}

const createdPrimary = '2026-04-27T17:30:00.000Z'
const createdSecondary = '2026-04-26T10:15:00.000Z'

export const aiAgentNetworkYaml = `apiVersion: k8s.ovn.org/v1
kind: UserDefinedNetwork
metadata:
  name: ai-agent-network
  namespace: sally-project
spec:
  topology: Layer3
  role: Primary
  subnets:
    - cidr: 10.200.0.0/16
      hostSubnetPrefix: 24
  joinSubnets: []
`

const observabilityUdnYaml = `apiVersion: k8s.ovn.org/v1
kind: UserDefinedNetwork
metadata:
  name: observability-udn
  namespace: sally-project
spec:
  topology: Layer2
  role: Secondary
  subnets:
    - cidr: 172.30.128.0/24
      hostSubnetPrefix: 26
  joinSubnets: []
`

export const SEED_USER_DEFINED_NETWORKS: UserDefinedNetworkDetail[] = [
  {
    id: 'udn-1',
    name: 'ai-agent-network',
    namespace: 'sally-project',
    topology: 'Layer3',
    role: 'Primary',
    cidr: '10.200.0.0/16',
    hostSubnetPrefix: '24',
    joinSubnetsSummary: 'Not available',
    mtuSummary: 'Not available',
    createdAt: createdPrimary,
  },
  {
    id: 'udn-2',
    name: 'observability-udn',
    namespace: 'sally-project',
    topology: 'Layer2',
    role: 'Secondary',
    cidr: '172.30.128.0/24',
    hostSubnetPrefix: '26',
    joinSubnetsSummary: 'Not available',
    mtuSummary: 'Not available',
    createdAt: createdSecondary,
  },
]

export const USER_DEFINED_NETWORK_YAML_BY_NAME: Record<string, string> = {
  'ai-agent-network': aiAgentNetworkYaml,
  'observability-udn': observabilityUdnYaml,
}

export function getUserDefinedNetworkByName(name: string): UserDefinedNetworkDetail | undefined {
  return SEED_USER_DEFINED_NETWORKS.find((u) => u.name === name)
}
