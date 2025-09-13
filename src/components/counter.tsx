import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "8px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "20px", color: "#1f2937", fontWeight: "bold" }}>
        Counter Exercise - Solution
      </h2>

      <h1 style={{ fontSize: "40px", fontWeight: "bold", color: "#38bdf8", marginBottom: "20px" }}>
        {count}
      </h1>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            color: "white",
            fontWeight: "bold",
            background: "#16a34a",
            cursor: "pointer",
          }}
        >
          + เพิ่ม
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            color: "white",
            fontWeight: "bold",
            background: "#dc2626",
            cursor: "pointer",
          }}
        >
          - ลด
        </button>

        <button
          onClick={() => setCount(0)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            color: "white",
            fontWeight: "bold",
            background: "#f59e0b",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
};


export default Counter;
