import { useContext } from 'react'
import { LightspeedUiContext } from './lightspeedUiContextDefinition'
import type { LightspeedUiValue } from './lightspeedTypes'

export const useLightspeedUi = (): LightspeedUiValue => {
  const ctx = useContext(LightspeedUiContext)
  if (!ctx) {
    throw new Error('useLightspeedUi must be used within LightspeedUiProvider')
  }
  return ctx
}

export type { LightspeedLaunchContext, LightspeedDisplayMode } from './lightspeedTypes'
