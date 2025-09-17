// components/AuthLayout.js
export default function AuthLayout({ title, subtitle, children }) {
    return (
      <main className="text-black flex min-h-screen items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-50 px-6">
        <div className="text-black w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6 animate-fadeIn">
          <h1 className="text-black text-3xl font-bold text-center text-green-700">{title}</h1>
          {subtitle && <p className="text-gray-500 text-center">{subtitle}</p>}
          {children}
        </div>
      </main>
    );
  }