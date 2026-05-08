import { useEffect, useSyncExternalStore } from 'react'
import { lightspeedPageContextStore, type PageResourceContext } from './lightspeedPageContextStore'

/**
 * Call in a page component to advertise the current resource context to the masthead bar.
 * The context is cleared automatically when the component unmounts (navigating away).
 *
 * Uses an external store — no React setState is called inside the effect, so this is
 * fully compliant with react-hooks/set-state-in-effect.
 */
export function useRegisterPageContext(ctx: PageResourceContext): void {
  const { title, summary, source } = ctx
  useEffect(() => {
    lightspeedPageContextStore.set({ title, summary, source })
    return () => lightspeedPageContextStore.set(null)
  }, [title, summary, source])
}

/**
 * Read the current page resource context reactively.
 * Returns null when no page has registered context (e.g. on list pages or overview).
 */
export function useCurrentPageContext(): PageResourceContext | null {
  return useSyncExternalStore(
    lightspeedPageContextStore.subscribe,
    lightspeedPageContextStore.get,
    () => null,
  )
}
