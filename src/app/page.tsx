import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const points = [
  { title: "One box for every job", text: "Ask once. The app picks an AI and tells you why." },
  { title: "One shared Brain", text: "Say it once. Each AI reads it before it starts." },
  { title: "You say yes first", text: "Nothing is sent, posted or paid for without you." },
];

export default function FrontPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-6">
      <header className="flex items-center justify-between gap-3">
        <strong>AI Agent OS</strong>
        <ThemeToggle />
      </header>
      <section className="py-16">
        <h1 className="text-3xl font-bold sm:text-5xl">Your AIs, one home</h1>
        <p className="muted mt-4 max-w-xl text-lg">A private app for members. We are still building it.</p>
        <Link href="/signin" className="btn btn-primary mt-8">Go to sign in</Link>
      </section>
      <section className="grid gap-4 sm:grid-cols-3" aria-label="What it will do">
        {points.map((p) => (
          <article key={p.title} className="tile">
            <h2 className="font-semibold">{p.title}</h2>
            <p className="muted mt-2">{p.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
