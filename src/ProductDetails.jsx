import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.message) {
          setProduct(null);
        } else {
          setProduct(data);
        }
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <p className="text-gray-500 text-lg">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Product Not Found
          </h1>
          <Link
            to="/"
            className="inline-block px-6 py-3 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition mb-8"
        >
          &larr; Back to Products
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full rounded-xl object-cover h-80 md:h-96"
            />
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {product.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className="w-16 h-16 object-cover rounded-lg border flex-shrink-0"
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400 font-medium">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-1">
              {product.title}
            </h1>
            <p className="text-gray-600 mt-4 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-gray-900">
                ${product.price}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded">
                  -{Math.round(product.discountPercentage)}%
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-500">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i}>
                    {i < Math.round(product.rating) ? "★" : "☆"}
                  </span>
                ))}
              </span>
              <span className="text-sm text-gray-500">
                {product.rating} / 5
              </span>
            </div>

            <span
              className={`inline-block mt-6 px-3 py-1 text-sm font-bold rounded-full ${
                inStock
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {inStock ? "In Stock" : "Out of Stock"}
            </span>

            <div className="mt-8 border-t pt-6 space-y-2 text-sm text-gray-500">
              {product.brand && <p>Brand: {product.brand}</p>}
              {product.sku && <p>SKU: {product.sku}</p>}
              {product.weight && <p>Weight: {product.weight}g</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
