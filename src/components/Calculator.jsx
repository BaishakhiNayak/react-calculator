import React from 'react'
import { useState } from 'react';

const Calculator = () => {
    const [num1, setNum1] = useState("");      
    const [num2, setNum2] = useState("");  
    const [operator, setOperator] = useState("+");   
    const [result, setResult] = useState(0);

    const calculate = () => {
    
    let n1 = Number(num1);
    let n2 = Number(num2);
    let res = 0;
    
    if(n1 && n2){
      switch (operator) {
      case "+": res = n1 + n2; 
      break;
      case "-": res = n1 - n2; 
      break;
      case "*": res = n1 * n2; 
      break;
      case "/": res = n1 / n2; 
      break;
      default: res = 0;
    }

    setResult(res);
    } else{
      alert("please enter both numbers!!");
    }   
  };

  return (
    <div>
    <form>
      <label>Num 1</label>
      <br />
      <input className='Num' type="number" value={num1} onChange={(e) => setNum1(e.target.value)}/>
      <br />

      <label>Num 2</label>
      <br />
      <input className='Num' type="number" value={num2} onChange={(e) => setNum2(e.target.value)}/>
      <br />

      <label>Operator</label>
      <br />
      <select  className="operator" value={operator}  onChange={(e) => setOperator(e.target.value)}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>
      <br />

      <div className="result-section">
        <label>
          Result: {result}
        </label>
        <button type="button" id="btn" value="Calculate" onClick={calculate} >Calculate </button>
      </div>
    </form>
    </div>
  )
}

export default Calculator
