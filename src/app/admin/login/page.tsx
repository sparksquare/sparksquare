import Link from "next/link";
import { businessConfig } from "@/lib/business-config";

export default function AdminLoginPage() {
  return (
    <main className="admin-access-notice">
      <p className="eyebrow">{businessConfig.displayName}</p>
      <h1>Administrator sign-in is not configured.</h1>
      <p>The previous sample dashboard has been removed. No administrator session or role verification is available, so settings and customer records are not exposed here.</p>
      <p>Contact <a href={`mailto:${businessConfig.supportEmail}`}>{businessConfig.supportEmail}</a> to arrange secure administrator setup.</p>
      <Link className="button green" href="/">RETURN TO STORE</Link>
    </main>
  );
}
