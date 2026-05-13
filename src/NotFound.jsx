import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-gray-200 mb-4">404</h1>
        <p className="text-lg text-gray-500 mb-8">Page not found</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
