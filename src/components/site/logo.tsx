import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <span className={cn("grid size-9 place-items-center overflow-hidden rounded-xl", inverted ? "bg-background" : "bg-card ring-1 ring-border")}>
        <Image src="/brand/logo.png" alt="" width={36} height={36} className="size-9 scale-125" priority />
      </span>
      <span className="font-heading text-xl font-bold tracking-tight">
        Interact<span className="text-primary">Up</span>
      </span>
    </Link>
  );
}
