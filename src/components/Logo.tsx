import { branding } from "../content";

type Props = {
  /** Nav size is compact; footer is larger; share is unused on-page */
  variant?: "nav" | "footer";
  className?: string;
};

export default function Logo({ variant = "nav", className = "" }: Props) {
  return (
    <img
      src={branding.logoSrc}
      alt={branding.logoAlt}
      className={`logo logo--${variant} ${className}`.trim()}
      width={variant === "nav" ? 120 : 200}
      height={variant === "nav" ? 44 : 88}
      decoding="async"
    />
  );
}