import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin=()=>{

if(email && password){
navigate("/home");
}else{
alert("Enter email and password");
}

};

return(

<div className="form">

<h2>Login</h2>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={handleLogin}>Login</button>

<p>
<Link to="/forgot">Forgot Password?</Link>
</p>

<p>
New user? <Link to="/register">Register</Link>
</p>

</div>

);

}

export default Login;