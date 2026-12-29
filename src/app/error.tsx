"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="mt-3 text-zinc-600">An unexpected error occurred while loading this page.</p>
      <button
        className="mt-6 rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        onClick={() => reset()}
        type="button"
      >
        Try again
      </button>
    </main>
  );
}
