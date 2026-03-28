import { useParams } from "react-router-dom";
import { useContext } from "react";
import products from "../data/products";
import { CartContext } from "../context/CartContext";

function ProductDetails(){

const {id} = useParams();

const product = products.find(p=>p.id==id);

const {addToCart} = useContext(CartContext);

return(

<div>

<h2>{product.title}</h2>

<img src={product.image} width="200"/>

<p>{product.description}</p>

<h3>₹{product.price}</h3>

<button onClick={()=>addToCart(product)}>
Add to Cart
</button>

</div>

);

}

export default ProductDetails;