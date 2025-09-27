import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import { Button } from "./components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";

function App() {
  const [framework, setFramework] = useState<string | null>(null);

  useEffect(() => {
    if (framework) {
      console.log(`Selected framework: ${framework}`);
    }
  }, [framework]);

  const handleImportClick = async () => {
    try {
      await invoke("show_import_window");
    } catch (error) {
      console.error("Failed to open import window:", error);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <h1 className="text-2xl font-bold">Welcome to Atlatl</h1>
      <p className="mt-2 text-lg">The fastest way to test your APIs.</p>
      <ol className="mt-4 list-decimal space-y-1 text-left">
        <li>Choose your framework</li>
        <li>Import your project</li>
        <li>Generate your API client</li>
        <li>Integrate and enjoy!</li>
      </ol>
      <Select onValueChange={setFramework}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Select a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="FastAPI">FastAPI</SelectItem>
        </SelectContent>
      </Select>
      <Button
        className="mt-4"
        disabled={!framework}
        onClick={handleImportClick}
      >
        Import {framework || "framework"}
      </Button>
    </main>
  );
}

export default App;
