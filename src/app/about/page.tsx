import type { Metadata } from "next";
import Image from "next/image";
import { PublicHeader } from "../../components/public-header";
import { LanguageSelector } from "../../components/language-selector";
import { PublicFooter } from "../../components/public-footer";
import { AuthTransitionLink } from "../../components/auth-transition-link";
import { ArrowRight, Globe2, ShieldCheck, UsersRound } from "lucide-react";

export const metadata: Metadata = {
  title: "About Our Credit Union",
  description: "Discover North Fountain Trust Credit Union's member-first approach to secure, accessible, and thoughtful digital banking.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About North Fountain Trust Credit Union", description: "Confidence, access, and progress through member-focused banking.", url: "/about", images: ["/member/amazing_designs-outdoor-living-area-10517292.jpg"] },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <PublicHeader />
      <section className="bg-bank-900 px-5 py-24 text-center text-white sm:px-8 sm:py-32">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d8b45b]">
          About North Fountain Trust Credit Union
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-5xl font-normal leading-tight sm:text-6xl">
          Banking built around confidence, access, and progress.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60">
          North Fountain Trust Credit Union combines thoughtful service with
          secure digital tools to help individuals and businesses manage money
          clearly wherever they are.
        </p>
      </section>
      <section className="mx-auto grid max-w-[1100px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
        <div className="relative min-h-[280px] overflow-hidden rounded-2xl sm:min-h-[380px]">
          <Image
            src="/member/amazing_designs-outdoor-living-area-10517292.jpg"
            alt="A welcoming outdoor living space beside a modern home"
            fill
            quality={80}
            sizes="(min-width:1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-bank-600">
            Built around real lives
          </p>
          <h2 className="mt-4 text-4xl leading-tight text-[#0b1f3a] sm:text-5xl">
            Supporting the future you are building.
          </h2>
          <p className="mt-5 text-sm leading-7 text-neutral-600">
            Financial needs change over time. We bring personal guidance and
            secure digital access together to help individuals and businesses
            make progress at their own pace.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1100px] gap-6 px-5 py-24 sm:px-8 md:grid-cols-3">
        {[
          [
            ShieldCheck,
            "Security first",
            "Protection is considered at every stage of the customer experience.",
          ],
          [
            Globe2,
            "Global outlook",
            "Banking tools designed for customers and businesses across borders.",
          ],
          [
            UsersRound,
            "Human support",
            "Clear guidance from people who understand real financial needs.",
          ],
        ].map(([Icon, title, copy]) => (
          <article
            className="rounded-xl border border-[#e4e7ec] bg-white p-8 shadow-[0_12px_35px_rgba(7,24,44,.07)]"
            key={String(title)}
          >
            <Icon className="text-[#b58e35]" />
            <h2 className="mt-7 text-2xl">{String(title)}</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              {String(copy)}
            </p>
          </article>
        ))}
      </section>
      <section className="bg-[#f7f9fc] px-5 py-20 text-center">
        <h2 className="text-4xl">Ready to bank differently?</h2>
        <AuthTransitionLink
          href="/register"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#d8b45b] px-5 py-3 text-sm font-semibold text-[#07182c] hover:bg-[#e7cc88] disabled:cursor-not-allowed disabled:opacity-50 mt-7"
        >
          Open an account <ArrowRight size={16} />
        </AuthTransitionLink>
      </section>
      <PublicFooter />
      <LanguageSelector />
    </main>
  );
}
