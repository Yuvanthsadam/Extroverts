import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";

export default function SuccessPage() {
  return (
    <main className="min-h-[100svh] bg-brand-black">
      <div className="mx-auto flex min-h-[100svh] w-full max-w-[900px] flex-col px-6 pb-8 pt-10 sm:px-10 sm:pt-12 lg:px-14">
        <BrandLogo className="text-6xl sm:text-7xl" />

        <section className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border-2 border-state-success">
            <span className="text-4xl text-state-success">
              ✓
            </span>
          </div>

          <h1 className="text-4xl font-bold sm:text-5xl">
            You&apos;re in!
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-text-muted sm:text-lg">
            Your profile has been created successfully.
            Get ready to find your people and bring the
            good vibes.
          </p>
        </section>

        <Link href="/" className="block">
          <Button>Continue</Button>
        </Link>
      </div>
    </main>
  );
}