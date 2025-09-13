import React, { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`ชื่อ: ${formData.name}\nอีเมล: ${formData.email}`);
  };

  const handleClear = () => {
    setFormData({ name: "", email: "" });
  };

  return (
    <div
      style={{
        borderRadius: "8px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
      }}
    >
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
        <h2 style={{ marginBottom: "20px", color: "#1f2937" }}>
          User Form Exercise - Solution
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ textAlign: "left", marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "6px",
                color: "#374151",
              }}
            >
              ชื่อ:
            </label>
            <input
              type="text"
              name="name"
              placeholder="กรอกชื่อของคุณ"
              value={formData.name}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px 10px",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ textAlign: "left", marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "6px",
                color: "#374151",
              }}
            >
              อีเมล:
            </label>
            <input
              type="email"
              name="email"
              placeholder="กรอกอีเมลของคุณ"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px 10px",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "6px",
                color: "white",
                fontWeight: "bold",
                background: "#16a34a",
                cursor: "pointer",
              }}
            >
              Submit
            </button>
            <button
              type="button"
              onClick={handleClear}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "6px",
                color: "white",
                fontWeight: "bold",
                background: "#dc2626",
                cursor: "pointer",
              }}
            >
              Clear
            </button>
          </div>
        </form>

        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#f3f4f6",
            borderRadius: "6px",
            textAlign: "left",
          }}
        >
          <h4 style={{ marginBottom: "8px", fontWeight: "bold", color: "#111827" }}>
            ข้อมูลปัจจุบัน:
          </h4>
          <p>
            <strong>ชื่อ:</strong> {formData.name || "ยังไม่ได้กรอก"}
          </p>
          <p>
            <strong>อีเมล:</strong> {formData.email || "ยังไม่ได้กรอก"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Form;
