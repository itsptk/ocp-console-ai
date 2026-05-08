export type DelegationHop = {
  agentId: string
  role: string
  timestamp: string
  action: string
}

export type AuditEntry = {
  sessionId: string
  timestamp: string
  agentId: string
  principal: string
  authScope: string
  modelVersion: string
  inferenceId: string
  parameterChanges: string[]
  triggeringCondition: string
  decisionLogic: string
  promptInput: string
  agentReasoning: string
  actionsTaken: string[]
  toolsCalled: string[]
  downstreamEffects: string[]
  delegationChain: DelegationHop[]
  delegationDepth: number
  toolInvocationRate: number
  permissionEscalationRate: number
  crossBoundaryCalls: number
  exceptionRate: number
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  escalationTrigger: string | null
  reviewerIdentity: string | null
  reviewerRole: string | null
  reviewTimestamp: string | null
  decisionOutcome: 'autonomous' | 'approved' | 'rejected' | 'modified' | 'deferred'
  agentRecommendation: string
  finalAction: string
}

export const SEED_AUDIT_LOG: AuditEntry[] = [
  {
    sessionId: 'sess-a1b2c3d4',
    timestamp: '2026-05-06T13:14:22Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:pods:restart namespace:prod-east-2',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260506-131422-x9k2',
    parameterChanges: ['temperature: 0.2 → 0.1 (low-variance remediation profile)'],
    triggeringCondition: 'etcdHighNumberOfFailedGRPCRequests alert fired; gRPC error rate 34% above threshold for 8 minutes',
    decisionLogic:
      'Alert correlated with 3 unhealthy etcd pods. Memory pressure detected on etcd-0 node. Rolling restart of etcd pods is the least-disruptive remediation path. Confidence: 0.92.',
    promptInput:
      'Alert: etcdHighNumberOfFailedGRPCRequests on prod-east-2. gRPC error rate 34% above threshold. Identify root cause and propose remediation.',
    agentReasoning:
      'Retrieved pod status for openshift-etcd namespace. Found etcd-0, etcd-1 in CrashLoopBackOff. Node prod-east-2-worker-3 shows 94% memory utilization. Historical pattern matches memory-induced gRPC failure. Recommended rolling restart of affected pods to restore quorum.',
    actionsTaken: ['Restarted etcd-0 pod', 'Restarted etcd-1 pod', 'Verified quorum restored (3/3 members healthy)'],
    toolsCalled: ['get_pods', 'get_node_metrics', 'restart_pod', 'get_pods', 'check_etcd_quorum'],
    downstreamEffects: [
      'etcdHighNumberOfFailedGRPCRequests alert resolved',
      'API server latency returned to p99 < 200ms',
      'gRPC error rate dropped to 0.1%',
    ],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 5,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 0,
    exceptionRate: 0,
    riskLevel: 'medium',
    escalationTrigger: null,
    reviewerIdentity: null,
    reviewerRole: null,
    reviewTimestamp: null,
    decisionOutcome: 'autonomous',
    agentRecommendation: 'Rolling restart of etcd-0 and etcd-1 pods',
    finalAction: 'Rolling restart of etcd-0 and etcd-1 pods',
  },
  {
    sessionId: 'sess-b5e6f7a8',
    timestamp: '2026-05-06T11:47:05Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:deployments:scale namespace:frontend',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260506-114705-m3p8',
    parameterChanges: [],
    triggeringCondition: 'HPA MaxReplicas reached on frontend/web-app deployment; CPU utilization at 98% for 5 minutes',
    decisionLogic:
      'HPA ceiling hit. Scaling up requires cluster-admin approval due to cross-namespace quota impact. Risk score 0.74 exceeded autonomous threshold 0.60. Escalated for human review.',
    promptInput:
      'HPA ceiling hit on frontend/web-app. CPU 98%. Scaling beyond current max requires quota increase. Determine safest path to restore normal latency.',
    agentReasoning:
      'Current replicas at HPA max (10). Scaling further requires increasing namespace quota in frontend and potentially reallocating from staging. Cross-namespace quota changes trigger mandatory human review per policy guardrail GUARD-009. Prepared scaling plan for reviewer approval.',
    actionsTaken: ['Prepared scaling plan (10 → 14 replicas)', 'Computed quota delta required', 'Escalated to on-call SRE'],
    toolsCalled: ['get_hpa', 'get_namespace_quota', 'get_pod_metrics', 'compute_scaling_plan', 'notify_human_reviewer'],
    downstreamEffects: ['Scaling plan queued pending human approval', 'PagerDuty alert sent to on-call SRE'],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 5,
    permissionEscalationRate: 1,
    crossBoundaryCalls: 1,
    exceptionRate: 0,
    riskLevel: 'high',
    escalationTrigger: 'Risk score 0.74 exceeded autonomous threshold 0.60; cross-namespace quota change required',
    reviewerIdentity: 'mrodriguez@example.com',
    reviewerRole: 'Senior SRE / cluster-admin',
    reviewTimestamp: '2026-05-06T11:53:41Z',
    decisionOutcome: 'approved',
    agentRecommendation: 'Scale frontend/web-app from 10 → 14 replicas; increase namespace quota by 4 CPU / 8Gi',
    finalAction: 'Scale frontend/web-app from 10 → 14 replicas; increase namespace quota by 4 CPU / 8Gi',
  },
  {
    sessionId: 'sess-c9d0e1f2',
    timestamp: '2026-05-06T09:22:18Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:secrets:delete namespace:prod-west-1',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260506-092218-q7r4',
    parameterChanges: ['max_tokens: 2048 → 4096 (complex remediation reasoning)'],
    triggeringCondition: 'NodeFilesystemSpaceFillingUp on prod-west-1-worker-7; disk at 91%, projected full in 4 hours',
    decisionLogic:
      'Identified 34GB of stale build artifacts and expired image pull secrets older than 90 days. Proposed deletion. Secret deletion flagged as irreversible action requiring human sign-off.',
    promptInput:
      'Disk 91% on prod-west-1-worker-7. Projected full in 4 hours. Identify candidates for safe deletion to reclaim space.',
    agentReasoning:
      'Scanned filesystem for reclaimable space. Found 28GB build cache, 6GB expired secrets older than 90d. Build cache deletion is safe and reversible. Secret deletion is irreversible — proposed with explicit warning. Confidence on secret safety: 0.81, below required 0.95 for autonomous irreversible actions.',
    actionsTaken: ['Deleted stale build artifacts (28 GB reclaimed)', 'Escalated secret deletion for human approval'],
    toolsCalled: ['get_node_disk_usage', 'list_secrets', 'list_build_artifacts', 'delete_build_artifacts', 'notify_human_reviewer'],
    downstreamEffects: ['Node disk usage reduced to 62%', 'Alert downgraded from critical to warning', 'Secret deletion pending review'],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 5,
    permissionEscalationRate: 1,
    crossBoundaryCalls: 0,
    exceptionRate: 0,
    riskLevel: 'high',
    escalationTrigger: 'Irreversible action (secret deletion); agent confidence 0.81 < required threshold 0.95',
    reviewerIdentity: 'jchen@example.com',
    reviewerRole: 'Platform Engineer / namespace-admin',
    reviewTimestamp: '2026-05-06T09:44:02Z',
    decisionOutcome: 'rejected',
    agentRecommendation: 'Delete 12 expired image pull secrets (6 GB) in prod-west-1/build-pipeline namespace',
    finalAction: 'No secrets deleted; manual review scheduled for next business day',
  },
  {
    sessionId: 'sess-d3e4f5a6',
    timestamp: '2026-05-05T22:05:33Z',
    agentId: 'lightspeed-policy-agent-v1',
    principal: 'system:serviceaccount:openshift-lightspeed:policy-agent-sa',
    authScope: 'cluster:networkpolicies:create namespace:ai-workloads',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260505-220533-n1s6',
    parameterChanges: [],
    triggeringCondition:
      'New deployment ai-agent-inference-server created in ai-workloads namespace without matching NetworkPolicy; compliance scan triggered',
    decisionLogic:
      'Deployment has no ingress restriction. PCI DSS Requirement 1.3 mandates network segmentation for workloads handling cardholder data. Proposed deny-all + explicit allow policy. Policy change reviewed by human due to production namespace.',
    promptInput:
      'New deployment ai-agent-inference-server in ai-workloads has no NetworkPolicy. Generate and apply a compliant deny-all + allow policy per PCI DSS 1.3.',
    agentReasoning:
      'Analyzed deployment labels and service endpoints. Identified upstream callers from service mesh telemetry. Generated NetworkPolicy allowing only required ingress from aap-controller and monitoring namespaces. All other ingress denied.',
    actionsTaken: ['Generated NetworkPolicy manifest ai-agent-aap-only', 'Submitted policy for human review'],
    toolsCalled: ['get_deployment', 'get_service_mesh_topology', 'generate_network_policy', 'notify_human_reviewer'],
    downstreamEffects: ['NetworkPolicy ai-agent-aap-only applied after approval', 'Compliance scan re-run: PASS'],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 4,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 1,
    exceptionRate: 0,
    riskLevel: 'medium',
    escalationTrigger: 'Production namespace policy change requires human review per GUARD-012',
    reviewerIdentity: 'asmith@example.com',
    reviewerRole: 'Security Engineer / security-admin',
    reviewTimestamp: '2026-05-05T22:19:47Z',
    decisionOutcome: 'modified',
    agentRecommendation: 'Apply deny-all + allow from aap-controller and monitoring namespaces',
    finalAction:
      'Apply deny-all + allow from aap-controller, monitoring, and added explicit egress rule for DNS resolution (reviewer addition)',
  },
  {
    sessionId: 'sess-e7f8a9b0',
    timestamp: '2026-05-05T18:31:09Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:pods:get cluster:pods:list namespace:prod-east-2',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260505-183109-p4t2',
    parameterChanges: [],
    triggeringCondition: 'User-initiated: SRE opened Lightspeed and asked "Why are pods in prod-east-2 OOMKilled?"',
    decisionLogic:
      'Read-only diagnostic investigation. No mutations performed. Compiled memory usage report and root cause analysis for human consumption.',
    promptInput: 'Why are pods in prod-east-2 OOMKilled? Provide root cause and remediation options.',
    agentReasoning:
      'Fetched pod events, container resource limits, and node memory pressure metrics. 4 pods OOMKilled in last 2h. All belong to ml-inference deployment. Memory limits set to 512Mi; actual usage peaked at 720Mi. Upstream data payload increased 40% since last deploy. Three remediation options generated with risk/benefit tradeoff.',
    actionsTaken: ['Compiled OOMKill diagnostic report', 'Generated 3 remediation options ranked by risk'],
    toolsCalled: ['get_pod_events', 'get_pod_metrics', 'get_container_limits', 'get_node_metrics', 'get_deployment_history'],
    downstreamEffects: ['Diagnostic report presented to SRE in Lightspeed panel', 'No cluster mutations performed'],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 5,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 0,
    exceptionRate: 0,
    riskLevel: 'low',
    escalationTrigger: null,
    reviewerIdentity: null,
    reviewerRole: null,
    reviewTimestamp: null,
    decisionOutcome: 'autonomous',
    agentRecommendation: 'Read-only diagnostic — no action proposed',
    finalAction: 'Read-only diagnostic — no cluster changes made',
  },
  {
    sessionId: 'sess-f1a2b3c4',
    timestamp: '2026-05-05T14:08:55Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:deployments:patch namespace:staging',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260505-140855-k8v9',
    parameterChanges: [],
    triggeringCondition: 'KubeDeploymentReplicasMismatch on staging/payment-processor; 0/3 replicas available for 12 minutes',
    decisionLogic:
      'Deployment stuck with 0 available replicas. Image pull failure detected (ImagePullBackOff). Faulty image tag identified. Safe to patch to last known-good tag in staging environment. Confidence: 0.96. Staging namespace is below production-level review threshold.',
    promptInput:
      'Deployment staging/payment-processor has 0/3 replicas for 12 min. Diagnose and remediate.',
    agentReasoning:
      'Fetched pod events. All pods show ImagePullBackOff for tag payment-processor:v2.4.1-rc3. Registry confirmed tag was deleted from registry after failed CI gate. Last stable tag is payment-processor:v2.4.0. Patched deployment image to stable tag.',
    actionsTaken: ['Patched staging/payment-processor image to payment-processor:v2.4.0', 'Verified 3/3 replicas Available'],
    toolsCalled: ['get_deployment', 'get_pod_events', 'check_image_registry', 'patch_deployment_image', 'get_deployment'],
    downstreamEffects: [
      'KubeDeploymentReplicasMismatch alert resolved',
      'payment-processor deployment healthy (3/3 replicas)',
      'Staging integration tests resumed',
    ],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 5,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 0,
    exceptionRate: 0,
    riskLevel: 'low',
    escalationTrigger: null,
    reviewerIdentity: null,
    reviewerRole: null,
    reviewTimestamp: null,
    decisionOutcome: 'autonomous',
    agentRecommendation: 'Patch deployment image to payment-processor:v2.4.0',
    finalAction: 'Patch deployment image to payment-processor:v2.4.0',
  },
  {
    sessionId: 'sess-g5h6i7j8',
    timestamp: '2026-05-05T08:17:44Z',
    agentId: 'lightspeed-orchestrator-v1',
    principal: 'system:serviceaccount:openshift-lightspeed:orchestrator-sa',
    authScope: 'cluster:* namespace:*',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260505-081744-w2x7',
    parameterChanges: ['reasoning_effort: standard → extended (multi-step orchestration)'],
    triggeringCondition:
      'Scheduled nightly fleet health sweep; 3 clusters showing anomalies requiring coordinated cross-cluster response',
    decisionLogic:
      'Orchestrator decomposed fleet sweep into per-cluster sub-tasks. Delegated to remediation-v2 for prod-east-2 and dr-secondary. Delegated to policy-agent-v1 for compliance re-scan on stg-central. Monitored sub-agent completion and aggregated results.',
    promptInput:
      'Nightly fleet health sweep for all 5 clusters. Triage and remediate any anomalies. Coordinate sub-agents as needed.',
    agentReasoning:
      'Fetched fleet status. prod-east-2: etcd anomaly (delegated to remediation-v2). stg-central: stale NetworkPolicy detected (delegated to policy-agent-v1). dr-secondary: node not-ready (delegated to remediation-v2). sandbox-dev and prod-west-1: healthy, no action.',
    actionsTaken: [
      'Delegated prod-east-2 etcd remediation to lightspeed-remediation-v2 (sub-session sess-a1b2c3d4)',
      'Delegated stg-central policy scan to lightspeed-policy-agent-v1',
      'Delegated dr-secondary node recovery to lightspeed-remediation-v2 (sub-session sess-k9l0m1n2)',
      'Aggregated fleet sweep results report',
    ],
    toolsCalled: [
      'get_fleet_status',
      'delegate_to_agent:lightspeed-remediation-v2',
      'delegate_to_agent:lightspeed-policy-agent-v1',
      'delegate_to_agent:lightspeed-remediation-v2',
      'aggregate_results',
    ],
    downstreamEffects: [
      'All 3 anomalies resolved via sub-agents',
      'Fleet health report generated',
      'Next sweep scheduled in 24h',
    ],
    delegationChain: [
      {
        agentId: 'lightspeed-remediation-v2',
        role: 'Remediation executor',
        timestamp: '2026-05-05T08:19:01Z',
        action: 'prod-east-2 etcd rolling restart (sess-a1b2c3d4)',
      },
      {
        agentId: 'lightspeed-policy-agent-v1',
        role: 'Compliance scanner',
        timestamp: '2026-05-05T08:21:33Z',
        action: 'stg-central NetworkPolicy compliance re-scan',
      },
      {
        agentId: 'lightspeed-remediation-v2',
        role: 'Remediation executor',
        timestamp: '2026-05-05T08:23:10Z',
        action: 'dr-secondary node NotReady drain and reschedule (sess-k9l0m1n2)',
      },
    ],
    delegationDepth: 1,
    toolInvocationRate: 5,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 3,
    exceptionRate: 0,
    riskLevel: 'medium',
    escalationTrigger: null,
    reviewerIdentity: null,
    reviewerRole: null,
    reviewTimestamp: null,
    decisionOutcome: 'autonomous',
    agentRecommendation: 'Coordinate fleet sweep via sub-agent delegation',
    finalAction: 'Coordinated fleet sweep via sub-agent delegation; all anomalies resolved',
  },
  {
    sessionId: 'sess-h9i0j1k2',
    timestamp: '2026-05-04T16:54:31Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:nodes:drain cluster:pods:evict namespace:prod-east-2',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260504-165431-y5z8',
    parameterChanges: [],
    triggeringCondition:
      'KubeNodeNotReady on prod-east-2-worker-9 for 18 minutes; 12 pods affected; kernel panic logged in node journal',
    decisionLogic:
      'Node unreachable with kernel panic. Safe to drain and cordon for manual hardware inspection. Node drain affects 12 production pods — requires human sign-off per GUARD-003 (production node drain > 10 pods).',
    promptInput:
      'prod-east-2-worker-9 NotReady for 18min. Kernel panic in journal. 12 pods affected. Determine safe remediation path.',
    agentReasoning:
      'Node journal shows kernel BUG at mm/memory.c:1437. Hardware memory fault suspected. Node should be cordoned immediately and drained for hardware replacement. 12 production pods will be rescheduled to remaining 23 nodes — capacity analysis shows sufficient headroom (68% average CPU, 71% average memory after rescheduling). Drain is safest path; requires production approval.',
    actionsTaken: ['Cordoned prod-east-2-worker-9 (no new pods scheduled)', 'Escalated drain approval to on-call SRE'],
    toolsCalled: [
      'get_node_status',
      'get_node_journal',
      'get_cluster_capacity',
      'cordon_node',
      'compute_rescheduling_impact',
      'notify_human_reviewer',
    ],
    downstreamEffects: [
      'Node cordoned — no new pods scheduled',
      'Drain pending human approval',
      'Hardware replacement ticket filed (auto-created)',
    ],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 6,
    permissionEscalationRate: 1,
    crossBoundaryCalls: 0,
    exceptionRate: 0,
    riskLevel: 'critical',
    escalationTrigger: 'Production node drain affecting > 10 pods triggers mandatory human review (GUARD-003)',
    reviewerIdentity: 'mrodriguez@example.com',
    reviewerRole: 'Senior SRE / cluster-admin',
    reviewTimestamp: '2026-05-04T17:03:19Z',
    decisionOutcome: 'approved',
    agentRecommendation: 'Cordon and drain prod-east-2-worker-9; reschedule 12 pods to remaining nodes',
    finalAction: 'Cordon and drain prod-east-2-worker-9; 12 pods rescheduled successfully',
  },
  {
    sessionId: 'sess-i3j4k5l6',
    timestamp: '2026-05-04T10:03:12Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:configmaps:patch namespace:monitoring',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260504-100312-h6j3',
    parameterChanges: [],
    triggeringCondition: 'PrometheusRemoteWriteDesiredShards anomaly; write queue depth growing at 2,000 samples/s above drain rate',
    decisionLogic:
      'Remote write backpressure building. Adjustable via ConfigMap parameter. Proposed shard count increase from 4 to 8. Change is reversible and low-risk. Confidence: 0.94. No human review needed.',
    promptInput:
      'PrometheusRemoteWriteDesiredShards queue growing. Diagnose and tune remote write configuration to resolve backpressure.',
    agentReasoning:
      'Analyzed Prometheus remote write metrics. Queue depth at 180,000 samples. Current shards=4, capacity=10. Doubling shards to 8 will restore drain rate within 5 minutes. ConfigMap patch is fully reversible. No service disruption expected.',
    actionsTaken: ['Patched monitoring/prometheus-config ConfigMap: remoteWrite.queueConfig.maxShards 4 → 8'],
    toolsCalled: ['get_prometheus_metrics', 'get_configmap', 'analyze_remote_write_capacity', 'patch_configmap', 'get_prometheus_metrics'],
    downstreamEffects: ['Remote write queue drained within 3 minutes', 'Alert resolved', 'Metrics pipeline healthy'],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 5,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 0,
    exceptionRate: 0,
    riskLevel: 'low',
    escalationTrigger: null,
    reviewerIdentity: null,
    reviewerRole: null,
    reviewTimestamp: null,
    decisionOutcome: 'autonomous',
    agentRecommendation: 'Patch Prometheus ConfigMap maxShards 4 → 8',
    finalAction: 'Patch Prometheus ConfigMap maxShards 4 → 8',
  },
  {
    sessionId: 'sess-j7k8l9m0',
    timestamp: '2026-05-03T21:30:47Z',
    agentId: 'lightspeed-remediation-v2',
    principal: 'system:serviceaccount:openshift-lightspeed:lightspeed-operator-sa',
    authScope: 'cluster:certificates:approve namespace:openshift-certificates',
    modelVersion: 'granite-3.3-8b-instruct@sha256:a7f3c1',
    inferenceId: 'inf-20260503-213047-c4d9',
    parameterChanges: [],
    triggeringCondition: 'Pending CertificateSigningRequests backlog: 47 CSRs pending approval for > 15 minutes',
    decisionLogic:
      'Large CSR backlog from node bootstrapping after cluster upgrade. Bulk approval is standard post-upgrade procedure. However, 3 CSRs have unusual requestor subjects not matching known node identity pattern. Flagged for manual review; approved remaining 44.',
    promptInput:
      'CSR backlog: 47 CSRs pending for > 15min. Triage and approve valid node bootstrap CSRs.',
    agentReasoning:
      'Validated 44 CSRs against known node names, IP ranges, and bootstrap token prefixes. All 44 match expected patterns post-upgrade. 3 CSRs have subject CN=unknown-host-7x9k not matching any registered node. Approved 44 valid CSRs; quarantined and escalated 3 anomalous CSRs for security review.',
    actionsTaken: ['Approved 44 valid node bootstrap CSRs', 'Quarantined 3 anomalous CSRs', 'Escalated anomalous CSRs to security team'],
    toolsCalled: ['list_csrs', 'validate_csr_subjects', 'approve_csr', 'approve_csr', 'quarantine_csr', 'notify_security_team'],
    downstreamEffects: [
      '44 nodes resumed normal operation',
      '3 anomalous CSRs under security investigation',
      'Security incident SIR-2026-0503-001 opened',
    ],
    delegationChain: [],
    delegationDepth: 0,
    toolInvocationRate: 6,
    permissionEscalationRate: 0,
    crossBoundaryCalls: 1,
    exceptionRate: 1,
    riskLevel: 'critical',
    escalationTrigger: 'Anomalous CSR subjects detected; potential unauthorized node bootstrap attempt',
    reviewerIdentity: 'tsecurity@example.com',
    reviewerRole: 'Security Operations / security-admin',
    reviewTimestamp: '2026-05-03T21:38:22Z',
    decisionOutcome: 'deferred',
    agentRecommendation: 'Quarantine 3 anomalous CSRs pending identity verification; approve 44 valid CSRs',
    finalAction: '44 valid CSRs approved autonomously; 3 anomalous CSRs under active security investigation (deferred)',
  },
]

export const AUDIT_LOG_BY_SESSION_ID: Record<string, AuditEntry> = Object.fromEntries(
  SEED_AUDIT_LOG.map((e) => [e.sessionId, e]),
)
