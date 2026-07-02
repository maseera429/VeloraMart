import { useState } from "react";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

const handleLogin = () => {

  const name = email.split("@")[0];

  const user = {
    name: name,
    email: email,
  };

  localStorage.setItem("user", JSON.stringify(user));

  // Add these two lines
  localStorage.setItem("username", name);
  localStorage.setItem("email", email);

  alert("Login Successful");

};
  return (
    <div style={{padding:"20px"}}>

      <h1>Login</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;