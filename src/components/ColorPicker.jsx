import React, { useState } from "react";

function ColorPicker (){
  // Track the selected color
  const [color, setColor] = useState("Red");

  // Handle dropdown change
  const handleChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div>
      <h2>Pick your favourite color</h2>
      
      <select value={color} onChange={(handleChange)}>
        <option value="Red">Red</option>
        <option value="Blue">Blue</option>
        <option value="Green">Green</option>
        <option value="Yellow">Yellow</option>
      </select>


      
      <h2 style={{ color: color }}>
        Your favourite color is : {color}
      </h2>
    </div>
  );
};

export default ColorPicker;
