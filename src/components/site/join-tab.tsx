import Link from "next/link";
import { MessageCircle } from "lucide-react";

/** A small dark tab rising from the bottom edge of the screen, always one tap from joining. */
export function JoinTab() {
  return (
    <Link
      href="/join"
      aria-label="Join InteractUp"
      className="tab-scoop-bottom fixed right-6 bottom-0 z-30 grid h-14 w-16 place-items-center rounded-t-[1.5rem] bg-foreground text-background transition-[height] duration-300 outline-none hover:h-16 focus-visible:ring-3 focus-visible:ring-primary sm:right-8"
    >
      <MessageCircle className="size-6" aria-hidden />
    </Link>
  );
}
