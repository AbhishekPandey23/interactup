import { ViewTransition, type ReactNode } from "react";

// Re-mounted on every navigation, so each page fades and rises in while the old one fades out
// (browser View Transitions; browsers without support just swap pages). Styles in globals.css.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
