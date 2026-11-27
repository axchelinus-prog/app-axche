export default function CallCentrePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📞 Call Centre</h1>
        <p className="text-gray-500 mt-1">Pantau aktivitas panggilan dari server Asterisk.</p>
      </div>

      {/* Placeholder Tabel Data Panggilan */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Log Panggilan Terbaru</h2>
        
        <div className="flex items-center justify-center h-48 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-400">Belum ada data panggilan. (Integrasi Asterisk menyusul)</p>
        </div>
      </div>
    </div>
  );
}