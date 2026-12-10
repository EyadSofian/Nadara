"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export function FaqList({ items, headingLevel = "h3" }: { items: { q: string; a: string }[]; headingLevel?: "h2" | "h3" }) {
  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-line overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line">
      {items.map((it, i) => (
        <Accordion.Item key={i} value={`q${i}`}>
          <Accordion.Header asChild>
            {headingLevel === "h2" ? (
              <h2>
                <Trigger q={it.q} />
              </h2>
            ) : (
              <h3>
                <Trigger q={it.q} />
              </h3>
            )}
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden px-6 text-muted data-[state=closed]:hidden">
            <p className="pb-5">{it.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

function Trigger({ q }: { q: string }) {
  return (
    <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-start font-semibold text-plum hover:bg-blush/60">
      {q}
      <ChevronDown className="size-5 shrink-0 text-pink-600 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
    </Accordion.Trigger>
  );
}
