import { useState } from "react";
import "./App.css";
import { Button } from "./components/ui/button";

function ImportWindow() {
  const [selectedFile, setSelectedFile] = useState<string>("");

  const handleFileSelect = () => {
    // This would typically use Tauri's file dialog
    setSelectedFile("example-file.json"); // Temporary for demo
    console.log("File selection logic here");
  };

  const handleImport = () => {
    console.log("Import logic here");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <h1 className="text-2xl font-bold">Import Your Project</h1>
      <p className="mt-2 text-lg">Select your API specification file</p>

      <div className="mt-8 flex flex-col gap-4">
        <Button onClick={handleFileSelect} variant="outline">
          Select File
        </Button>

        {selectedFile && (
          <p className="text-sm text-gray-300">Selected: {selectedFile}</p>
        )}

        <Button
          onClick={handleImport}
          disabled={!selectedFile}
          className="mt-4"
        >
          Import Project
        </Button>
      </div>
    </main>
  );
}

export default ImportWindow;
