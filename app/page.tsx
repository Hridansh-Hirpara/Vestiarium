import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#fff7ed_0%,_#f8fafc_40%,_#eef2ff_100%)] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-500">Vestiarium</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Your wardrobe, fragrance, and hair routine in one smart profile.
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Build a personalized AI styling assistant that understands your style, weather,
              budget, and everyday occasions.
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm sm:min-w-[260px]">
            <p className="text-sm font-medium text-slate-500">Setup</p>
            <p className="mt-2 text-3xl font-semibold">4 steps</p>
            <p className="mt-2 text-sm text-slate-600">Personal info, wardrobe, hair, and final dashboard.</p>
            <Link
              href="/onboarding"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              Start onboarding
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
