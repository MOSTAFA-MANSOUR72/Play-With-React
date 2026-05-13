import strongImg from "./assets/strong.jpg";

export default function ProfileHero() {
  return (
    <div className="relative w-full  mx-auto h-[420px] overflow-hidden rounded-2xl bg-black text-white">
      {/* Background Image */}
      <img
        src={strongImg}
        alt="Katie Reed"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      {/* Content */}
      <div className="relative z-10 flex items-center justify-between h-full p-10">
        {/* Left Content */}
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold">Gorilla Store</h2>
          <button className="border border-white px-4 py-2 text-sm rounded-md hover:bg-white hover:text-black transition">
             All Tech Equipment
          </button>
        </div>

        {/* Right Spacer */}
        <div className="hidden md:block w-1/3" />
      </div>
    </div>
  );
}