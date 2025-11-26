import { useState } from "react";

export default function ContadorComponent() {

const[counter, setCounter] = useState(0);   

function handleClick(){
    setCounter(counter + 1)
    alert("Hiciste 1 click");
}

return (
<div className="card">
      
        <h1>Contador: {counter}</h1>
        <button onClick={handleClick}>+</button>
      </div>

);



}