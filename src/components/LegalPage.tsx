import type { ReactNode } from "react";
import { company, legalUpdated, site } from "@/lib/site";

/** Shared layout for the Privacy, Terms and Returns pages. */
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="container-x py-16 lg:py-24">
      <p className="eyebrow">Last updated {legalUpdated}</p>
      <h1 className="display mt-4 text-5xl sm:text-6xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-ink-soft">{intro}</p>
      <div className="mt-12 max-w-2xl space-y-10 text-[15px] leading-relaxed text-ink-soft [&_a]:text-ink [&_a]:underline [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-ink [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-3">
        {children}
        <section>
          <h2>Who we are</h2>
          <p>
            {company.legalName}, trading as {site.name}.
            {company.number && <> Registered company number {company.number}.</>}
            {company.registeredOffice && <> Registered office: {company.registeredOffice}.</>}
            {company.vatNumber && <> VAT number {company.vatNumber}.</>}
          </p>
          <p>
            Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or call{" "}
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
