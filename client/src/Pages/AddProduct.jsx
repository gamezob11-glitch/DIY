import React from "react";
import Navbar from "../Component/Navbar";
import Swal from "sweetalert2";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

export default function AddProduct() {
  const [product, setProduct] = React.useState({
    title: "",
    price: "",
    category: "",
    material: "",
    image: "",
    tags: "", // พิมพ์คอมมา , คั่นเช่น "handmade,beginner"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.title || !product.price || !product.image) {
      Swal.fire({ icon: "warning", title: "กรอกชื่อ ราคา และรูปภาพ ให้ครบ" });
      return;
    }

    const payload = {
      title: product.title.trim(),
      price: Number(product.price) || 0,
      category: product.category.trim() || undefined,
      material: product.material.trim() || undefined,
      image: product.image.trim(),
      tags: product.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "เพิ่มสินค้าเรียบร้อย",
          timer: 1200,
          showConfirmButton: false,
        });
        setProduct({
          title: "",
          price: "",
          category: "",
          material: "",
          image: "",
          tags: "",
        });
      } else {
        const err = await res.json().catch(() => ({}));
        Swal.fire({
          icon: "error",
          title: "เพิ่มสินค้าไม่สำเร็จ",
          text: err.message || res.statusText,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: String(error),
      });
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="flex flex-col items-center justify-center mt-10">
        <h1 className="text-4xl font-bold mb-6">Add Product</h1>

        <div className="card w-full max-w-md bg-base-100 shadow-xl">
          <figure className="px-10 pt-10">
            <img
              src={
                product.image ||
                "https://images.unsplash.com/photo-1510070009289-b5bc34383727?q=80&w=600&auto=format&fit=crop"
              }
              alt="Preview"
              className="rounded-xl w-40 h-40 object-cover"
            />
          </figure>

          <div className="card-body items-center text-responsive">
            <form
              className="w-full flex flex-col gap-4"
              onSubmit={handleSubmit}
            >
              <div>
                <label className="label">
                  <span className="label-text font-semibold">ชื่อสินค้า</span>
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="เช่น ชุดทำเทียนหอม"
                  className="input input-bordered w-full"
                  value={product.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">ราคา (บาท)</span>
                </label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="1"
                  placeholder="เช่น 350"
                  className="input input-bordered w-full"
                  value={product.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">หมวดหมู่</span>
                  </label>
                  <input
                    type="text"
                    name="category"
                    placeholder="เช่น Craft / Art"
                    className="input input-bordered w-full"
                    value={product.category}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="label">
                    <span className="label-text font-semibold">วัสดุ</span>
                  </label>
                  <input
                    type="text"
                    name="material"
                    placeholder="เช่น Wax / Acrylic"
                    className="input input-bordered w-full"
                    value={product.material}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">
                    รูปสินค้า (URL)
                  </span>
                </label>
                <input
                  type="text"
                  name="image"
                  placeholder="วางลิงก์รูปภาพ"
                  className="input input-bordered w-full"
                  value={product.image}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">
                    แท็ก (คั่นด้วย , )
                  </span>
                </label>
                <input
                  type="text"
                  name="tags"
                  placeholder="เช่น handmade, beginner"
                  className="input input-bordered w-full"
                  value={product.tags}
                  onChange={handleChange}
                />
              </div>

              <div className="card-actions justify-end">
                <button type="submit" className="btn btn-primary w-full">
                  เพิ่มสินค้า
                </button>
              </div>
            </form>

            <p className="text-xs text-gray-400 mt-2">
              API: <code>{API_BASE}/products</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
