import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

const navigate = useNavigate();

const [address,setAddress] = useState({
name:"",
phone:"",
street:"",
city:"",
pincode:""
});

const handleChange = (e)=>{
setAddress({...address,[e.target.name]:e.target.value});
};

const placeOrder = ()=>{

if(address.name && address.phone && address.street && address.city && address.pincode){
navigate("/order-success");
}else{
alert("Please fill all address fields");
}

};

return(

<div className="checkout-container">

<h2>Delivery Address</h2>

<input
type="text"
name="name"
placeholder="Full Name"
onChange={handleChange}
/>

<input
type="text"
name="phone"
placeholder="Phone Number"
onChange={handleChange}
/>

<input
type="text"
name="street"
placeholder="Street Address"
onChange={handleChange}
/>

<input
type="text"
name="city"
placeholder="City"
onChange={handleChange}
/>

<input
type="text"
name="pincode"
placeholder="Pincode"
onChange={handleChange}
/>

<h3>Payment Method</h3>

<p><b>Cash on Delivery (COD)</b></p>

<button onClick={placeOrder}>
Place Order
</button>

</div>

);

}

export default Checkout;