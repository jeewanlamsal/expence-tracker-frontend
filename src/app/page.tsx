export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
      <h1 className="text-5xl font-bold mb-4">Expense Tracker</h1>
      <p className="text-lg mb-6">Track your income and expenses effortlessly</p>
      <div className="space-x-4">
        <a href="/register" className="bg-white text-blue-600 px-4 py-2 rounded-md font-semibold">
          Get Started
        </a>
        <a href="/login" className="border border-white px-4 py-2 rounded-md font-semibold">
          Login
        </a>
      </div>
    </main>
  );
}
