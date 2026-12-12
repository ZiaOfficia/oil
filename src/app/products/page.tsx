import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryCTA, PageHead } from "@/components/ui";
import { ProductAccordion } from "@/components/ProductAccordion";
import { Photo } from "@/components/ui";
import { productCategories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products & trading",
  description: "Oilfield equipment and spare parts, oilfield chemicals, water treatment chemicals, general industrial products and import and export.",
  alternates: { canonical: "/products" },
};

export default function Products() {
  return (
    <>
      <section className="wrap py-12 md:py-16">
        <PageHead
          eyebrow="Products & trading"
          lines={["Equipment, chemicals", "and general goods"]}
          lead="Five product categories, sourced to your specification and delivered with full documentation."
        />
      </section>

      <section className="wrap grid gap-12 pb-24 md:grid-cols-12">
        <div className="md:col-span-7">
          <ProductAccordion categories={productCategories} />
        </div>
        <aside className="md:col-span-4 md:col-start-9">
          <Photo k="valve" className="aspect-[4/5]" sizes="(max-width: 768px) 100vw, 33vw" />
          <p className="mt-6 text-[15px] text-muted">
            Can&apos;t see the item you need? We source beyond this list.{" "}
            <Link href="/contact" className="font-medium text-ink link-draw">
              Send us the part number
            </Link>
            .
          </p>
        </aside>
      </section>

      <EnquiryCTA title="Send a part list or spec sheet. We quote within one working day." />
    </>
  );
}
