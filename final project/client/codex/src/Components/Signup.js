import React, { useState } from "react";
import "./Auth.css";

const Signup = () => {

const [user,setUser] = useState({
username:"",
email:"",
password:""
});

const handleChange = (e)=>{
setUser({...user,[e.target.name]:e.target.value});
};

const handleSubmit = async(e)=>{
e.preventDefault();

const {username,email,password} = user;

try{

const res = await fetch("http://localhost:3001/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username,
email,
password
})
});

const data = await res.json();

if(res.status === 201){
alert("Registration Successful");
}else{
alert(data.error || "Registration Failed");
}

}catch(error){
console.log(error);
alert("Server Error");
}

};

return(

<div className="auth-container">

<form className="auth-form" onSubmit={handleSubmit}>

<h2>Signup</h2>

<input
type="text"
name="username"
placeholder="Username"
value={user.username}
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Email"
value={user.email}
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Password"
value={user.password}
onChange={handleChange}
/>

<button type="submit">Signup</button>

</form>

</div>

);

};

export default Signup;