import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { screens } from "@/lib/screens";

export default function HubPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 md:grid-cols-[220px_1fr]">
      <nav aria-label="Screens" className="tile order-last h-fit md:order-first">
        <Link href="/" className="font-semibold">AI Agent OS</Link>
        <ul className="mt-4 grid grid-cols-2 gap-1 text-sm md:grid-cols-1">
          {screens.map((name) => (
            <li key={name} className={name === "Hub" ? "font-semibold" : "muted"} aria-current={name === "Hub" ? "page" : undefined}>
              {name}{name === "Hub" ? "" : " (soon)"}
            </li>
          ))}
        </ul>
      </nav>
      <main className="min-w-0">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Ask anything</h1>
          <ThemeToggle />
        </div>
        <section className="tile mt-6">
          <label htmlFor="ask" className="sr-only">Your question</label>
          <textarea id="ask" rows={4} disabled placeholder="What do you need done?" className="w-full resize-none rounded-xl border border-[var(--line)] bg-transparent p-3" />
          <button type="button" disabled className="btn btn-primary mt-3">Ask</button>
          <p className="waiting mt-3">No AI is plugged in yet. Next: we build sign in, then keys.</p>
        </section>
      </main>
    </div>
  );
}
