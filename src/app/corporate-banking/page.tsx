import type { Metadata } from "next";
import Image from "next/image";
import { PublicHeader } from "../../components/public-header";
import { LanguageSelector } from "../../components/language-selector";
import { PublicFooter } from "../../components/public-footer";
import { AuthTransitionLink } from "../../components/auth-transition-link";
import {
  ArrowRight,
  Building2,
  ChartPie,
  Globe2,
  HandCoins,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate and Business Banking",
  description: "Business accounts, payment tools, working-capital support, and cash-flow insights from North Fountain Trust Credit Union.",
  alternates: { canonical: "/corporate-banking" },
  openGraph: { title: "Corporate Banking | North Fountain Trust Credit Union", description: "Financial tools designed to help businesses operate clearly and grow responsibly.", url: "/corporate-banking", images: ["/member/campaign-creators-gMsnXqILjp4-unsplash.jpg"] },
};

export default function CorporateBankingPage() {
  const services = [
    [
      Building2,
      "Business accounts",
      "Flexible operating accounts with team access and clear controls.",
      "/member/balanced 2.jpg",
      "A business owner reviewing financial accounts on a laptop",
    ],
    [
      Globe2,
      "International payments",
      "Send and receive cross-border payments with transparent tracking.",
      "/member/jim-luo-lcSHNS9kFc8-unsplash.jpg",
      "People moving through a busy international shopping district",
    ],
    [
      HandCoins,
      "Working capital",
      "Financing options designed around responsible business growth.",
      "/member/growth property.jpg",
      "A property development model with financial planning documents",
    ],
    [
      ChartPie,
      "Cash-flow insights",
      "Reporting tools that make incoming and outgoing funds easier to understand.",
      "/member/zulfugar-karimov--nBClEqKKVM-unsplash.jpg",
      "A digital banking dashboard displayed on a screen",
    ],
  ] as const;
  return (
    <main className="min-h-screen bg-[#f7f9fc]">
      <PublicHeader />
      <section className="bg-bank-900 px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d8b45b]">
              Corporate Banking
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-normal leading-tight sm:text-6xl">
              Financial tools that move at the speed of your business.
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/60">
              Manage payments, working capital, team access, and international
              growth through one secure banking relationship.
            </p>
            <AuthTransitionLink
              href="/register"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#d8b45b] px-6 text-sm font-bold text-[#0b1f3a] hover:bg-[#e3c777]"
            >
              Open a business account <ArrowRight size={16} />
            </AuthTransitionLink>
          </div>
          <div className="relative min-h-[250px] overflow-hidden rounded-2xl border border-white/15 sm:min-h-[320px] lg:min-h-[380px]">
            <Image
              src="/member/campaign-creators-gMsnXqILjp4-unsplash.jpg"
              alt="A team sharing ideas around a business meeting table"
              fill
              priority
              quality={80}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/60 via-transparent to-transparent" />
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1100px] gap-5 px-5 py-24 sm:px-8 md:grid-cols-2">
        {services.map(([Icon, title, copy, image, alt]) => (
          <article
            className="overflow-hidden rounded-xl border border-[#e4e7ec] bg-white shadow-[0_12px_35px_rgba(7,24,44,.07)]"
            key={title}
          >
            <div className="relative h-48">
              <Image
                src={image}
                alt={alt}
                fill
                quality={80}
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <Icon className="text-[#b58e35]" />
              <h2 className="mt-7 text-2xl">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-500">{copy}</p>
            </div>
          </article>
        ))}
      </section>
      <PublicFooter />
      <LanguageSelector />
    </main>
  );
}
