import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `Refund and Cancellation Policy of ${COMPANY.name}. Understand our refund process for payment services.`,
};

export default function RefundPage() {
  return (
    <section className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-6">
          Legal
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">Refund & Cancellation Policy</h1>
        <p className="text-sm text-white/40 mb-12">Last updated: March 2026</p>

        <div className="space-y-8">
          <Section title="1. Overview">
            <p>
              This Refund and Cancellation Policy outlines the terms under which {COMPANY.shortName} processes
              refunds and cancellations for its payment and billing services.
            </p>
          </Section>

          <Section title="2. FASTag Services">
            <ul>
              <li>FASTag recharge amounts are non-refundable once credited to the FASTag account</li>
              <li>In case of failed recharges where the amount is debited but not credited, a full refund will be processed within 5-7 business days</li>
              <li>FASTag issuance fees are non-refundable</li>
            </ul>
          </Section>

          <Section title="3. Digital Payment Services">
            <ul>
              <li>Failed transactions where the amount is debited will be automatically reversed within 3-5 business days</li>
              <li>For successful transactions, refunds are subject to the merchant&apos;s refund policy</li>
              <li>Platform service charges are non-refundable for completed transactions</li>
            </ul>
          </Section>

          <Section title="4. Bill Payments">
            <ul>
              <li>Bill payments once processed and confirmed by the biller are non-refundable</li>
              <li>In case of duplicate payments, the refund will be initiated within 7-10 business days upon verification</li>
              <li>Convenience fees charged for bill payments are non-refundable</li>
            </ul>
          </Section>

          <Section title="5. Cancellation">
            <p>
              Subscription or recurring service cancellations must be requested at least 7 days
              before the next billing cycle. Cancellation requests can be submitted via email to{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-secondary hover:underline">
                {COMPANY.email}
              </a>{" "}
              or by contacting our support team.
            </p>
          </Section>

          <Section title="6. Refund Process">
            <ul>
              <li>Refund requests should be submitted within 30 days of the transaction</li>
              <li>Refunds are processed to the original payment method</li>
              <li>Processing time: 5-10 business days from approval</li>
              <li>You will receive an email confirmation once the refund is processed</li>
            </ul>
          </Section>

          <Section title="7. How to Request a Refund">
            <p>To request a refund, please provide:</p>
            <ul>
              <li>Transaction ID or reference number</li>
              <li>Date of transaction</li>
              <li>Amount and reason for refund</li>
              <li>Registered email address or phone number</li>
            </ul>
            <p className="mt-3">
              Submit your request to{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-secondary hover:underline">
                {COMPANY.email}
              </a>{" "}
              or call{" "}
              <a href={`tel:${COMPANY.phoneRaw}`} className="text-secondary hover:underline">
                {COMPANY.phone}
              </a>
              .
            </p>
          </Section>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="text-white/60 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:text-white/60">
        {children}
      </div>
    </div>
  );
}
