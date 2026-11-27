import Sidebar from "../components/Sidebar";
import "./global.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex bg-gray-50 h-screen overflow-hidden">
        {/* Sidebar Kiri */}
        <Sidebar />

        {/* Konten Utama Kanan */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </body>
    </html>
  );
}