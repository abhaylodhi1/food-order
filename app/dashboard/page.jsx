import { getUser } from "./getUser";

export default async function Dashboard() {
  const user = await getUser();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 px-6">
        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-red-100 text-center max-w-md w-full animate-fadeIn">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center text-4xl">
            🔒
          </div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-3">
            Access Denied
          </h1>
          <p className="text-gray-600 mb-6">
            Please log in to view your dashboard.
          </p>
          <a
            href="/dashboard/login"
            className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all font-semibold"
          >
            Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2 animate-slideDown">
          Welcome,{" "}
          <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            {user.name}
          </span>
          !
        </h1>
        <p className="text-gray-600 text-lg">
          Here is your personalized dashboard.
        </p>
      </div>

      {/* Role Cards */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ADMIN CARD */}
        {user.role === "ADMIN" && (
          <a
            href="/dashboard/admin"
            className="bg-white p-8 rounded-3xl shadow-xl border border-orange-200 hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fadeIn group"
          >
            <div className="flex items-center space-x-6">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white text-4xl group-hover:scale-110 transition-all">
                🛠️
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Admin Dashboard
                </h2>
                <p className="text-gray-600">
                  Manage users, merchants, food items, and the entire system.
                </p>
              </div>
            </div>
          </a>
        )}

        {/* MERCHANT CARD */}
        {user.role === "MERCHANT" && (
          <a
            href="/dashboard/merchant"
            className="bg-white p-8 rounded-3xl shadow-xl border border-green-200 hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fadeIn group"
          >
            <div className="flex items-center space-x-6">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 text-white text-4xl group-hover:scale-110 transition-all">
                🏪
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Merchant Dashboard
                </h2>
                <p className="text-gray-600">
                  Manage restaurant menu, orders, and performance.
                </p>
              </div>
            </div>
          </a>
        )}
      </div>
    </div>
  );
}
