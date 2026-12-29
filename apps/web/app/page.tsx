import Button from "../components/button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 py-16">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-600">
          Component preview
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          Next.js Button Component
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          A reusable button with a primary and secondary variant for simple UI work.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button type="button">Primary action</Button>
          <Button type="button" variant="secondary">
            Secondary action
          </Button>
        </div>
      </section>
    </main>
  );
}
