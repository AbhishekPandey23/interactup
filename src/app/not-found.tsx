import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">This page took the stage and froze</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        The link may be old, or the page has moved. Everything from the old site now lives somewhere on this one.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Go to the home page
        </Link>
        <Link href="/join" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          See every form and link
        </Link>
      </div>
    </div>
  );
}
