// # Global error boundary
"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-white text-center">
      <h1 className="text-3xl font-bold mb-2">Something went wrong 😢</h1>
      <p className="text-gray-400 mb-6">Please try refreshing the page.</p>
      <button
        onClick={() => reset()}
        className="bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg transition"
      >
        Try Again
      </button>
    </div>
  );
}
