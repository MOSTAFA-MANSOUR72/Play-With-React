import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-background border-b fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="text-lg font-semibold">
          Gorilla Store
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <Link to="/cart" className="hover:text-primary transition">
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
}
