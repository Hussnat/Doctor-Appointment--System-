// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Register() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "patient" // default role
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Replace URL with your backend API endpoint
//       const response = await axios.post("http://localhost:5000/api/auth/register", formData);

//       alert("Registration successful!");
//       // After successful API call
//      localStorage.setItem("token", response.data.token);
//     localStorage.setItem("role", response.data.role);

//       navigate("/login");

//     } catch (error) {
//       console.error(error);
//       alert("Registration failed. Try again.");
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Full Name"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />
//         <select name="role" value={formData.role} onChange={handleChange} required>
//           <option value="admin">Admin</option>
//           <option value="doctor">Doctor</option>
//           <option value="patient">Patient</option>
//         </select>
//         <button type="submit">Register</button>
//         <p style={{ textAlign: "center", marginTop: "1rem" }}>
//           Already have an account? <a href="/login">Login</a>
//         </p>
//       </form>
//     </div>
//   );
// }

// export default Register;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient" // default role
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/register", formData);

      alert("Registration successful!");
      
      // ⚠️ YAHAN MAIN FIX KIYA HAI (user.role kiya hai)
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.user.role);
      localStorage.setItem("userInfo", JSON.stringify(response.data.user));

      navigate("/login");

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Registration failed. Try again.");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" name="name" value={formData.name} onChange={handleChange} required />
        <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} required />
        <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} required />
        
        {/* Admin option hata diya kyunki backend mein admin alag se banaya nahi jaata */}
        <select name="role" value={formData.role} onChange={handleChange} required>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        
        <button type="submit">Register</button>
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Register;