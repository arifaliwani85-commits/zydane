import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What personal information Zydane collects, why, and your rights.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" intro="We collect only what we need to take your order and deliver it. We never sell your information.">
      <section>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Order details:</strong> your name, email, phone number (if given), delivery address and what you ordered.</li>
          <li><strong>Payment:</strong> you pay on Stripe&apos;s or PayPal&apos;s secure pages. We never see or store your full card number.</li>
          <li><strong>Messages:</strong> anything you send us by email or phone.</li>
          <li><strong>Technical data:</strong> basic server logs such as IP address and browser type, used for security and to detect your country so we show the right prices.</li>
        </ul>
      </section>
      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To take payment, process and deliver your order, and handle returns (contract).</li>
          <li>To send order confirmations and delivery updates (contract).</li>
          <li>To answer your questions (legitimate interests).</li>
          <li>To prevent fraud and keep the site secure (legitimate interests).</li>
          <li>To keep tax and accounting records (legal obligation).</li>
        </ul>
      </section>
      <section>
        <h2>Who we share it with</h2>
        <p>Only the people who need it to complete your order:</p>
        <ul>
          <li><strong>Stripe</strong> and <strong>PayPal</strong>, to process your payment.</li>
          <li><strong>Our suppliers and couriers</strong>, who receive your name, delivery address and, where the courier needs it, phone number, so they can deliver. For Curated Finds this includes our dropshipping partners, who may be outside the UK.</li>
          <li><strong>Our website host and order-management systems</strong>, which store the data for us.</li>
          <li>Authorities, if the law requires it.</li>
        </ul>
        <p>Where data is sent outside the UK, we rely on safeguards such as approved contract terms or adequacy decisions.</p>
      </section>
      <section>
        <h2>Cookies and local storage</h2>
        <p>
          We use only what the site needs to work: a cookie that remembers whether you are shopping in the UK or US, and your
          browser&apos;s storage to remember what is in your bag. We do not use advertising or analytics trackers. Stripe and
          PayPal may set their own cookies on their payment pages.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>Order and accounting records are kept for 6 years, as UK tax law requires. Emails and messages are kept for as long as needed to deal with your query, then deleted.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          Under UK data protection law you can ask to see, correct, delete or restrict the use of your data, object to its use,
          or ask for a copy. Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> and we will reply within one
          month. If you are unhappy, you can complain to the Information Commissioner&apos;s Office at{" "}
          <a href="https://ico.org.uk" rel="noopener noreferrer">ico.org.uk</a>.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>If we change this policy we will update the date at the top of this page.</p>
      </section>
    </LegalPage>
  );
}
