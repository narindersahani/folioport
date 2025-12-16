// # Global loader
export default function Loading() {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-sm tracking-wide">Loading your experience...</p>
        </div>
      </div>
    );
  }
  