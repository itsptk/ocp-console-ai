export type LightspeedAccessPointVariant = 'omnibar' | 'icon-tray'

export type LightspeedInstallState = 'not-installed' | 'not-configured' | 'ready'

/** Popover = floating overlay; side-panel = pushes console; docked = flush right, no push */
export type LightspeedPanelLayout = 'popover' | 'side-panel' | 'docked'

/** RHDS robot vs OpenShift Lightspeed product mark in the assistant UI */
export type LightspeedAssistantAvatarVariant = 'product-mark' | 'robot'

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
}
