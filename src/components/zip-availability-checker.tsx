"use client";

import { useState } from "react";
import { TextField } from "@/components/form-controls";

type AvailabilityResult = {
  available: boolean;
  message: string;
};

export function ZipAvailabilityChecker() {
  const [message, setMessage] = useState("");
  const [checking, setChecking] = useState(false);

  async function checkAvailability(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const zip = new FormData(form).get("zip");
    if (typeof zip !== "string") return;

    setChecking(true);
    setMessage("");
    try {
      const response = await fetch(`/api/delivery-availability?zip=${encodeURIComponent(zip)}`);
      const result = await response.json() as AvailabilityResult;
      if (!response.ok) throw new Error(result.message || "Unable to check delivery availability.");
      setMessage(result.message);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to check delivery availability.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <section className="zip-checker" aria-labelledby="zip-checker-title">
      <div>
        <p className="eyebrow">CHECK DELIVERY AVAILABILITY</p>
        <h2 id="zip-checker-title">Check your ZIP code</h2>
        <p>Online delivery zones and fees have not been configured. We will not promise a delivery date or price online.</p>
      </div>
      <form onSubmit={checkAvailability}>
        <TextField
          id="delivery-zip"
          label="ZIP Code"
          name="zip"
          inputMode="numeric"
          autoComplete="postal-code"
          pattern="[0-9]{5}(-[0-9]{4})?"
          placeholder="Enter your ZIP code"
          required
        />
        <button className="button green" type="submit" disabled={checking}>
          {checking ? "CHECKING…" : "CHECK"}
        </button>
      </form>
      {message && <p className="zip-checker-result" role="status" aria-live="polite">{message}</p>}
    </section>
  );
}
