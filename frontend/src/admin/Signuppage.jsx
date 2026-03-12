// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// const Signuppage = () => {
//     let navigate = useNavigate();
//   return (
//     <>
//       <div className="signup-container">
//       <form className="signup-box" >
//         <h2>Create Account</h2>

//         <input
//           type="email"
//           placeholder="Email"
        
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           required
//         />

//         <button type="submit">Sign up</button>

//         <div className="loginline">
         
//             <p>Already have an account
//               <button onClick={()=>navigate("/Admin")}>Login</button>
//             </p>
     
//         </div>
//       </form>
//     </div>
//     </>
//   )
// }

// export default Signuppage


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signuppage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/admin/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        navigate("/admin", { state: { success: "Account created successfully 🎉" } });
      } else {
        alert(data.error || "Signup failed");
      }
    } catch (err) {
      alert("Server error");
      console.log(err);
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-box" onSubmit={handleSignup}>
        <h2>Create Account</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button type="submit">Sign up</button>

        <div className="loginline">
          <p>
            Already have an account
            <button type="button" onClick={()=>navigate("/admin")}>
              Login
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Signuppage;
