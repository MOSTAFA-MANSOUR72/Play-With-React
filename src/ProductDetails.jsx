import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Fetching detailed data for Product ID: {id}
        </h1>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition text-sm font-medium"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
