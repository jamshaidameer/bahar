// app/page.tsx
export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white shadow-2xl rounded-2xl p-10 text-center max-w-lg">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Welcome to <span className="text-pink-600">Next.js 15</span>
        </h1>
        <p className="mt-4 text-gray-600">
          Ye ek aur simple variation hai jo gradient background aur card layout use karta hai.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition">
            Get Started
          </button>
          <button className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>
      </div>
    </main>
  );
}
