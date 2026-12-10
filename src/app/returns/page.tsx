import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { fulfilment, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & returns",
  description: "Free delivery on every order, delivery times, and our 30-day returns policy.",
  alternates: { canonical: "/returns" },
};

export default function Returns() {
  return (
    <LegalPage
      title="Shipping & returns"
      intro="Delivery is free on every order, and you have 30 days to send an item back if it isn't right."
    >
      <section>
        <h2>Delivery</h2>
        <ul>
          <li>Delivery is <strong>free on every order</strong>, with no minimum spend.</li>
          <li>We deliver to the United Kingdom and the United States. The prices you see match the country you shop from, and the delivery address must be in that country.</li>
          <li>
            <strong>{fulfilment.house.label} products:</strong> {fulfilment.house.shipping.toLowerCase()}. {fulfilment.house.delivery}.
          </li>
          <li>
            <strong>{fulfilment.curated.label} products</strong> come from our partner makers and suppliers:{" "}
            {fulfilment.curated.shipping.toLowerCase()}. {fulfilment.curated.delivery}. Each product page shows which kind it is.
          </li>
          <li>Some products, such as the Face &amp; Neck Massage Set, are sold in the UK only.</li>
          <li>Delivery times are estimates, not guarantees. If your order is late, contact us and we will chase it.</li>
        </ul>
      </section>
      <section>
        <h2>30-day returns</h2>
        <p>
          Changed your mind? You can return most items within 30 days of delivery for a full refund of the item price.
          This is on top of your legal rights, which are not affected.
        </p>
        <ul>
          <li>Items must be unused, in their original packaging and in a resalable condition.</li>
          <li>For safety and hygiene, we cannot accept returns of opened items that have been in contact with the skin or mouth, or opened kits where contents have been used (for example mixed or filled potion bottles), unless they are faulty.</li>
          <li>If an item is faulty, damaged or not as described, we pay the return postage and refund you in full. If you simply changed your mind, you pay the return postage.</li>
        </ul>
      </section>
      <section>
        <h2>How to return something</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> with your order number and the reason. A photo helps if the item is damaged.</li>
          <li>We reply with the return address and instructions. Please don&apos;t send anything back before we confirm.</li>
          <li>Post the item with proof of postage and keep the receipt.</li>
        </ol>
        <p>
          We refund to your original payment method within 14 days of receiving the item (or of you sending proof that you posted it).
          Your bank may take a few more days to show it.
        </p>
      </section>
      <section>
        <h2>Damaged, faulty or wrong item</h2>
        <p>
          Tell us as soon as you can and within 30 days of delivery, and we will replace it or refund you. You also have legal
          rights under the Consumer Rights Act 2015 if goods are faulty or not as described.
        </p>
      </section>
      <section>
        <h2>Cancelling an order</h2>
        <p>
          To cancel before your order ships, email us straight away. If it has already shipped, treat it as a return once it
          arrives.
        </p>
      </section>
    </LegalPage>
  );
}
