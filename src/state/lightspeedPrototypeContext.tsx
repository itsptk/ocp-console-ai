import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import type {
  LightspeedAccessPointVariant,
  LightspeedAssistantAvatarVariant,
  LightspeedInstallState,
  LightspeedPanelLayout,
  LightspeedPrototypeValue,
  LightspeedStudyMode,
} from './lightspeedPrototypeTypes'
import { STUDY_PRESETS } from './lightspeedPrototypeTypes'

const STORAGE_KEY = 'summit-act1-ls-prototype'
const STUDY_SESSION_KEY = 'summit-act1-ls-study'

type StoredSettings = {
  accessPointVariant?: LightspeedAccessPointVariant
  installState?: LightspeedInstallState
  panelLayout?: LightspeedPanelLayout
  assistantAvatar?: LightspeedAssistantAvatarVariant
}

const migratePanelLayout = (value: unknown): LightspeedPanelLayout | undefined => {
  if (value === 'overlay') return 'popover'
  if (value === 'push') return 'side-panel'
  if (value === 'popover' || value === 'side-panel' || value === 'docked') return value
  return undefined
}

const loadSettings = (): StoredSettings => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as StoredSettings & { panelLayout?: unknown }
    return {
      ...parsed,
      panelLayout: migratePanelLayout(parsed.panelLayout),
    }
  } catch {
    return {}
  }
}

const isStudyMode = (value: string | null): value is LightspeedStudyMode =>
  value === 'omnibar' || value === 'toggle' || value === 'existing'

/**
 * Study mode only when `?study=omnibar|toggle|existing` is on the URL at mount.
 * No query param → normal prototype with design variation controls.
 * In-app navigation keeps the lock via React state (provider stays mounted).
 */
const resolveStudyMode = (): LightspeedStudyMode | null => {
  try {
    // Clear legacy sticky study flag from earlier builds
    sessionStorage.removeItem(STUDY_SESSION_KEY)
    const fromUrl = new URLSearchParams(window.location.search).get('study')
    return isStudyMode(fromUrl) ? fromUrl : null
  } catch {
    return null
  }
}

const LightspeedPrototypeContext = createContext<LightspeedPrototypeValue | null>(null)

export const LightspeedPrototypeProvider = ({ children }: PropsWithChildren) => {
  const initialStudyMode = resolveStudyMode()
  const studyPreset = initialStudyMode ? STUDY_PRESETS[initialStudyMode] : null
  const saved = studyPreset ? {} : loadSettings()

  const [studyMode] = useState<LightspeedStudyMode | null>(initialStudyMode)

  const [accessPointVariant, setAccessPointVariantState] = useState<LightspeedAccessPointVariant>(
    studyPreset?.accessPointVariant ?? saved.accessPointVariant ?? 'omnibar',
  )
  const [installState, setInstallStateState] = useState<LightspeedInstallState>(
    studyPreset?.installState ?? saved.installState ?? 'ready',
  )
  const [panelLayout, setPanelLayoutState] = useState<LightspeedPanelLayout>(
    studyPreset?.panelLayout ?? saved.panelLayout ?? 'side-panel',
  )
  const [assistantAvatar, setAssistantAvatarState] = useState<LightspeedAssistantAvatarVariant>(
    studyPreset?.assistantAvatar ?? saved.assistantAvatar ?? 'robot',
  )

  useEffect(() => {
    if (studyMode) return
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ accessPointVariant, installState, panelLayout, assistantAvatar }),
    )
  }, [studyMode, accessPointVariant, installState, panelLayout, assistantAvatar])

  const setAccessPointVariant = useCallback(
    (variant: LightspeedAccessPointVariant) => {
      if (studyMode) return
      setAccessPointVariantState(variant)
    },
    [studyMode],
  )

  const setInstallState = useCallback(
    (state: LightspeedInstallState) => {
      if (studyMode) return
      setInstallStateState(state)
    },
    [studyMode],
  )

  const setPanelLayout = useCallback(
    (layout: LightspeedPanelLayout) => {
      if (studyMode) return
      setPanelLayoutState(layout)
    },
    [studyMode],
  )

  const setAssistantAvatar = useCallback(
    (avatar: LightspeedAssistantAvatarVariant) => {
      if (studyMode) return
      setAssistantAvatarState(avatar)
    },
    [studyMode],
  )

  const showMastheadAccess = installState !== 'not-installed'
  const inlineAiEnabled = installState === 'ready'
  const chatEnabled = installState === 'ready'

  const value = useMemo<LightspeedPrototypeValue>(
    () => ({
      accessPointVariant,
      installState,
      panelLayout,
      assistantAvatar,
      setAccessPointVariant,
      setInstallState,
      setPanelLayout,
      setAssistantAvatar,
      showMastheadAccess,
      inlineAiEnabled,
      chatEnabled,
      studyMode,
    }),
    [
      accessPointVariant,
      installState,
      panelLayout,
      assistantAvatar,
      setAccessPointVariant,
      setInstallState,
      setPanelLayout,
      setAssistantAvatar,
      showMastheadAccess,
      inlineAiEnabled,
      chatEnabled,
      studyMode,
    ],
  )

  return (
    <LightspeedPrototypeContext.Provider value={value}>{children}</LightspeedPrototypeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLightspeedPrototype = () => {
  const ctx = useContext(LightspeedPrototypeContext)
  if (!ctx) {
    throw new Error('useLightspeedPrototype must be used inside LightspeedPrototypeProvider')
  }
  return ctx
}
