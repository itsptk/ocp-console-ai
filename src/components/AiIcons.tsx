/**
 * AI-enabled UI icons following Red Hat design language guidance.
 *
 * Each icon pairs a standard action icon with the RH AI sparkle placed in the
 * upper-left corner, matching the rh-ui-icon-ai-* family described in the
 * "Design language: AI-enabled features" deck.
 *
 * Usage:
 *  - AiTroubleshootIcon  → buttons/actions that trigger AI-assisted troubleshooting
 *  - AiErrorIcon         → informational alerts where AI has identified a problem
 *
 * Per the guidance: always pair these icons with text like "…with AI" or "…by AI".
 */

type AiIconProps = {
  /** Rendered size in px; defaults to 1em so it scales with surrounding text. */
  size?: string | number
  className?: string
  'aria-hidden'?: boolean
}

/**
 * Four-pointed RH sparkle path, centered at (3.5, 3.5) within a 7×7 region.
 * Outer tips extend to radius 3.5; inner notches at radius ~1.1.
 */
const sparkleD = 'M3.5 0 L4.35 2.65 L7 3.5 L4.35 4.35 L3.5 7 L2.65 4.35 L0 3.5 L2.65 2.65 Z'

/**
 * rh-ui-icon-ai-troubleshoot
 * Wrench icon with AI sparkle in the upper-left.
 * Use on buttons that open an AI-powered troubleshooting experience.
 */
export const AiTroubleshootIcon = ({
  size = '1em',
  className,
  'aria-hidden': ariaHidden = true,
}: AiIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden={ariaHidden}
    className={className}
    focusable="false"
  >
    {/* AI sparkle — upper-left, 7×7 region */}
    <path d={sparkleD} />
    {/* Wrench — scaled to 18×18 starting at (5,5), wrench viewBox is 512×512 */}
    <g transform="translate(5 5) scale(0.03516)">
      <path d="M507.73 109.1c-2.24-9.03-13.54-12.09-20.12-5.51l-74.36 74.36-67.88-11.31-11.31-67.88
               74.36-74.36c6.62-6.62 3.43-17.9-5.66-20.16-47.38-11.74-99.55.91-136.58 37.93
               -39.64 39.64-50.55 97.1-34.05 147.2L18.74 402.76c-24.99 24.99-24.99 65.51 0 90.5
               24.99 24.99 65.51 24.99 90.5 0l213.21-213.21c50.12 16.71 107.47 5.68 147.37-34.22
               37.07-37.07 49.7-89.32 37.91-136.73zM64 472c-13.25 0-24-10.75-24-24
               0-13.26 10.75-24 24-24s24 10.74 24 24c0 13.25-10.75 24-24 24z" />
    </g>
  </svg>
)

/**
 * rh-ui-icon-ai-error
 * Exclamation-circle icon with AI sparkle in the upper-left.
 * Use on informational elements (alerts, cards) when AI has identified a problem.
 */
export const AiErrorIcon = ({
  size = '1em',
  className,
  'aria-hidden': ariaHidden = true,
}: AiIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden={ariaHidden}
    className={className}
    focusable="false"
  >
    {/* AI sparkle — upper-left, 7×7 region */}
    <path d={sparkleD} />
    {/* Exclamation-circle — scaled to 17×17 starting at (6,6), viewBox 512×512 */}
    <g transform="translate(6 6) scale(0.03320)">
      {/* Font Awesome exclamation-circle path */}
      <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448
               c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200z
               M232 168v80c0 13.3 10.7 24 24 24s24-10.7 24-24v-80c0-13.3-10.7-24-24-24s-24 10.7-24 24z
               M256 320c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32-14.3-32-32-32z" />
    </g>
  </svg>
)
