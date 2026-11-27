"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menus = [
    { name: "Call Centre", href: "/service-call-centre", icon: "📞" },
    { name: "Account", href: "/service-account", icon: "👤" },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Logo / Judul Penelitian */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold text-blue-400">Axchelinus App</h1>
      </div>

      {/* Menu Navigasi */}
      <nav className="flex-1 p-4 space-y-2">
        {menus.map((menu) => {
          const isActive = pathname === menu.href;
          return (
            <Link
              key={menu.name}
              href={menu.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span>{menu.icon}</span>
              <span>{menu.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}