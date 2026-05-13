import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-lg text-gray-500 mb-8">
          Page not found
        </p>
        <Link
          to="/"
          className="px-6 py-3 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition text-sm font-medium"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
