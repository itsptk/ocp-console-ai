type Props = {
  size?: number
  className?: string
}

/** rh-ui-icon-ai-chatbot — Brand Portal large transparent asset (400×400). */
export const ChatbotRobotIcon = ({ size = 24, className }: Props) => (
  <img
    className={className}
    src={`${import.meta.env.BASE_URL}rh-ui-icon-ai-chatbot.png`}
    alt=""
    aria-hidden
    width={size}
    height={size}
    style={{ display: 'block' }}
  />
)
