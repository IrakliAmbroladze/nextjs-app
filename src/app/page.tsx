"use client";

import { useEffect, useState } from "react";
import { initWasm } from "../../lib/wasm";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    initWasm().then((wasm) => {
      setMessage(wasm.greet("Next.js + Rust"));
    });
  }, []);

  return (
    <main>
      <h1>Rust + Wasm + Next.js</h1>
      <p>{message}</p>
    </main>
  );
}
