import { Link } from "react-router-dom";

function OrderSuccess(){

return(

<div style={{textAlign:"center",marginTop:"100px"}}>

<h1>✅ Order Confirmed</h1>

<p>Your order has been placed successfully.</p>

<p>Payment Method: Cash on Delivery</p>

<p>Thank you for shopping!</p>

<Link to="/home">
<button>Continue Shopping</button>
</Link>

</div>

);

}

export default OrderSuccess;