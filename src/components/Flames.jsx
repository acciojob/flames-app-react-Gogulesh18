import { useState } from "react";

const Flames = () => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [show, setShow] = useState("");

  function handleCalculation() {
    if (!name1.trim() || !name2.trim()) {
      setShow("Please Enter valid input");
      return;
    }

    const list = [
      "Siblings",  // 0
      "Friends",   // 1
      "Love",      // 2
      "Affection", // 3
      "Marriage",  // 4
      "Enemy",     // 5
    ];

    let arr1 = name1.split("");
    let arr2 = name2.split("");

    for (let i = 0; i < arr1.length; i++) {
      const matchIndex = arr2.indexOf(arr1[i]);
      if (matchIndex !== -1) {
        arr1[i] = null;
        arr2[matchIndex] = null;
      }
    }

    const count = arr1.filter(Boolean).length + arr2.filter(Boolean).length;
    setShow(list[count % 6]);
  }

  function handleClear() {
    setName1("");
    setName2("");
    setShow("");
  }

  return (
    <div>
      <input
        type="text"
        data-testid="input1"
        name="name1"
        value={name1}
        onChange={(e) => setName1(e.target.value)}
      />
      <input
        type="text"
        data-testid="input2"
        name="name2"
        value={name2}
        onChange={(e) => setName2(e.target.value)}
      />
      <button
        data-testid="calculate_relationship"
        name="calculate_relationship"
        onClick={handleCalculation}
      >
        Calculate Relationship Future
      </button>
      <button data-testid="clear" name="clear" onClick={handleClear}>
        Clear
      </button>
      <h3 data-testid="answer">{show}</h3>
    </div>
  );
};

export default Flames;
