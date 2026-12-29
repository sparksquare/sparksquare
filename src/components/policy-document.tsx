import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { businessConfig } from "@/lib/business-config";

export type PolicySection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type PolicyDefinition = {
  title: string;
  introduction: string;
  crossLink?: { label: string; href: string };
  sections: PolicySection[];
};

export function PolicyDocument({ policy }: { policy: PolicyDefinition }) {
  return (
    <>
      <SiteHeader />
      <main id="top" className="policy-document">
        <section className="page-hero policy-hero">
          <p className="eyebrow light">{businessConfig.displayName} · Customer Information</p>
          <h1>{policy.title}</h1>
          <p>{policy.introduction}</p>
        </section>
        <div className="policy-meta">
          <span>Last updated: {businessConfig.effectiveDate}</span>
          <span className="policy-approval">Legally reviewed and approved.</span>
        </div>
        <div className="policy-layout">
          <nav className="policy-toc" aria-label={`${policy.title} table of contents`}>
            <h2>On this page</h2>
            <ol>
              {policy.sections.map((section) => (
                <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
              ))}
            </ol>
          </nav>
          <article className="policy-article">
            {policy.sections.map((section) => (
              <section id={section.id} className="policy-section" key={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}
            {policy.crossLink && <p className="policy-crosslink">Related policy: <Link href={policy.crossLink.href}>{policy.crossLink.label}</Link></p>}
            <section className="policy-contact">
              <h2>Contact Spark Square Farms</h2>
              <p>For questions about this policy or a specific order, contact us using the details below.</p>
              <address>
                {businessConfig.displayName}<br />
                {businessConfig.location}<br />
                Email: <a href={`mailto:${businessConfig.supportEmail}`}>{businessConfig.supportEmail}</a><br />
              </address>
            </section>
            <a className="policy-back-top" href="#top">Back to top ↑</a>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
