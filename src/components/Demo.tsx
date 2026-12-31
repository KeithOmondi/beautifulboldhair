import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { DEMO } from "../lib/demo";

/** The strip at the very top of every demo page: says what is real, and links the two halves of the system. */
export function DemoBar() {
  const { pathname } = useLocation();
  if (!DEMO) return null;
  const staff = pathname.startsWith("/app") || pathname.startsWith("/login");
  return (
    <div className="relative z-[35] flex min-h-10 items-center justify-center gap-x-3 bg-brand-100 px-4 py-2 text-center text-xs text-brand-900 sm:text-sm">
      <p>
        <strong>Demo.</strong> <span className="hidden sm:inline">Sample data that resets every night. Other visitors can see what you type, so please don't enter real details.</span>
        <span className="sm:hidden">Please don't enter real details.</span>
      </p>
      <Link to={staff ? "/" : "/login"} className="shrink-0 font-semibold underline underline-offset-2">{staff ? "See the client website" : "See the staff side"}</Link>
    </div>
  );
}

/** A short explanation next to something that is simulated. Renders nothing on the real site. */
export function DemoNote({ children }: { children: ReactNode }) {
  if (!DEMO) return null;
  return (
    <p className="mt-4 flex items-start gap-2 rounded-lg bg-brand-50 px-3 py-2 text-left text-sm text-brand-900">
      <FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
