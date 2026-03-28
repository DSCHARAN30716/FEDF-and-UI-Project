import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart(){

const {
cart,
removeFromCart,
increaseQty,
decreaseQty,
clearCart
} = useContext(CartContext);

const navigate = useNavigate();

const total = cart.reduce((sum,item)=> sum + item.price * item.qty ,0);

return(

<div style={{padding:"20px"}}>

<h2>Your Shopping Cart</h2>

{cart.length===0 ? (

<div>
<p>Your cart is empty</p>
<button onClick={()=>navigate("/home")}>
Continue Shopping
</button>
</div>

) : (

<>

{cart.map((item,index)=>(
<div key={index} className="cart-item">

<img src={item.image} width="80" />

<div>

<h4>{item.title}</h4>

<p>Price: ₹{item.price}</p>

<p>
Quantity:

<button onClick={()=>decreaseQty(index)}> - </button>

{item.qty}

<button onClick={()=>increaseQty(index)}> + </button>

</p>

<p>Subtotal: ₹{item.price * item.qty}</p>

<button onClick={()=>removeFromCart(index)}>
Remove Item
</button>

</div>

</div>
))}

<hr/>

<h3>Total Amount: ₹{total}</h3>

<p style={{color:"green"}}>Free Delivery on this order</p>

<p>Estimated Delivery: 3 - 5 Days</p>

<br/>

<button onClick={clearCart}>
Clear Cart
</button>

<button onClick={()=>navigate("/home")}>
Continue Shopping
</button>

<button onClick={()=>navigate("/checkout")}>
Place Order
</button>

</>

)}

</div>

);

}

export default Cart;