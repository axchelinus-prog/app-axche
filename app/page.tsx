import Link from "next/link";

export default function DashboardHome() {
    const text = {
        title: "My Dashboard",
        description: "...",
    }
  return (
    <div>
      {/* Header Halaman */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          {text.title}
        </h1>
        <p className="text-gray-500 mt-1">
          {text.description}
        </p>
      </div>
    </div>
  );
}
