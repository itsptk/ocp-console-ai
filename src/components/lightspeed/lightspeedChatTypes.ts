export type LightspeedAssistantReply =
  | {
      kind: 'plain'
      text: string
    }
  | {
      kind: 'cluster-answer'
      podName: string
      namespace: string
      memory: string
      commandTag: string
      sourceCount: number
      sourceLabel: string
    }

export type LightspeedChatMessage = {
  id: string
  role: 'user' | 'assistant'
  text: string
  assistantReply?: LightspeedAssistantReply
}

export function buildAssistantReply(
  userText: string,
  ctx: { source?: string } | null,
): LightspeedAssistantReply {
  if (ctx?.source === 'troubleshooting-plan-rca-revision') {
    return {
      kind: 'plain',
      text:
        `Thanks — I'll use your feedback to refine the root cause analysis and remediation options. ` +
        `Re-analysis will consider scope, evidence, and risk before proposing updated plans.\n\n` +
        `You said: "${userText.slice(0, 240)}${userText.length > 240 ? '…' : ''}"`,
    }
  }

  return {
    kind: 'cluster-answer',
    podName: 'kube-apiserver-control-plane-cluster-8dd5r-1',
    namespace: 'openshift-kube-apiserver',
    memory: '3652Mi',
    commandTag: 'pods_top',
    sourceCount: 5,
    sourceLabel: 'SystemMemoryExceedsReservation',
  }
}
