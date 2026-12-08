import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternal } from "@/lib/content";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Internal links use next/link; external ones open in a new tab and say so to screen readers. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (!isExternal(href)) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
