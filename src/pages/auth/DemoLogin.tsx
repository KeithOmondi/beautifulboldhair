import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays, Crown, Scissors } from "lucide-react";
import { homeFor, useAuth } from "../../auth/AuthContext";
import { errorMessage } from "../../lib/api";
import { ErrorNote } from "../../components/ui";
import type { Role } from "../../lib/types";

const ROLES = [
  { role: "OWNER", icon: Crown, title: "Owner", text: "Income, payroll, team, shop and settings" },
  { role: "RECEPTIONIST", icon: CalendarDays, title: "Reception", text: "Calendar, clients, payments and orders" },
  { role: "WORKER", icon: Scissors, title: "Stylist", text: "Their own appointments only" },
] as const satisfies ReadonlyArray<{ role: Role; icon: typeof Crown; title: string; text: string }>;

/** Replaces the password form in the demo: pick a role and look around. */
export default function DemoLogin() {
  const { demoLogin } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState<Role | null>(null);
  const [error, setError] = useState("");

  const enter = async (role: (typeof ROLES)[number]["role"]) => {
    setError("");
    setBusy(role);
    try {
      const user = await demoLogin(role);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Could not open the demo. Please try again."));
      setBusy(null);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-xl">
      <h2 className="text-xl font-semibold text-ink">Who would you like to be?</h2>
      <p className="mt-1 mb-4 text-sm text-stone-600">No password needed. Each role sees only what it should.</p>
      {error && <div className="mb-4"><ErrorNote>{error}</ErrorNote></div>}
      <ul className="space-y-2">
        {ROLES.map(({ role, icon: Icon, title, text }) => (
          <li key={role}>
            <button type="button" disabled={busy !== null} onClick={() => void enter(role)} className="flex w-full items-center gap-3 rounded-xl border border-line px-4 py-3 text-left transition-colors hover:border-brand-400 hover:bg-brand-50 disabled:opacity-60">
              <Icon className="size-5 shrink-0 text-brand-700" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{title}</span>
                <span className="block text-sm text-stone-600">{busy === role ? "Opening…" : text}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-stone-400" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
