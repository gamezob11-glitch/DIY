import React from "react";
import Card from "./Card"; // คือ Product Card เวอร์ชัน DIYShop ด้านก่อนหน้า

// props:
// products: [{id, title, price, image, category, material, tags}]
// onRefresh?: fn (เรียกหลังลบสำเร็จ ถ้าใช้ในหลังบ้าน)
export default function ProductList({ products = [], onRefresh }) {
  const handleDelete = (deletedId) => {
    // สำหรับหลังบ้าน: ให้พาเรนเดอร์ใหม่
    if (onRefresh) onRefresh(deletedId);
  };

  const isLoading = products === null;

  return (
    <div className="min-h-screen py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {isLoading ? (
          <div className="text-center text-gray-400 col-span-full">
            กำลังโหลดสินค้า...
          </div>
        ) : products.length > 0 ? (
          products.map((p) => (
            <Card
              key={p.id}
              id={p.id}
              title={p.title}
              price={p.price}
              image={p.image}
              category={p.category}
              material={p.material}
              tags={p.tags}
              onDelete={handleDelete} // แสดงปุ่ม Delete เฉพาะตอนที่ส่งฟังก์ชันนี้มา
            />
          ))
        ) : (
          <div className="text-center text-gray-500 col-span-full">
            <p className="text-lg">ไม่พบสินค้า</p>
            <p className="text-sm mt-1">ลองปรับตัวกรองหรือเพิ่มสินค้าใหม่</p>
          </div>
        )}
      </div>
    </div>
  );
}
