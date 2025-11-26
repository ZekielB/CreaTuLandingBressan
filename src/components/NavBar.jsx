import Buttons from "./Buttons";
import CartWidget from "./CartWidget";
import "./NavBar.css";
export default function NavBar(){
return(

    <>
<nav className="nav-contenedor">
<img className="logo1" src="../src/assets/img/logotecno.png" alt="logo1"/>
<Buttons name="Home" color="rgb(17, 129, 209)" />
<Buttons name="Catalogo" color="rgb(17, 129, 209)" />
<Buttons name="Contacto" color="rgb(17, 129, 209)" />
<img className="logo1" src="../src/assets/img/cart-copy.svg" alt="logo1"/>
<CartWidget/>
</nav>
    
    </>


)
}