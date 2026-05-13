import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

const ProductCard = (props) => {
  const {
    id,
    productImage,
    productName,
    productStatus,
    productRating,
    productDescription,
    productCategory,
    productPrice,
    onAddToCart,
  } = props;

  const statusLower = String(productStatus || "").toLowerCase();
  const statusClasses =
    statusLower.includes("in stock")
      ? "bg-green-500 text-white"
      : statusLower.includes("out of stock")
      ? "bg-red-500 text-white"
      : "bg-yellow-500 text-white";

  return (
    <article className="group flex flex-col h-full bg-white rounded-lg shadow-sm hover:shadow-lg transition p-4">
      <div className="relative rounded-md overflow-hidden">
        <img
          src={productImage}
          alt={productName}
          className="w-full h-48 object-cover group-hover:opacity-90 transition"
        />
        <span
          className={`absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded ${statusClasses}`}
        >
          {productStatus}
        </span>
      </div>

      <div className="mt-4 flex-1 flex flex-col">
        <div>
          <h3 className="text-sm font-medium text-gray-800">{productName}</h3>
          <Badge variant="outline">{productCategory}</Badge>
          <div className="mt-2 flex items-center gap-2 text-sm text-yellow-600">
            <span className="font-semibold text-gray-900">{productRating}</span>
            <span className="text-gray-400">★</span>
          </div>
        </div>

        <p className="mt-3 text-sm text-gray-600 line-clamp-3">
          {productDescription}
        </p>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-lg font-semibold text-gray-900">
            {"$"}
            {productPrice}
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onAddToCart && onAddToCart(props)}
              className="inline-flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition"
              aria-label={`Add ${productName} to cart`}
            >
              Add to Cart
            </button>
            <Link
              to={`/product/${id}`}
              className="inline-flex items-center px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium rounded-md transition text-center"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
