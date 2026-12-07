"use client";

import * as Acc from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

const STEPS = [
  { title: "Charge and switch on", body: "Charge your phone using the charger in the box, then press and hold the power button until the screen lights up." },
  { title: "Choose your language", body: "Pick the language you're most comfortable with. You can change it later in Settings." },
  { title: "Connect to a network or Wi-Fi", body: "Insert your SIM card, or choose a Wi-Fi network and enter its password so you can get online." },
  { title: "Sign in or create an account", body: "Sign in with an account you already have, or create a new one. Keep your password somewhere safe." },
  { title: "Install your favourite apps", body: "Open the app store on your phone, search for the apps you use, and tap install." },
  { title: "Explore and ask for help", body: "Take your time to explore. If you get stuck, ask someone you trust or check the support contacts on this page." },
];

/** Generic, non-device-specific setup steps. */
export function SupportGuide({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div id="getting-started">
      <H className="type-h3 text-burgundy">Getting started</H>
      <Acc.Root type="multiple" className="relative mt-6">
        <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-gold" />
        {STEPS.map((s, i) => (
          <Acc.Item key={s.title} value={String(i)} className="relative pl-14">
            <span aria-hidden className="numeral absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-cream text-base not-italic text-burgundy">{i + 1}</span>
            <Acc.Header asChild>
              <h4 className="font-sans text-base tracking-normal">
                <Acc.Trigger className="group flex min-h-[64px] w-full items-center justify-between gap-4 text-left text-lg font-bold hover:text-burgundy">
                  <span><span className="sr-only">Step {i + 1}: </span>{s.title}</span>
                  <Plus aria-hidden className="h-5 w-5 shrink-0 text-burgundy transition-transform duration-300 group-data-[state=open]:rotate-45" />
                </Acc.Trigger>
              </h4>
            </Acc.Header>
            <Acc.Content className="overflow-hidden data-[state=open]:anim-fade-up">
              <p className="pb-4 text-charcoal-muted">{s.body}</p>
            </Acc.Content>
          </Acc.Item>
        ))}
      </Acc.Root>
      <p className="mt-6 pl-14 text-sm text-charcoal-muted">Model-specific setup guides will be added at launch.</p>
    </div>
  );
}
