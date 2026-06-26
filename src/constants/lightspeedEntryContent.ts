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

export function getExamplePrompts(pageCtx: PageResourceContext | null): string[] {
  if (pageCtx) {
    return [
      `What should I check on ${pageCtx.title}?`,
      `Summarize recent events for ${pageCtx.title}`,
      'What is the most likely cause of this issue?',
    ]
  }
  return [
    'What can OpenShift Lightspeed help me with on this cluster?',
    'Create a NetworkPolicy that allows HTTPS traffic',
    'Which pods are unhealthy in my current project?',
  ]
}
