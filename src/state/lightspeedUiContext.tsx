import { useCallback, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import type { LightspeedDisplayMode, LightspeedLaunchContext } from './lightspeedTypes'
import { LightspeedUiContext } from './lightspeedUiContextDefinition'

export const LightspeedUiProvider = ({ children }: PropsWithChildren) => {
  const [isOpen, setIsOpen] = useState(false)
  const [displayMode, setDisplayModeState] = useState<LightspeedDisplayMode>('fullscreen')
  const [activeContext, setActiveContext] = useState<LightspeedLaunchContext | null>(null)
  const [sessionKey, setSessionKey] = useState(0)

  const open = useCallback(() => {
    setActiveContext(null)
    setDisplayModeState('fullscreen')
    setSessionKey((k) => k + 1)
    setIsOpen(true)
  }, [])

  const openWithContext = useCallback((ctx: LightspeedLaunchContext) => {
    setActiveContext(ctx)
    setDisplayModeState(ctx.displayMode ?? 'side')
    setSessionKey((k) => k + 1)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    setActiveContext(null)
  }, [])

  const setDisplayMode = useCallback((mode: LightspeedDisplayMode) => {
    setDisplayModeState(mode)
  }, [])

  const clearContext = useCallback(() => {
    setActiveContext(null)
  }, [])

  const value = useMemo(
    () => ({
      isOpen,
      displayMode,
      activeContext,
      sessionKey,
      open,
      openWithContext,
      close,
      setDisplayMode,
      clearContext,
    }),
    [isOpen, displayMode, activeContext, sessionKey, open, openWithContext, close, setDisplayMode, clearContext],
  )

  return <LightspeedUiContext.Provider value={value}>{children}</LightspeedUiContext.Provider>
}
