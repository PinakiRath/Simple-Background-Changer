import { useState } from "react";
import "./index.css";

function App() {
  const [color, setColor] = useState(""); // no default color

  const colors = [
    { name: "Red", value: "red", text: "white" },
    { name: "Green", value: "green", text: "white" },
    { name: "Blue", value: "blue", text: "white" },
    { name: "Yellow", value: "yellow", text: "black" },
    { name: "Navy", value: "navy", text: "white" },
    { name: "Dark", value: "black", text: "white" },
  ];

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color || "transparent" }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-2 py-2 rounded-3xl">
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => setColor(c.value)}
              className="outline-none px-4 py-1 rounded-full shadow-lg"
              style={{ backgroundColor: c.value, color: c.text }}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
