import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy of ${COMPANY.name}. Learn how we collect, use, and protect your personal information.`,
};

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-xs font-semibold text-secondary uppercase tracking-wider mb-6">
          Legal
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">Privacy Policy</h1>
        <p className="text-sm text-white/40 mb-12">Last updated: March 2026</p>

        <div className="prose-custom space-y-8">
          <Section title="1. Introduction">
            <p>
              {COMPANY.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting
              your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
              your information when you use our website ({COMPANY.domain}) and our payment services.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>We may collect the following types of information:</p>
            <ul>
              <li>Personal identification information (name, email address, phone number, business details)</li>
              <li>Financial information necessary for payment processing (bank account details, UPI IDs)</li>
              <li>Transaction data related to your use of our services</li>
              <li>Technical data such as IP address, browser type, and device information</li>
              <li>Usage data about how you interact with our platform</li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use the collected information for:</p>
            <ul>
              <li>Processing payments and transactions as requested</li>
              <li>Providing, maintaining, and improving our services</li>
              <li>Communicating with you about your account and transactions</li>
              <li>Complying with legal and regulatory requirements</li>
              <li>Fraud prevention and security monitoring</li>
              <li>Sending service-related notifications and updates</li>
            </ul>
          </Section>

          <Section title="4. Data Security">
            <p>
              We implement industry-standard security measures including 256-bit encryption,
              secure data storage, and access controls to protect your personal and financial
              information. All data transmission is encrypted using SSL/TLS protocols.
            </p>
          </Section>

          <Section title="5. Data Sharing">
            <p>
              We do not sell your personal information. We may share data with trusted partners
              only as necessary to provide our services, including payment processors, banks,
              and regulatory authorities as required by law.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data (subject to regulatory requirements)</li>
              <li>Opt out of marketing communications</li>
              <li>Lodge a complaint with relevant data protection authorities</li>
            </ul>
          </Section>

          <Section title="7. Cookies">
            <p>
              Our website uses cookies to enhance your browsing experience, analyse traffic,
              and for security purposes. You can control cookie settings through your browser preferences.
            </p>
          </Section>

          <Section title="8. Contact Us">
            <p>
              If you have any questions about this Privacy Policy, please contact us at:{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-secondary hover:underline">
                {COMPANY.email}
              </a>{" "}
              or call us at{" "}
              <a href={`tel:${COMPANY.phoneRaw}`} className="text-secondary hover:underline">
                {COMPANY.phone}
              </a>
              .
            </p>
            <p className="mt-2">
              Registered Address: {COMPANY.headquarters.full}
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
