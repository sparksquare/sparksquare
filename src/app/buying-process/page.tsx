import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const steps = [
  ["01", "Ask", "Contact the ranch about current cattle, goat, or beef availability."],
  ["02", "Confirm", "Confirm the product, price basis, documents, and any collection or delivery arrangements in writing."],
  ["03", "Review", "Review the agreed terms and verified payment instructions before proceeding."],
  ["04", "Arrange", "Coordinate the confirmed collection or delivery plan with the ranch."],
];

export default function BuyingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow light">Buying Process</p>
          <h1>From Enquiry to Confirmed Arrangements</h1>
        </section>
        <section className="process-section">
          <div className="process-grid">
            {steps.map(([number, title, copy]) => (
              <article className="process-card" key={number}>
                <span>{number}</span><h2>{title}</h2><p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="center-action"><Link className="button green" href="/contact">CONTACT THE RANCH</Link></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
