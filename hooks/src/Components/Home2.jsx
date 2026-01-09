import React, { useState } from "react";

function Home2() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [multi, setMulti] = useState(null);

  const handleMultiply = () => {
    const result = Number(num1) * Number(num2);
    setMulti(result);
  };

  return (
    <div>
      <h2>Multiplication Using useState</h2>
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleMultiply}>Multiply</button>

      <h3 style={{ marginTop: "20px" }}>Result: {multi}</h3>
    </div>
  );
}

export default Home2;
