import Link from "next/link";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Button } from "@/components/ui/Button";

export default function TermsPage() {
  return (
    <AuthLayout>
      <section className="flex flex-1 flex-col pt-24 sm:pt-28 lg:pt-32">
        <div className="max-w-3xl">
          <p className="text-[26px] font-bold uppercase leading-[1.45] tracking-[-0.02em] sm:text-[34px] sm:leading-[1.45] lg:text-[38px]">
            BY USING THIS APP, YOU&apos;RE
            <br />
            AGREEING TO KEEP THINGS FUN,
            <br />
            SAFE, AND RESPECTFUL... AND
            <br />
            ALSO AGREEING TO OUR TERMS
            <br />
            AND CONDITIONS. POLITENESS
            <br />
            IS A MUST—TREAT OTHERS HOW
            <br />
            YOU&apos;D WANT TO BE TREATED.
            <br />
            EVERYONE HERE IS LOOKING FOR
            <br />
            REASONS TO{" "}
            <span className="text-brand-purple">PARTY</span>, SO BRING
            <br />
            YOUR BEST VIBE AND EXPECT
            <br />
            THE SAME FROM OTHERS. LET&apos;S
            <br />
            PARTY RESPONSIBLY AND MAKE
            <br />
            EVERY EXPERIENCE A GREAT
            <br />
            ONE!
          </p>
        </div>

        <div className="mt-auto pt-16">
          <p className="mb-4 text-base text-text-muted sm:text-lg">
            To proceed, accept{" "}
            <span className="text-text-secondary">
              Terms and Conditions
            </span>
          </p>

          <Link href="/signup" className="block">
            <Button>Accept</Button>
          </Link>
        </div>
      </section>
    </AuthLayout>
  );
}