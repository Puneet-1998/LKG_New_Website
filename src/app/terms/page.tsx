import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${COMPANY.name}. Read our terms and conditions for using our payment and billing services.`,
};

export default function TermsPage() {
  return (
    <section className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-6">
          Legal
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">Terms of Service</h1>
        <p className="text-sm text-white/40 mb-12">Last updated: March 2026</p>

        <div className="space-y-8">
          <Section title="1. Acceptance of Terms">
            <p>
              By accessing or using the services provided by {COMPANY.name} (CIN: {COMPANY.cin}),
              you agree to be bound by these Terms of Service. If you do not agree to these terms,
              please do not use our services.
            </p>
          </Section>

          <Section title="2. Services">
            <p>
              LKG Infosolutions provides digital payment and billing services including but not
              limited to FASTag billing, digital payment processing, QR code payments, bill
              payment and recharges, card payment solutions, and business payout solutions.
            </p>
          </Section>

          <Section title="3. Eligibility">
            <p>
              Our services are available to registered businesses and individuals who are at least
              18 years of age and legally capable of entering into binding contracts under Indian law.
            </p>
          </Section>

          <Section title="4. Account Responsibility">
            <p>
              You are responsible for maintaining the confidentiality of your account credentials
              and for all activities that occur under your account. You must notify us immediately
              of any unauthorised use of your account.
            </p>
          </Section>

          <Section title="5. Payment Terms">
            <ul>
              <li>All fees and charges will be communicated clearly before service activation</li>
              <li>Payments are processed in Indian Rupees (INR)</li>
              <li>Transaction fees are deducted as per the agreed rate card</li>
              <li>Settlement timelines vary by service type and are communicated during onboarding</li>
            </ul>
          </Section>

          <Section title="6. Prohibited Activities">
            <p>You agree not to use our services for:</p>
            <ul>
              <li>Any illegal, fraudulent, or unauthorised purpose</li>
              <li>Money laundering or terrorist financing</li>
              <li>Transactions that violate RBI guidelines or applicable laws</li>
              <li>Any activity that could damage, disable, or impair our services</li>
            </ul>
          </Section>

          <Section title="7. Limitation of Liability">
            <p>
              LKG Infosolutions shall not be liable for any indirect, incidental, special, or
              consequential damages arising out of or in connection with the use of our services,
              including but not limited to loss of profits, data, or business opportunities.
            </p>
          </Section>

          <Section title="8. Governing Law">
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India.
              Any disputes shall be subject to the exclusive jurisdiction of the courts in
              Sri Ganganagar, Rajasthan.
            </p>
          </Section>

          <Section title="9. Contact">
            <p>
              For questions about these Terms, contact us at{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-secondary hover:underline">
                {COMPANY.email}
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
