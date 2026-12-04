import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function SignInPage() {
  return (
    <main className="mx-auto max-w-md px-5 py-6">
      <header className="flex items-center justify-between gap-3">
        <Link href="/" className="font-semibold">AI Agent OS</Link>
        <ThemeToggle />
      </header>
      <section className="tile mt-16">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="waiting mt-2">Sign in is not built yet.</p>
        <label className="mt-5 block text-sm font-medium" htmlFor="email">Your Skool email</label>
        <input id="email" type="email" disabled placeholder="sam@example.test" className="mt-2 w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2" />
        <button type="button" disabled className="btn btn-primary mt-4 w-full">Email me a code</button>
        <Link href="/hub" className="btn mt-3 w-full">Look at the empty app</Link>
      </section>
    </main>
  );
}
