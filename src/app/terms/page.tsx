import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: "The terms that apply when you buy from Zydane.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms & conditions" intro="These terms apply when you buy from this website. Please read them before you order.">
      <section>
        <h2>Our contract with you</h2>
        <ul>
          <li>Your order is an offer to buy. Our contract starts when we email you an order confirmation.</li>
          <li>We may decline an order, for example if an item is unavailable, a price is clearly wrong or we suspect fraud. If we do, we refund anything you have paid.</li>
          <li>Please check your delivery address before paying. We can&apos;t guarantee changes after an order has shipped.</li>
        </ul>
      </section>
      <section>
        <h2>Prices and payment</h2>
        <ul>
          <li>Prices are in pounds sterling (UK) or US dollars (US), depending on where you shop, and include any VAT or sales tax that applies.</li>
          <li>Delivery is free on every order.</li>
          <li>Payment is taken when you order, through Stripe or PayPal. We do not store your card details.</li>
          <li>Products shown as &ldquo;Coming soon&rdquo; cannot be bought yet.</li>
        </ul>
      </section>
      <section>
        <h2>Delivery</h2>
        <p>
          We deliver to the UK and the US only. Estimated delivery times are on each product page and in our{" "}
          <Link href="/returns">shipping &amp; returns</Link> page. Risk of damage or loss passes to you when the order is
          delivered.
        </p>
      </section>
      <section>
        <h2>Returns and your rights</h2>
        <p>
          You can return most items within 30 days under our <Link href="/returns">returns policy</Link>. This does not affect
          your legal rights. If you are in the UK, you also have a statutory right to cancel most distance purchases within 14
          days of receiving them, and rights under the Consumer Rights Act 2015 if goods are faulty, misdescribed or not of
          satisfactory quality.
        </p>
      </section>
      <section>
        <h2>Product information and safety</h2>
        <p>
          We describe products as accurately as we can. Colours may vary slightly on screen. Follow the safety guidance and age
          recommendations on each product page and its packaging, and supervise children with kits. Wellness products are not
          medical devices and are not a substitute for medical advice.
        </p>
      </section>
      <section>
        <h2>Our responsibility</h2>
        <p>
          We are responsible for losses you suffer that are a foreseeable result of our breaking these terms or being negligent.
          We are not responsible for losses that could not be foreseen, or for business losses. Nothing in these terms limits
          liability for death or personal injury caused by negligence, for fraud, or for anything else the law does not allow us
          to limit.
        </p>
      </section>
      <section>
        <h2>Website use</h2>
        <p>
          The content on this site, including text, photos and design, belongs to us or our licensors. Please don&apos;t copy it
          for commercial use without asking.
        </p>
      </section>
      <section>
        <h2>Complaints and disputes</h2>
        <p>
          If something goes wrong, email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> and we will do our best
          to put it right. These terms are governed by the laws of England and Wales, and the courts of England and Wales can
          settle any dispute. If you live in Scotland or Northern Ireland, you may also bring a claim in your local courts.
        </p>
      </section>
    </LegalPage>
  );
}
