import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";

export default function ExampleCounter() {
  const [count, setCount] = useState(0);

  async function increment() {
    setCount(await invoke("count", { number: count }));
  }
  return (
    <div>
      <span>{count}</span>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
