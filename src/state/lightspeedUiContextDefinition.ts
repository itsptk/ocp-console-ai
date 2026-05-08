import { createContext } from 'react'
import type { LightspeedUiValue } from './lightspeedTypes'

export const LightspeedUiContext = createContext<LightspeedUiValue | null>(null)
