import { useLightspeedPrototype } from '../../state/lightspeedPrototypeContext'
import { ChatbotRobotIcon } from './ChatbotRobotIcon'
import { LightspeedMark } from './LightspeedMark'

type Props = {
  size?: number
  className?: string
}

/** Assistant avatar in the chat panel — product mark or RHDS robot (prototype toggle). */
export const LightspeedAssistantAvatar = ({ size = 24, className }: Props) => {
  const { assistantAvatar } = useLightspeedPrototype()

  if (assistantAvatar === 'robot') {
    return <ChatbotRobotIcon size={size} className={className} />
  }

  return <LightspeedMark size={size} className={className} />
}
