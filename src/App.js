import React, { useState } from "react";

function App() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState(null);

  const calculateDiscount = (category) => {
    let discountPercent = 0;

    switch (category) {
      case "A":
        discountPercent = 5;
        break;
      case "B":
        discountPercent = 3;
        break;
      case "C":
        discountPercent = 2;
        break;
      case "D":
        discountPercent = 1;
        break;
      default:
        discountPercent = 0;
    }

    const discountAmount = (price * discountPercent) / 100;
    setDiscount(discountAmount.toFixed(2));
  };

  const categoryButtons = [
    { cat: "A", percent: 5, color: "#4CAF50" },
    { cat: "B", percent: 3, color: "#2196F3" },
    { cat: "C", percent: 2, color: "#FF9800" },
    { cat: "D", percent: 1, color: "#f44336" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ECEFF1", // matte professional background
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "15px",
          padding: "40px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <h2 style={{ color: "#333", marginBottom: "30px" }}>Discount Calculator</h2>
        <input
          type="number"
          placeholder="Enter Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            padding: "12px",
            width: "80%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            marginBottom: "25px",
          }}
        />
        <div style={{ marginBottom: "25px" }}>
          {categoryButtons.map((btn) => (
            <button
              key={btn.cat}
              onClick={() => calculateDiscount(btn.cat)}
              style={{
                backgroundColor: btn.color,
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 18px",
                margin: "5px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "scale(1.08)";
                e.target.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "none";
              }}
            >
              Category {btn.cat} ({btn.percent}%)
            </button>
          ))}
        </div>
        {discount !== null && (
          <h3
            style={{
              color: "#555",
              backgroundColor: "#f1f1f1",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            Discount Amount: Rs. {discount}
          </h3>
        )}
      </div>
    </div>
  );
}

export default App;

