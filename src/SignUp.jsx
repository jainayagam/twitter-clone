import React, { useState, useContext } from "react";
import { auth, db } from "./Firebase"; 
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css"
import { Link } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");      

  const { setUser } = useContext(AuthContext);

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;

      await updateProfile(newUser, { displayName });

      await setDoc(doc(db, "users", newUser.uid), {
        uid: newUser.uid,
        displayName,
        username,
        email,
      });

      await setDoc(doc(db, "posts", newUser.uid), {
        // uid: newUser.uid,
        displayName,
        username,
        email,
      });


      setUser({
        uid: newUser.uid,
        email: newUser.email,
        displayName,
        username,
      });

      navigate("/")
    } catch (err) {
      console.error("Error signing up:", err);
      alert(err)
    }
  };

  return (
    <div className="form_parent">
      <div className="form_parent2">
        
        <form onSubmit={handleSignUp} className="form">
          <h2>Sign In</h2>
          <input type="text" placeholder="Full Name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required/>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required/>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
          <button type="submit" >Sign Up</button>
          <p>Already a user? <Link to="/">Sign In</Link></p>
        </form>

      </div>
      
    </div>
    
  );
}

export default SignUp;
