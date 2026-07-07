import type { PageResourceContext } from '../state/lightspeedPageContextStore'

export const LIGHTSPEED_WELCOME_TEXT =
  'Explore deeper insights, engage in meaningful discussions, and unlock new possibilities with Red Hat OpenShift Lightspeed. ' +
  'Answers are provided by generative AI technology, please use appropriate caution when following recommendations.'

export const LIGHTSPEED_IMPORTANT_NOTICE =
  'OpenShift Lightspeed uses AI technology to help answer your questions. Do not include personal information or ' +
  'other sensitive information in your input. Interactions may be used to improve Red Hat\'s products or services.'

export const LIGHTSPEED_LEGAL_NOTICE =
  'OpenShift Lightspeed uses generative AI. Responses may be inaccurate or incomplete. ' +
  'Do not enter secrets or sensitive data. Review all recommendations before acting on them. ' +
  'Your use is subject to Red Hat terms and your organization\'s AI policies.'

export const LIGHTSPEED_NOT_CONFIGURED_MESSAGE =
  'The OpenShift Lightspeed Operator is installed, but the instance is not configured or not ready. ' +
  'Complete setup in Administration → Cluster settings → OpenShift Lightspeed before using AI features.'

/** Cluster-wide suggested prompts (JTBD-informed). */
export const CLUSTER_SUGGESTED_PROMPTS = [
  'Review my cluster install configuration for common errors',
  'Which pods are unhealthy in my current project?',
  'Who made recent changes to cluster configurations?',
  'Show me performance issues for deployments in this project',
  'Create a NetworkPolicy that allows HTTPS traffic',
] as const

export function getClusterSuggestedPrompts(): string[] {
  return [...CLUSTER_SUGGESTED_PROMPTS]
}

/** Resource-specific suggested prompts for detail pages. */
export function getContextualSuggestedPrompts(pageCtx: PageResourceContext): string[] {
  if (pageCtx.source.includes('pod')) {
    return [
      'What should I check on this pod?',
      'Summarize recent events for this pod',
      'What is the most likely cause of this issue?',
    ]
  }

  if (pageCtx.source.includes('netpol')) {
    return [
      'Explain what this network policy allows and blocks',
      'Are there workloads this policy does not cover?',
      'Suggest improvements to tighten this policy',
    ]
  }

  return [
    'Summarize this resource',
    'What should I know about this resource?',
    'What is the most likely issue here?',
  ]
}

/** Masthead placeholder — reflects included page context when on a detail view. */
export function getMastheadPlaceholder(
  pageCtx: PageResourceContext | null,
  contextIncluded = true,
): string {
  if (!pageCtx || !contextIncluded) return 'Ask AI about this cluster…'

  if (pageCtx.source.includes('pod')) return 'Ask AI about this pod…'
  if (pageCtx.source.includes('netpol')) return 'Ask AI about this network policy…'
  return 'Ask AI about this resource…'
}

export function getMastheadAriaLabel(
  pageCtx: PageResourceContext | null,
  contextIncluded = true,
): string {
  return getMastheadPlaceholder(pageCtx, contextIncluded).replace(/…$/, '')
}
