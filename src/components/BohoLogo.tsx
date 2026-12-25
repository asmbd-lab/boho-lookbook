interface BohoLogoProps {
  className?: string;
}

const BOHO_LOGO_SRC = '/assets/boho-logo-light.png';

/**
 * Displays the official light rounded boho™ wordmark rendered from the user's
 * supplied logo artwork as a tightly cropped transparent-alpha white PNG.
 */
export function BohoLogo({ className = '' }: BohoLogoProps) {
  return (
    <img
      src={BOHO_LOGO_SRC}
      alt="boho™"
      referrerPolicy="no-referrer"
      className={`select-none object-contain ${className}`}
    />
  );
}
