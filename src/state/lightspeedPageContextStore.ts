/**
 * Module-level external store for the "current page resource context".
 * Pages write to this on mount/unmount via useRegisterPageContext; the masthead bar
 * subscribes via useSyncExternalStore — no React setState in effects.
 */

export type PageResourceContext = {
  /** Short resource label shown in the pill, e.g. "Pod: my-app-1" */
  title: string
  /** Optional extra detail line */
  summary?: string
  /** Stable access-point id for the source page */
  source: string
}

type Subscriber = () => void

let current: PageResourceContext | null = null
const subscribers = new Set<Subscriber>()

export const lightspeedPageContextStore = {
  get: (): PageResourceContext | null => current,

  set: (ctx: PageResourceContext | null): void => {
    current = ctx
    subscribers.forEach((fn) => fn())
  },

  subscribe: (fn: Subscriber): (() => void) => {
    subscribers.add(fn)
    return () => subscribers.delete(fn)
  },
}
