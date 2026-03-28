import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar(){

const { cart } = useContext(CartContext);

return(

<nav className="navbar">

<h2>Product Catalog</h2>

<div className="nav-links">

<Link to="/home">Home</Link>

<Link to="/orders">Orders</Link>

<Link to="/cart">Cart ({cart.length})</Link>

<Link to="/">Logout</Link>

</div>

</nav>

);

}

export default Navbar;