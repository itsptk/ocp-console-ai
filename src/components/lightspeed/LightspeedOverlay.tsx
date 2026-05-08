import { useCallback, useEffect, useRef, useState } from 'react'
import type { LightspeedLaunchContext } from '../../state/lightspeedTypes'
import { useLightspeedUi } from '../../state/useLightspeedUi'
import { LightspeedPanel, type LightspeedChatMessage } from './LightspeedPanel'
import './lightspeed.css'

const cannedReply = (userText: string, title?: string, source?: string): string => {
  const bits = [
    'This is a static demo (no cluster, no LLM).',
    title ? `You opened Lightspeed with context: ${title}.` : null,
    source ? `Access point: ${source}.` : null,
    userText ? `Your message was: "${userText.slice(0, 200)}${userText.length > 200 ? '…' : ''}"` : null,
  ].filter(Boolean)
  return bits.join(' ')
}

type SessionProps = {
  activeContext: LightspeedLaunchContext | null
  displayMode: 'fullscreen' | 'side'
  onToggleDisplayMode: () => void
  clearContext: () => void
  onClose: () => void
}

/** Owns chat state for one Lightspeed session; parent remounts via `key={sessionKey}` when starting a new session. */
function LightspeedPanelSession({
  activeContext,
  displayMode,
  onToggleDisplayMode,
  clearContext,
  onClose,
}: SessionProps) {
  const autoSubmitText =
    activeContext?.autoSubmit && activeContext.suggestedPrompt ? activeContext.suggestedPrompt : null

  const [messages, setMessages] = useState<LightspeedChatMessage[]>(() => {
    if (!autoSubmitText) return []
    return [{ id: `u-${crypto.randomUUID()}`, role: 'user', text: autoSubmitText }]
  })
  const [draft, setDraft] = useState(() => (autoSubmitText ? '' : (activeContext?.suggestedPrompt ?? '')))
  const [isTyping, setIsTyping] = useState(() => autoSubmitText !== null)
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* Fire the canned reply once if we auto-submitted on mount */
  useEffect(() => {
    if (!autoSubmitText) return
    const text = autoSubmitText
    const ctx = activeContext
    typingTimer.current = setTimeout(() => {
      typingTimer.current = null
      setMessages((m) => [
        ...m,
        {
          id: `a-${crypto.randomUUID()}`,
          role: 'assistant',
          text: cannedReply(text, ctx?.title, ctx?.source),
        },
      ])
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
      if (!text || isTyping) return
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
        const assistantMsg: LightspeedChatMessage = {
          id: `a-${crypto.randomUUID()}`,
          role: 'assistant',
          text: cannedReply(text, activeContext?.title, activeContext?.source),
        }
        setMessages((m) => [...m, assistantMsg])
        setIsTyping(false)
      }, 650)
    },
    [isTyping, activeContext],
  )

  const onSend = useCallback(() => {
    sendText(draft.trim())
  }, [draft, sendText])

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
      onToggleDisplayMode={onToggleDisplayMode}
      onClose={handleClose}
      activeContext={activeContext}
      onDismissContext={clearContext}
      messages={messages}
      isTyping={isTyping}
      draft={draft}
      onDraftChange={setDraft}
      onSend={onSend}
    />
  )
}

export const LightspeedOverlay = () => {
  const {
    isOpen,
    displayMode,
    activeContext,
    sessionKey,
    close,
    setDisplayMode,
    clearContext,
  } = useLightspeedUi()

  const toggleDisplayMode = () =>
    setDisplayMode(displayMode === 'fullscreen' ? 'side' : 'fullscreen')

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
          onToggleDisplayMode={toggleDisplayMode}
          clearContext={clearContext}
          onClose={close}
        />
      ) : null}
    </div>
  )
}
