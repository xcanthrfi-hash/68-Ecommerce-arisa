import { useState } from "react";

const FromText = () => {
  const [name, setName] = useState('');

  const formHandler = (event) => {
    event.preventDefault();
    alert('Name: ' + name);
  };

  return (
    <div>
      {/* Optional inline style tag, you can add styles here */}
      <style>{`
        .formContainer {
          margin: 20px;
        }
        .styledFORM {
          display: flex;
          flex-direction: column;
          width: 200px;
        }
        .textInput {
          margin-bottom: 10px;
          padding: 8px;
        }
        .submitBtn {
          padding: 8px;
          background-color: #4CAF50;
          color: white;
          border: none;
          cursor: pointer;
        }
      `}</style>

      <div className="formContainer">
        <form onSubmit={formHandler} className="styledFORM">
          <input
            type="text"
            placeholder="พิมพ์ชื่อที่นี้..."
            onChange={(e) => setName(e.target.value)}
            className="textInput"
          />
          <input
            type="submit"
            value="Submit"
            className="submitBtn"
          />
        </form>
      </div>
    </div>
  );
};

export default FromText;
