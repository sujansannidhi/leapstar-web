import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { StarStroke } from "@/components/brand/StarStroke";
import { AuthForm } from "@/components/portal/AuthForm";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

export default function Page() {
  return (
    <main className="page-x pt-28 pb-24 md:pt-36">
      <div className="mx-auto grid max-w-[1100px] overflow-hidden rounded-lg bg-white shadow-md md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
        <div className="on-dark relative flex flex-col justify-between gap-10 overflow-hidden bg-navy-900 p-8 text-white md:p-12">
          <StarStroke className="pointer-events-none absolute -right-20 -bottom-24 w-[340px] text-white/[.07]" strokeWidth={28} />
          <Logo tone="white" size={44} />
          <div className="relative">
            <h1 className="display-l text-balance">Your seat in the room.</h1>
            <p className="body-l mt-5 max-w-[34ch] text-sky-100">Keep track of every session you attend and go back to the recording any time.</p>
          </div>
        </div>
        <div className="p-7 md:p-12">
          <h2 className="h2 mb-7">Create a student account</h2>
          <AuthForm mode="sign-up" />
        </div>
      </div>
    </main>
  );
}
