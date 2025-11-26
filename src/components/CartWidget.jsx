import { useState } from "react";
import "./CartWidget.css";
export default function CartWidget(){

    const [cart, setCart]=useState(0)


return(
   
  
    <h1>Carrito: {cart}</h1>
    
)

}