import React from "react";
import { useParams } from "react-router";
import Navbar from "../Component/Navbar";
import Swal from "sweetalert2";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

export default function UpdateProduct() {
  const { id } = useParams();
  const [product, setProduct] = React.useState({
    title: "",
    price: "",
    category: "",
    material: "",
    image: "",
    tags: "",
  });

  // โหลดข้อมูลสินค้า
  React.useEffect(() => {
    fetch(`${API_BASE}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct({
          title: data.title || "",
          price: data.price || "",
          category: data.category || "",
          material: data.material || "",
          image: data.image || "",
          tags: (data.tags || []).join(", "),
        });
      })
      .catch((err) => console.error("❌ โหลดสินค้าไม่สำเร็จ:", err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedProduct = {
      title: product.title.trim(),
      price: Number(product.price) || 0,
      category: product.category.trim(),
      material: product.material.trim(),
      image: product.image.trim(),
      tags: product.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "อัปเดตสินค้าเรียบร้อย",
          timer: 1200,
          showConfirmButton: false,
        });
        window.location.href = "/";
      } else {
        const err = await res.json().catch(() => ({}));
        Swal.fire({
          icon: "error",
          title: "ไม่สามารถอัปเดตสินค้า",
          text: err.message || res.statusText,
        });
      }
    } catch (error) {
      console.error("Error updating product:", error);
      Swal.fire({ icon: "error", title: "เกิดข้อผิดพลาด" });
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="flex flex-col items-center justify-center mt-10">
        <h1 className="text-4xl font-bold mb-6">Update Product</h1>

        <div className="card w-full max-w-md bg-base-100 shadow-xl">
          <figure className="px-10 pt-10">
            <img
              src={
                product.image ||
                "https://images.unsplash.com/photo-1510070009289-b5bc34383727?q=80&w=600&auto=format&fit=crop"
              }
              alt="Preview"
              className="rounded-xl w-32 h-32 object-cover"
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
                    className="input input-bordered w-full"
                    value={product.material}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">รูปภาพ (URL)</span>
                </label>
                <input
                  type="text"
                  name="image"
                  className="input input-bordered w-full"
                  value={product.image}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-semibold">แท็ก</span>
                  <span className="label-text-alt">(คั่นด้วย , )</span>
                </label>
                <input
                  type="text"
                  name="tags"
                  className="input input-bordered w-full"
                  value={product.tags}
                  onChange={handleChange}
                />
              </div>

              <div className="card-actions justify-end">
                <button type="submit" className="btn btn-primary w-full">
                  Update Product
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
