import { Link } from "react-router-dom";

export default function Cart() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Shopping Cart
        </h1>
        <p className="text-gray-500 mb-8">Your cart is empty.</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
