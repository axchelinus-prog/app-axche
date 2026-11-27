export default function AccountPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">👤 Account Settings</h1>
        <p className="text-gray-500 mt-1">Kelola profil dan preferensi akun Anda.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-2xl">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nama Peneliti</label>
            <input type="text" value="Administrator" disabled className="mt-1 w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" value="admin@xalio.com" disabled className="mt-1 w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-500" />
          </div>
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}