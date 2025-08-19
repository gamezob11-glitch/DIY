import React, { useState, useEffect } from "react";
import Navbar from "../Component/Navbar";
// import ProductList from "../components/ProductList"; // เดิมชื่อ Restaurant
import { fetchProducts } from "../service/api"; // เดิม RestaurantService
import { useAuthContext } from "../context/AuthContext";

export default function Home() {
  const [products, setProducts] = useState(null); // null = กำลังโหลด
  const [error, setError] = useState("");
  const { user, loading } = useAuthContext?.() || {
    user: null,
    loading: false,
  };
  const isLoggedIn = !!user;

  const loadProducts = async () => {
    setError("");
    try {
      const data = await fetchProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("❌ Error fetching products:", err);
      setError("ไม่สามารถโหลดข้อมูลสินค้าได้");
      setProducts([]);
    }
  };

  useEffect(() => {
    // ไม่ต้องรอ login ก็โหลดสินค้าได้
    if (!loading) loadProducts();
  }, [loading]);

  // กำลังโหลดสถานะ auth (ถ้ามีใช้)
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg" />
          <p>กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      {/* Hero */}
      <section className="bg-gradient-to-b from-base-100 to-base-200">
        <div className="container mx-auto px-4 py-10 text-center">
          <h1 className="text-4xl font-bold mb-2">DIYShop</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            อุปกรณ์งานประดิษฐ์และศิลปะสำหรับทุกไอเดีย —
            เริ่มทำโปรเจกต์ถัดไปของคุณได้เลย!
          </p>
          <div className="mt-6 space-x-3">
            <a href="/shop" className="btn btn-primary">
              ไปที่ร้าน
            </a>
            {!isLoggedIn ? (
              <>
                <a href="/login" className="btn btn-outline">
                  เข้าสู่ระบบ
                </a>
                <a href="/register" className="btn btn-outline btn-secondary">
                  สมัครสมาชิก
                </a>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* สินค้า */}
      <div className="container mx-auto px-4 py-8">
        {products === null && (
          <div className="text-center py-8">
            <span className="loading loading-spinner loading-lg" />
            <p>กำลังโหลดสินค้า...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-error mb-4">
            <span>{error}</span>
          </div>
        )}

        {products !== null && !error && (
          <ProductList products={products} onRefresh={loadProducts} />
        )}
      </div>
    </div>
  );
}
