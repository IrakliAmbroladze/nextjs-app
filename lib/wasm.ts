let wasm: typeof import("../public/wasm/rust_wasm");

export async function initWasm() {
  if (wasm) return wasm;
  const wasmModule = await import("../public/wasm/rust_wasm.js");
  await wasmModule.default(); // Initializes wasm module
  wasm = wasmModule;
  return wasm;
}
