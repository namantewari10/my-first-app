"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">
        My First Vercel App
      </h1>

      <p className="text-xl">
        Welcome! My application is live.
      </p>

      <p className="text-2xl">
        Count: {count}
      </p>

      <button
        onClick={() => setCount(count + 1)}
        className="rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Increment
      </button>
    </main>
  );
}
