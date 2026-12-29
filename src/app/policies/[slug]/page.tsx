import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PolicyDocument } from "@/components/policy-document";
import { policyDefinitions } from "@/lib/policy-content";
export const metadata: Metadata = { title: "Customer Policies | Spark Square Farms" };
export function generateStaticParams() { return Object.keys(policyDefinitions).map((slug) => ({ slug })); }
export default function PolicyPage({ params }: { params:Promise<{slug:string}> }) {
  return <Suspense fallback={<main className="policy-document"><section className="page-hero policy-hero"><p className="eyebrow light">Spark Square Farms</p><h1>Loading policy…</h1></section></main>}><ResolvedPolicy params={params}/></Suspense>;
}
async function ResolvedPolicy({ params }: { params:Promise<{slug:string}> }) {
  const {slug}=await params;
  const policy=policyDefinitions[slug]; if(!policy) notFound();
  return <PolicyDocument policy={policy} />;
}
