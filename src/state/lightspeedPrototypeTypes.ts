export type LightspeedAccessPointVariant = 'omnibar' | 'icon-tray' | 'corner-fab'

export type LightspeedInstallState = 'not-installed' | 'not-configured' | 'ready'

/** Popover = floating overlay; side-panel = pushes console; docked = flush right, no push */
export type LightspeedPanelLayout = 'popover' | 'side-panel' | 'docked'

/** RHDS robot vs OpenShift Lightspeed product mark in the assistant UI */
export type LightspeedAssistantAvatarVariant = 'product-mark' | 'robot'

/**
 * Usability-study presets driven by `?study=` (hides prototype controls).
 * - omnibar / toggle — proposed masthead access points
 * - existing — current OLS corner FAB + popover
 */
export type LightspeedStudyMode = 'omnibar' | 'toggle' | 'existing'

export type LightspeedStudyPreset = {
  accessPointVariant: LightspeedAccessPointVariant
  installState: LightspeedInstallState
  panelLayout: LightspeedPanelLayout
  assistantAvatar: LightspeedAssistantAvatarVariant
}

export const STUDY_PRESETS: Record<LightspeedStudyMode, LightspeedStudyPreset> = {
  omnibar: {
    accessPointVariant: 'omnibar',
    installState: 'ready',
    panelLayout: 'side-panel',
    assistantAvatar: 'robot',
  },
  toggle: {
    accessPointVariant: 'icon-tray',
    installState: 'ready',
    panelLayout: 'side-panel',
    assistantAvatar: 'robot',
  },
  existing: {
    accessPointVariant: 'corner-fab',
    installState: 'ready',
    panelLayout: 'popover',
    assistantAvatar: 'product-mark',
  },
}

export type LightspeedPrototypeSettings = {
  accessPointVariant: LightspeedAccessPointVariant
  installState: LightspeedInstallState
  panelLayout: LightspeedPanelLayout
  assistantAvatar: LightspeedAssistantAvatarVariant
}

export type LightspeedPrototypeValue = LightspeedPrototypeSettings & {
  setAccessPointVariant: (variant: LightspeedAccessPointVariant) => void
  setInstallState: (state: LightspeedInstallState) => void
  setPanelLayout: (layout: LightspeedPanelLayout) => void
  setAssistantAvatar: (avatar: LightspeedAssistantAvatarVariant) => void
  /** Masthead access point visible (installed or configured path) */
  showMastheadAccess: boolean
  /** Inline AI (diagnosis, Learn with AI, row actions) */
  inlineAiEnabled: boolean
  /** User can chat with Lightspeed */
  chatEnabled: boolean
  /**
   * When set via `?study=omnibar|toggle|existing` at load, locks the matching preset
   * and hides PrototypeControls. Absent query param → controls visible.
   */
  studyMode: LightspeedStudyMode | null
}
