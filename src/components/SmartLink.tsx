import Link from "next/link";
import { isLive } from "@/lib/site";

type Props = React.ComponentProps<typeof Link> & {
  href: string;
  /** What to render while the target page is not published: plain text (default) or nothing. */
  whenHidden?: "text" | "hide";
};

/** A Link that only links when its target page is listed in `livePages` (src/lib/site.ts). */
export function SmartLink({ href, whenHidden = "text", children, className, ...rest }: Props) {
  if (isLive(href)) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  if (whenHidden === "hide") return null;
  return <span className={className}>{children}</span>;
}
