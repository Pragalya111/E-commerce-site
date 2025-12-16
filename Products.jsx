import React from "react";
import { products } from "../utils/api";
import ProductCard from "./ProductCard";

export default function Products() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}
