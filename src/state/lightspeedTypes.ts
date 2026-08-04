/**
 * Context passed when opening Lightspeed from an in-page access point.
 * New entry points should call `openWithContext` only; do not duplicate panel state.
 */
export type LightspeedLaunchContext = {
  /** Short label, e.g. "Pod: my-app-1" */
  title: string
  /** Optional human-readable lines */
  summary?: string
  /** Stable id for the access point, e.g. `overview-getting-started` */
  source?: string
  /** Pre-fills the composer; user may edit before send */
  suggestedPrompt?: string
  /** When true, the panel immediately submits suggestedPrompt as the first message on open */
  autoSubmit?: boolean
  /** Pre-seeded assistant message when opening (e.g. RCA revision flow) */
  initialAssistantMessage?: string
  /**
   * 'fullscreen' — omnibar submit without page context (covers the full console area)
   * 'side'       — masthead icon / in-context actions (right panel; console remains visible behind)
   * Defaults to 'side' when omitted from openWithContext; open() always uses 'fullscreen'.
   */
  displayMode?: 'fullscreen' | 'side'
}

export type LightspeedDisplayMode = 'fullscreen' | 'side'

export type LightspeedUiValue = {
  isOpen: boolean
  displayMode: LightspeedDisplayMode
  activeContext: LightspeedLaunchContext | null
  /** Bumps on each `open` / `openWithContext` so the overlay can reset local chat state for a new session */
  sessionKey: number
  open: () => void
  openWithContext: (ctx: LightspeedLaunchContext) => void
  close: () => void
  setDisplayMode: (mode: LightspeedDisplayMode) => void
  clearContext: () => void
}
