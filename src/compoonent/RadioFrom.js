import { useState } from "react";

const Radiofrom = () => {
  const [dept, setDept] = useState("");

  return (
    <div>
      <style>{`
        .container {
          margin: 20px;
          font-family: sans-serif;
        }
        .card {
          border: 1px solid #ccc;
          padding: 20px;
          border-radius: 8px;
          max-width: 300px;
        }
        .card h2 {
          margin-bottom: 15px;
        }
        label {
          display: block;
          margin-bottom: 10px;
        }
        .result {
          margin-top: 20px;
          font-weight: bold;
          color: #333;
        }
      `}</style>

      <div className="container">
        <div className="card">
          <h2>What is your department?</h2>
          <label>
            <input
              type="radio"
              name="rdDept"
              value="DBT"
              onChange={(e) => setDept(e.target.value)}
            />{" "}
            DBT
          </label>
          <label>
            <input
              type="radio"
              name="rdDept"
              value="IT"
              onChange={(e) => setDept(e.target.value)}
            />{" "}
            IT
          </label>
          <label>
            <input
              type="radio"
              name="rdDept"
              value="Food"
              onChange={(e) => setDept(e.target.value)}
            />{" "}
            Food
          </label>
          <label>
            <input
              type="radio"
              name="rdDept"
              value="Marketing"
              onChange={(e) => setDept(e.target.value)}
            />{" "}
            Marketing
          </label>

          <div className="result">Your department: {dept}</div>
        </div>
      </div>
    </div>
  );
};

export default Radiofrom;
