import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    productName: "Apple Watch Series",
    productImage: "apple.png",
    productRating: "5.0",
    productPrice: "599",
    description: "Compact smartwatch with fitness tracking.",
    category: "Electronics",
    status: "In Stock",
  },
  {
    id: 2,
    productName: "Galaxy S21 Ultra 5G",
    productImage: "s21.png",
    productRating: "4.5",
    productPrice: "119",
    description: "Flagship smartphone with pro camera.",
    category: "Electronics",
    status: "Low Stock",
  },
  {
    id: 3,
    productName: "Sony Headphones",
    productImage: "sony.png",
    productRating: "4.8",
    productPrice: "349",
    description: "Over-ear noise-cancelling headphones.",
    category: "Electronics",
    status: "In Stock",
  },
  {
    id: 4,
    productName: "Dell XPS 13 Laptop",
    productImage: "dell.png",
    productRating: "4.6",
    productPrice: "999",
    description: "Lightweight ultrabook for professionals.",
    category: "Electronics",
    status: "Out of Stock",
  },
  {
    id: 5,
    productName: "Leather Jacket",
    productImage: "sony.png",
    productRating: "4.3",
    productPrice: "199",
    description: "Premium genuine leather jacket.",
    category: "Clothing",
    status: "In Stock",
  },
  {
    id: 6,
    productName: "Cotton T-Shirt",
    productImage: "dell.png",
    productRating: "4.1",
    productPrice: "29",
    description: "Soft 100% cotton t-shirt.",
    category: "Clothing",
    status: "In Stock",
  },
  {
    id: 7,
    productName: "Denim Jeans",
    productImage: "s21.png",
    productRating: "4.4",
    productPrice: "79",
    description: "Classic fit denim jeans.",
    category: "Clothing",
    status: "Low Stock",
  },
  {
    id: 8,
    productName: "Winter Jacket",
    productImage: "apple.png",
    productRating: "4.7",
    productPrice: "149",
    description: "Warm insulated winter jacket.",
    category: "Clothing",
    status: "Out of Stock",
  },
];

export default function ProductsList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");

  const filtered = category
    ? products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      )
    : products;

  const heading = category
    ? `Currently Browsing: ${category}`
    : "All Products";

  return (
    <div className="mx-auto max-w-2xl px-4 pt-24 pb-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => setSearchParams({ category: "Electronics" })}
          className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          Show Electronics
        </button>
        <button
          onClick={() => setSearchParams({ category: "Clothing" })}
          className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          Show Clothing
        </button>
        <button
          onClick={() => setSearchParams({})}
          className="px-4 py-2 text-sm rounded-md bg-secondary text-secondary-foreground hover:opacity-90 transition"
        >
          Clear Filters
        </button>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">
        {heading}
      </h1>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            productName={product.productName}
            productImage={product.productImage}
            productRating={product.productRating}
            productDescription={product.description}
            productCategory={product.category}
            productStatus={product.status}
            productPrice={product.productPrice}
          />
        ))}
      </div>
    </div>
  );
}
