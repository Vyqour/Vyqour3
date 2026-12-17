"use client";

import dynamic from "next/dynamic";
import type { Product } from "@/types";

const ProductShowroomCanvas = dynamic(() => import("./product-showroom-canvas"), {
  ssr: false,
  loading: () => <div className="product-showroom-loading">Preparing the VYQOUR showroom…</div>,
});

export function ProductShowroomExperience({ products }: { products: Product[] }) {
  return <ProductShowroomCanvas products={products} />;
}
