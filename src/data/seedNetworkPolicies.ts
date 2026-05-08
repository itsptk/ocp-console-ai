/** Demo-only NetworkPolicy rows + YAML (no cluster). */

export type NetworkPolicyListRow = {
  id: string
  name: string
  namespace: string
  /** Short summary for list column */
  podSelector: string
  policyTypes: string
  createdAt: string
}

const created = '2026-04-27T17:30:00.000Z'

export const aiAgentAapOnlyYaml = `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: ai-agent-aap-only
  namespace: sally-project
  labels:
    app.kubernetes.io/name: ai-agent
spec:
  podSelector:
    matchLabels:
      app: ai-agent
  policyTypes:
    - Ingress
    - Egress
  ingress: []
  egress:
    - ports:
        - protocol: UDP
          port: 5353
        - protocol: TCP
          port: 5353
      to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: openshift-dns
    - ports:
        - protocol: TCP
          port: 443
      to:
        - podSelector: {}
`

const allowDnsYaml = `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns
  namespace: sally-project
spec:
  podSelector: {}
  policyTypes:
    - Egress
  egress:
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: openshift-dns
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53
`

export const SEED_NETWORK_POLICIES: NetworkPolicyListRow[] = [
  {
    id: 'np-1',
    name: 'ai-agent-aap-only',
    namespace: 'sally-project',
    podSelector: 'app=ai-agent',
    policyTypes: 'Ingress, Egress',
    createdAt: created,
  },
  {
    id: 'np-2',
    name: 'allow-dns',
    namespace: 'sally-project',
    podSelector: 'all pods',
    policyTypes: 'Egress',
    createdAt: created,
  },
]

export const NETWORK_POLICY_YAML_BY_NAME: Record<string, string> = {
  'ai-agent-aap-only': aiAgentAapOnlyYaml,
  'allow-dns': allowDnsYaml,
}
