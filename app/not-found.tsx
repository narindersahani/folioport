import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-gray-400 mb-6">Oops! Page not found.</p>
      <Link href="/" className="bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg transition">
        Go Home
      </Link>
    </div>
  );
}
