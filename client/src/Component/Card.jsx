import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const fallbackImg =
  "https://images.unsplash.com/photo-1510070009289-b5bc34383727?q=80&w=1200&auto=format&fit=crop";

export default function Card(props) {
  // expected props:
  // id, title, price, image, category, material, tags (array), onDelete?, onEdit?
  const {
    id,
    title,
    price,
    image,
    category,
    material,
    tags = [],
    onDelete,
    onEdit,
  } = props;

  const { add } = useCart();

  const handleAdd = () => {
    add(
      {
        id,
        title,
        price: Number(price) || 0,
        image: image || fallbackImg,
      },
      1
    );
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    const ok = window.confirm("ลบสินค้านี้หรือไม่?");
    if (ok) onDelete(id);
  };

  const handleEdit = () => {
    if (onEdit) return onEdit(id);
    // fallback เส้นทางแก้ไขหลังบ้าน
    window.location.href = `/admin/products/${id}/edit`;
  };

  return (
    <div className="card bg-gray-800 w-96 shadow-lg rounded-lg overflow-hidden">
      <figure className="h-48 max-h-48 overflow-hidden">
        <img
          src={image || fallbackImg}
          alt={title}
          className="w-full h-full max-h-48 object-cover"
          loading="lazy"
        />
      </figure>

      <div className="card-body p-4 text-white">
        <h2 className="card-title text-lg font-semibold mb-1 line-clamp-2">
          {title}
        </h2>

        <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
          {category && <span className="badge">{category}</span>}
          {material && <span className="badge">{material}</span>}
        </div>

        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.slice(0, 4).map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>
        )}

        <p className="price text-xl mb-3">
          ฿{Number(price || 0).toLocaleString()}
        </p>

        <div className="card-actions justify-between items-center gap-2">
          <Link to={`/product/${id}`} className="btn btn-sm px-4 py-2">
            ดูรายละเอียด
          </Link>
          <button
            onClick={handleAdd}
            className="btn btn-primary btn-sm px-4 py-2"
          >
            Add to Cart
          </button>
        </div>

        {(onDelete || onEdit) && (
          <div className="card-actions justify-end gap-2 mt-3">
            {onDelete && (
              <button
                onClick={handleDelete}
                className="btn btn-error btn-sm px-4 py-2"
              >
                Delete
              </button>
            )}
            {onEdit && (
              <button
                onClick={handleEdit}
                className="btn btn-warning btn-sm px-4 py-2"
              >
                Edit
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
