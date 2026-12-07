"use client";

import { useState, type FormEvent } from "react";
import { Info, Loader2, MapPin } from "lucide-react";
import { support } from "@/config/site";
import { SectionLink } from "@/components/layout/SectionLink";
import { cn } from "@/lib/cn";

type State = "idle" | "loading" | "pending" | "opened";

/** PIN-code service check. Never displays invented locations. */
export function ServiceCentreLookup() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<State>("idle");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^\d{6}$/.test(pin)) {
      setError("Please enter a 6-digit PIN code");
      setState("idle");
      return;
    }
    setError(null);
    setState("loading");
    window.setTimeout(() => {
      if (support.serviceLocatorUrl) {
        window.open(`${support.serviceLocatorUrl}${encodeURIComponent(pin)}`, "_blank", "noopener,noreferrer");
        setState("opened");
      } else {
        setState("pending");
      }
    }, 500);
  }

  return (
    <div className="rounded-[6px] border border-line-light bg-white p-6 sm:p-10">
      <div className="flex items-center gap-3">
        <MapPin aria-hidden className="h-5 w-5 text-burgundy" />
        <h3 className="type-h3 text-burgundy">Check service support near you</h3>
      </div>
      <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <label htmlFor="pin" className="block text-sm font-bold">PIN code</label>
          <input
            id="pin"
            name="pin"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            value={pin}
            onChange={(e) => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); if (error) setError(null); }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "pin-error" : "pin-hint"}
            placeholder="e.g. 110001"
            className={cn("mt-2 block min-h-[52px] w-full rounded-[4px] border bg-cream px-4 text-lg tracking-[0.2em] tabular-nums placeholder:tracking-normal placeholder:text-charcoal-muted", error ? "border-burgundy ring-1 ring-burgundy" : "border-line-light")}
          />
          {error ? (
            <p id="pin-error" role="alert" className="mt-2 text-sm font-bold text-burgundy">{error}</p>
          ) : (
            <p id="pin-hint" className="mt-2 text-sm text-charcoal-muted">Digits only, exactly 6.</p>
          )}
        </div>
        <button type="submit" disabled={state === "loading"} className="cta-text mt-0 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[4px] bg-burgundy px-6 text-white hover:bg-burgundy-700 disabled:opacity-60 sm:mt-7">
          {state === "loading" ? <Loader2 aria-hidden className="h-4 w-4 [animation:spin-slow_900ms_linear_infinite]" /> : null}
          {state === "loading" ? "Checking…" : "Check service support"}
        </button>
      </form>
      <div aria-live="polite">
        {state === "pending" ? (
          <div className="anim-fade-up mt-6 flex gap-3 rounded-[6px] bg-blush/60 p-5">
            <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
            <p>
              The service-centre locator will be connected at launch. Until then, please use the support contact details in the{" "}
              <SectionLink to="support" className="font-bold text-burgundy underline underline-offset-4">Support section</SectionLink>.
            </p>
          </div>
        ) : null}
        {state === "opened" ? <p className="anim-fade-up mt-6 text-charcoal-muted">The service-centre locator has opened in a new tab.</p> : null}
      </div>
    </div>
  );
}
