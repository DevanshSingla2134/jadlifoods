import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { PageHero } from "@/components/shared/PageHero";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} | ${product.categoryLabel}`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={product.categoryLabel}
        title={product.name}
        description={product.shortDescription}
        breadcrumb={[
          { label: "Products", href: "/products" },
          { label: product.categoryLabel, href: `/products?category=${product.category}` },
          { label: product.name },
        ]}
        image={product.image}
      />
      <ProductDetailClient product={product} relatedProducts={related} />
    </>
  );
}
