import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const inStock = product.stock > 0;

  return (
    <div className="group bg-white rounded-xl border shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-52 object-cover group-hover:scale-105 transition duration-300"
          />
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full ${
              inStock
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition">
            {product.title}
          </h3>
        </Link>
        <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
          {product.category}
        </p>

        <p className="mt-2 text-sm text-gray-500 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>
          <span className="text-sm text-yellow-500">
            {product.rating} ★
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-4 block w-full text-center py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
