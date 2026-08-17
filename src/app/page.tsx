import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,60,30,0.85),transparent_32%),radial-gradient(circle_at_80%_25%,rgba(30,80,255,0.85),transparent_35%),radial-gradient(circle_at_70%_70%,rgba(0,220,210,0.65),transparent_35%)]" />

      <div className="absolute left-1/2 top-[45%] h-72 w-72 -translate-x-1/2 rounded-[45%] bg-indigo-950/80 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col px-6 pb-10 pt-12 sm:px-10">
        <div className="flex justify-center">
          <BrandLogo className="text-8xl" />
        </div>

        <div className="mx-auto mt-auto w-full max-w-3xl text-center">
          <p className="text-lg font-semibold uppercase tracking-wide sm:text-2xl">
            An app only for
          </p>

          <h1 className="mt-2 text-4xl font-bold uppercase leading-none sm:text-6xl">
            Extroverts
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-xl">
            <span className="text-red-400">Warning:</span> Entering may lead
            to spontaneous dancing and unsolicited high-fives!
          </p>

          <Link href="/terms" className="mt-10 block">
            <Button>Continue</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}