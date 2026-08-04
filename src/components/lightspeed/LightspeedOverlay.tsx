import { useCallback, useEffect, useRef, useState } from 'react'
import type { LightspeedLaunchContext } from '../../state/lightspeedTypes'
import { useLightspeedPrototype } from '../../state/lightspeedPrototypeContext'
import type { LightspeedPanelLayout } from '../../state/lightspeedPrototypeTypes'
import { useLightspeedUi } from '../../state/useLightspeedUi'
import { buildAssistantReply, type LightspeedChatMessage } from './lightspeedChatTypes'
import { LightspeedPanel } from './LightspeedPanel'
import './lightspeed.css'

type SessionProps = {
  activeContext: LightspeedLaunchContext | null
  displayMode: 'fullscreen' | 'side'
  sidePanelLayout: LightspeedPanelLayout
  /** Existing OLS: popover sits above the corner FAB */
  cornerAnchored?: boolean
  onToggleDisplayMode: () => void
  onClose: () => void
}

function makeAssistantMessage(text: string, ctx: LightspeedLaunchContext | null): LightspeedChatMessage {
  const reply = buildAssistantReply(text, ctx)
  return {
    id: `a-${crypto.randomUUID()}`,
    role: 'assistant',
    text: reply.kind === 'plain' ? reply.text : 'Cluster memory usage summary',
    assistantReply: reply,
  }
}

/** Owns chat state for one Lightspeed session; parent remounts via `key={sessionKey}` when starting a new session. */
function LightspeedPanelSession({
  activeContext,
  displayMode,
  sidePanelLayout,
  cornerAnchored = false,
  onToggleDisplayMode,
  onClose,
}: SessionProps) {
  const { installState } = useLightspeedPrototype()

  const autoSubmitText =
    activeContext?.autoSubmit && activeContext.suggestedPrompt ? activeContext.suggestedPrompt : null

  const [messages, setMessages] = useState<LightspeedChatMessage[]>(() => {
    if (installState !== 'ready') return []
    if (autoSubmitText) {
      return [{ id: `u-${crypto.randomUUID()}`, role: 'user', text: autoSubmitText }]
    }
    if (activeContext?.initialAssistantMessage) {
      return [
        {
          id: `a-${crypto.randomUUID()}`,
          role: 'assistant',
          text: activeContext.initialAssistantMessage,
          assistantReply: { kind: 'plain', text: activeContext.initialAssistantMessage },
        },
      ]
    }
    return []
  })
  const [draft, setDraft] = useState(() =>
    autoSubmitText || installState !== 'ready' ? '' : (activeContext?.suggestedPrompt ?? ''),
  )
  const [isTyping, setIsTyping] = useState(() => autoSubmitText !== null && installState === 'ready')
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!autoSubmitText || installState !== 'ready') return
    const text = autoSubmitText
    const ctx = activeContext
    typingTimer.current = setTimeout(() => {
      typingTimer.current = null
      setMessages((m) => [...m, makeAssistantMessage(text, ctx)])
      setIsTyping(false)
    }, 650)
    return () => {
      if (typingTimer.current) {
        clearTimeout(typingTimer.current)
        typingTimer.current = null
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const sendText = useCallback(
    (text: string) => {
      if (!text || isTyping || installState !== 'ready') return
      const userMsg: LightspeedChatMessage = {
        id: `u-${crypto.randomUUID()}`,
        role: 'user',
        text,
      }
      setMessages((m) => [...m, userMsg])
      setDraft('')
      setIsTyping(true)
      typingTimer.current = setTimeout(() => {
        typingTimer.current = null
        setMessages((m) => [...m, makeAssistantMessage(text, activeContext)])
        setIsTyping(false)
      }, 650)
    },
    [isTyping, activeContext, installState],
  )

  const onSend = useCallback(() => {
    sendText(draft.trim())
  }, [draft, sendText])

  const onClearChat = useCallback(() => {
    if (typingTimer.current) {
      clearTimeout(typingTimer.current)
      typingTimer.current = null
    }
    setMessages([])
    setDraft('')
    setIsTyping(false)
  }, [])

  useEffect(
    () => () => {
      if (typingTimer.current) clearTimeout(typingTimer.current)
    },
    [],
  )

  const handleClose = useCallback(() => {
    if (typingTimer.current) {
      clearTimeout(typingTimer.current)
      typingTimer.current = null
    }
    onClose()
  }, [onClose])

  return (
    <LightspeedPanel
      displayMode={displayMode}
      installState={installState}
      sidePanelLayout={sidePanelLayout}
      cornerAnchored={cornerAnchored}
      onToggleDisplayMode={onToggleDisplayMode}
      onClose={handleClose}
      onClearChat={onClearChat}
      messages={messages}
      isTyping={isTyping}
      draft={draft}
      onDraftChange={setDraft}
      onSend={onSend}
    />
  )
}

export const LightspeedOverlay = () => {
  const { installState, panelLayout: globalPanelLayout, accessPointVariant } = useLightspeedPrototype()
  const { isOpen, displayMode, activeContext, sessionKey, close, setDisplayMode } = useLightspeedUi()

  useEffect(() => {
    if (installState === 'not-installed' && isOpen) close()
  }, [installState, isOpen, close])

  const sidePanelPushesContent =
    isOpen && displayMode === 'side' && globalPanelLayout === 'side-panel'

  useEffect(() => {
    document.body.classList.toggle('co-ls-side-panel-open', sidePanelPushesContent)
    return () => document.body.classList.remove('co-ls-side-panel-open')
  }, [sidePanelPushesContent])

  const toggleDisplayMode = () => setDisplayMode(displayMode === 'fullscreen' ? 'side' : 'fullscreen')

  return (
    <div className="co-ls-root">
      {isOpen && displayMode === 'fullscreen' && (
        <div className="co-ls-scrim" aria-hidden="true" onClick={close} />
      )}
      {isOpen ? (
        <LightspeedPanelSession
          key={sessionKey}
          activeContext={activeContext}
          displayMode={displayMode}
          sidePanelLayout={globalPanelLayout}
          cornerAnchored={accessPointVariant === 'corner-fab'}
          onToggleDisplayMode={toggleDisplayMode}
          onClose={close}
        />
      ) : null}
    </div>
  )
}
