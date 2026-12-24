export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-5 px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Starter template</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Build faster with Next.js + NestJS.</h1>
      <p className="max-w-2xl text-lg text-neutral-600">
        Your monorepo is ready for shared packages, PostgreSQL, Prisma, Redis and reusable UI.
      </p>
      <div className="flex flex-wrap gap-3 text-sm">
        {["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker"].map((item) =>
          <span key={item} className="rounded-full border px-3 py-1">{item}</span>
        )}
      </div>
    </main>
  );
}
