import React from "react";
import { useState } from "react";

const AgeCalculator = () => {

  const [birthdate, setBirthdate] = useState('');
  const [age, setAge] = useState('');


  const Calculate = () => {
    if(!birthdate) {
      alert("please select your birth date");
      return;
    }

    const today = new Date();
    const birthDateObj = new Date(birthdate);

    let calculateAge = today.getFullYear() - birthDateObj.getFullYear();
    
    const monthDifference = today.getMonth() - birthDateObj.getMonth();

    if (
      monthDifference < 0 || 
      (monthDifference === 0 && today.getDate() < birthDateObj.getDate())
    )
    {
      calculateAge --;
    }
    setAge(calculateAge); 
  }

  const resetData = () => {
    setBirthdate("");
    setAge("");
  };

  return(
    <div className="container">
      <h2 className="heading">Age Calculator</h2>
      <p>Please Enter your date of birth</p>

      <div className="left-date">
        <h4>Date</h4>
        <input 
        type="date"
        name="name"
        value={birthdate}
        onChange={e => setBirthdate(e.target.value)}
        />
        <br/>
        <button onClick={Calculate}>Age Calculator</button>
        <div className="reset" onClick={resetData}>Reset</div>
      </div>

      <div className="age-print">
        <h3>Your Age: {age} </h3>
      </div>
    </div>
  )
}

export default AgeCalculator;