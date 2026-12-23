import { Icon, type IconName } from "./icon";

type Props = { href?: string; label: string; icon: IconName; primary?: boolean };

/** A button for a link that may not exist yet. An empty href shows "Coming soon" and can't be clicked. */
export function LinkButton({ href, label, icon, primary }: Props) {
  if (!href) return <span className="btn btn-off"><Icon name={icon} />{label}: Coming soon</span>;
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`btn ${primary ? "btn-main" : ""}`}
      {...(external && { target: "_blank", rel: "noreferrer" })}
    >
      <Icon name={icon} />
      {label}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
