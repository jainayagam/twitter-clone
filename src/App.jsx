import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './Sidebar.jsx'
import Feed from "./Feed.jsx"
import Login from "./Login.jsx";
import Widgets from "./Widgets.jsx"
import { auth } from "./Firebase"
import Signup from './SignUp.jsx'

import { onAuthStateChanged, signOut } from "firebase/auth" 
import { Route, Routes } from 'react-router-dom'

function App() {
  
  const [user, setUser] = useState(null);

    // Keeps track of login/logout state
    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    }, []);

  return (

    <>
      <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/home"
        element={
          <div className='parent'>
            <div className="app">
              <Sidebar />
              <Feed />
              <Widgets />
            </div>

          </div>
          
        }
      />
    </Routes>      
    
    </>

    
  );
}

export default App;

// import { useState, useEffect } from "react";
// import Sidebar from "./Sidebar.jsx";
// import Feed from "./Feed.jsx";
// import Widgets from "./Widgets.jsx";
// import Login from "./Login.jsx";
// import { auth } from "./Firebase";
// import { onAuthStateChanged, signOut } from "firebase/auth";

// function App() {
//   const [user, setUser] = useState(null);

//   // Keeps track of login/logout state
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });
//     return () => unsubscribe();
//   }, []);

//   return (
//     <div className="parent">
//       {!user ? (
//         <Login setUser={setUser} />
//       ) : (
//         <div className="app">
//           <Sidebar />
//           <Feed />
//           <Widgets />
//           <button onClick={() => signOut(auth)}>Logout</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
