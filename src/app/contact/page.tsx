"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TextAreaField, TextField } from "@/components/form-controls";
import { businessConfig } from "@/lib/business-config";

type SplitFormsResponse = {
  success?: boolean;
  code?: string;
};

const splitFormsUrl = "https://splitforms.com/api/submit";
const accessKey = "d0ca99f6ac264c7a8440f976135fc1e3";

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);
  const sendingRef = useRef(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    const form = event.currentTarget;
    const body = new FormData(form);
    sendingRef.current = true;
    setSending(true);
    setStatusIsError(false);
    setStatus("Sending your message…");

    try {
      const response = await fetch(splitFormsUrl, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json() as SplitFormsResponse;

      if (response.ok && result.success === true) {
        form.reset();
        setStatus("SplitForms accepted your message. Email delivery is handled by SplitForms.");
      } else if (response.status === 429 && result.code === "quota_reached") {
        setStatusIsError(true);
        setStatus("The contact form has reached its monthly limit. Your message was not sent.");
      } else if (response.status === 429) {
        setStatusIsError(true);
        setStatus("The form is temporarily rate-limited. Your draft is still here; please try again later.");
      } else {
        setStatusIsError(true);
        setStatus("We could not confirm receipt. Your draft is still here; email the ranch before resending.");
      }
    } catch {
      setStatusIsError(true);
      setStatus("We could not confirm receipt. Your draft is still here; email the ranch before resending.");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero contact-hero">
          <Image src="/images/contact-ranch.jpg" alt="Representative image of a ranch pasture with cattle" fill priority sizes="100vw" />
          <div className="page-hero-shade" aria-hidden="true" />
          <p className="eyebrow light">Speak With Us</p>
          <h1>Contact Our Ranch</h1>
          <p>Ask about current availability, pricing, or fulfillment. Online ordering availability does not indicate that support is available at all hours.</p>
          <span className="hero-image-note">Representative image</span>
        </section>
        <section className="contact-section">
          <div className="contact-copy">
            <p className="eyebrow">Get in Touch</p>
            <h2>Send Spark Square Farms a Message.</h2>
            <p>Submissions are sent to SplitForms, which stores the message and handles its owner notification. The website does not send a duplicate notification email.</p>
            <div className="contact-details">
              <div><span>Location</span><strong>{businessConfig.location}</strong></div>
              <div><span>Email</span><a href={`mailto:${businessConfig.supportEmail}`}>{businessConfig.supportEmail}</a></div>
              <div><span>Status</span><strong>{businessConfig.openStatus}</strong></div>
            </div>
          </div>
          <form
            className="contact-form"
            action={splitFormsUrl}
            method="POST"
            onSubmit={submit}
            aria-busy={sending}
          >
            <input type="hidden" name="access_key" value={accessKey} />
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-honeypot" />
            <div className="form-row">
              <TextField label="Full Name" required name="name" autoComplete="name" />
              <TextField label="Email Address" required type="email" name="email" autoComplete="email" />
            </div>
            <div className="form-row">
              <TextField label="Phone Number" required type="tel" name="phone" autoComplete="tel" />
              <TextField label="Subject" required name="subject" />
            </div>
            <TextAreaField label="Message" required name="message" rows={5} />
            <button className="button green submit-button" type="submit" disabled={sending}>
              {sending ? "SENDING…" : "SUBMIT ENQUIRY"}
            </button>
            {status && (
              <p className={statusIsError ? "contact-status error" : "contact-status"} role={statusIsError ? "alert" : "status"} aria-live="polite">
                {status}
                {statusIsError && (
                  <> Contact the ranch at <a href={`mailto:${businessConfig.supportEmail}`}>{businessConfig.supportEmail}</a>.</>
                )}
              </p>
            )}
          </form>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
