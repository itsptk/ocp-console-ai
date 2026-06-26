import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import type {
  LightspeedAccessPointVariant,
  LightspeedAssistantAvatarVariant,
  LightspeedInstallState,
  LightspeedPanelLayout,
  LightspeedPrototypeValue,
} from './lightspeedPrototypeTypes'

const STORAGE_KEY = 'summit-act1-ls-prototype'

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

const LightspeedPrototypeContext = createContext<LightspeedPrototypeValue | null>(null)

export const LightspeedPrototypeProvider = ({ children }: PropsWithChildren) => {
  const saved = loadSettings()

  const [accessPointVariant, setAccessPointVariantState] = useState<LightspeedAccessPointVariant>(
    saved.accessPointVariant ?? 'omnibar',
  )
  const [installState, setInstallStateState] = useState<LightspeedInstallState>(
    saved.installState ?? 'ready',
  )
  const [panelLayout, setPanelLayoutState] = useState<LightspeedPanelLayout>(
    saved.panelLayout ?? 'side-panel',
  )
  const [assistantAvatar, setAssistantAvatarState] = useState<LightspeedAssistantAvatarVariant>(
    saved.assistantAvatar ?? 'product-mark',
  )

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ accessPointVariant, installState, panelLayout, assistantAvatar }),
    )
  }, [accessPointVariant, installState, panelLayout, assistantAvatar])

  const setAccessPointVariant = useCallback((variant: LightspeedAccessPointVariant) => {
    setAccessPointVariantState(variant)
  }, [])

  const setInstallState = useCallback((state: LightspeedInstallState) => {
    setInstallStateState(state)
  }, [])

  const setPanelLayout = useCallback((layout: LightspeedPanelLayout) => {
    setPanelLayoutState(layout)
  }, [])

  const setAssistantAvatar = useCallback((avatar: LightspeedAssistantAvatarVariant) => {
    setAssistantAvatarState(avatar)
  }, [])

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
