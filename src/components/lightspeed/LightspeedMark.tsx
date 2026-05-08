type Props = {
  size?: number
  className?: string
}

/** Exact OpenShift Lightspeed icon asset (decorative; parent supplies visible name). */
export const LightspeedMark = ({ size = 24, className }: Props) => (
  <img
    className={className}
    src={`${import.meta.env.BASE_URL}openshift-lightspeed-icon.png`}
    alt=""
    aria-hidden
    width={size}
    height={size}
    style={{ display: 'block' }}
  />
)
