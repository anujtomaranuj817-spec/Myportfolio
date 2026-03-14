import React, { useState } from "react";
import "./Auth.css";

export default function Login() {

const [user,setUser] = useState({
email:"",
password:""
});

const handleChange = (e)=>{
setUser({...user,[e.target.name]:e.target.value});
};

const handleSubmit = async(e)=>{
e.preventDefault();

const res = await fetch("http://localhost:3001/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
credentials:"include",
body:JSON.stringify(user)
});

const data = await res.json();

if(res.status===200){
alert("Login Successful");
}else{
alert(data.message || "Invalid Credentials");
}
};

return (

<div className="auth-container">

<form className="auth-form" onSubmit={handleSubmit}>

<h2>Login</h2>

<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>

<button type="submit">Login</button>

</form>

</div>

);

}