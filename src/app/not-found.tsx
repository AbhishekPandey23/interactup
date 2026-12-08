import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <div aria-hidden className="flex gap-2 font-mono text-3xl font-bold">
        <span className="grid h-16 w-14 -rotate-6 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">4</span>
        <span className="grid h-16 w-14 place-items-center rounded-xl bg-foreground text-background shadow-sm">0</span>
        <span className="grid h-16 w-14 rotate-6 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">4</span>
      </div>
      <p className="label-mono mt-8 text-muted-foreground">Page not found</p>
      <h1 className="mt-3 text-5xl leading-[0.95] text-balance sm:text-7xl">
        This page took the stage and{" "}
        <span className="inline-block rounded-full bg-violet px-[0.2em] pb-[0.05em] text-violet-foreground">froze</span>.
      </h1>
      <p className="mt-5 text-lg text-muted-foreground">
        The link may be old, or the page has moved. Everything from the old site now lives somewhere on this one.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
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
