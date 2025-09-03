import { useState, useContext } from "react";
import { AuthContext } from "./AuthContext";
import { auth } from "./Firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import './Login.css';


const Login = () => {
  const { setUser } = useContext(AuthContext); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user); 
      navigate("/home"); 
    } catch (error) {
      console.error("Login error:", error.message);
    }
  };

  return (
    <div className="form_parent">
      <div className="form_parent2">
        <form onSubmit={handleLogin} className="form">
          <div id="spacer"></div>
          <h2>Sign In</h2>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
          <button type="submit">Sign In</button>
          <p>New here? <Link to="/signup"> Sign Up</Link></p>
        </form>     
      </div>
      

    </div>
    
  );
};

export default Login;
