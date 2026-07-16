import { SiGithub, SiItchdotio, SiLinkedin } from "react-icons/si";

const ICONS = {
  GitHub: SiGithub,
  LinkedIn: SiLinkedin,
  "itch.io": SiItchdotio,
};

export default function ProfileIcon({ label, className = "" }) {
  const Icon = ICONS[label];
  if (!Icon) return null;

  return <Icon aria-hidden="true" className={className} focusable="false" />;
}
