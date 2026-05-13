import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b fixed top-0 left-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="text-lg font-bold tracking-tight">
          Store
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-600 transition">
            Products
          </Link>
          <Link to="/cart" className="hover:text-blue-600 transition">
            Cart
          </Link>
          <Link to="/does-not-exist" className="hover:text-blue-600 transition">
            Not Found
          </Link>
        </div>
      </div>
    </nav>
  );
}
