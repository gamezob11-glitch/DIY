// src/pages/Shop.jsx
import React, { useEffect, useState } from "react";
// import ProductList from "../components/ProductList";
import { fetchProducts } from "../service/api";

export default function Shop() {
  const [products, setProducts] = useState(null); // null = โหลดอยู่

  const load = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };

  useEffect(() => {
    load();
  }, []);

  return <ProductList products={products} onRefresh={load} />;
}
