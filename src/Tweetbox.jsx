import React from 'react'
import "./Tweetbox.css"
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import {useState, useContext} from "react"; 
import { db } from "./Firebase.jsx"
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import {AuthContext} from "./AuthContext.jsx"

function Tweetbox() {

  const [tweet, setTweet] = useState(""); 
  const [tweet_image, setTweet_image] = useState(""); 
  const {user} = useContext(AuthContext);


  const sendTweet = async(e) => {
    e.preventDefault();
    
    await addDoc(collection(db, 'posts'), {
      displayName: user.displayName,
        
      verified: 'true', 
      text: tweet, 
      image: tweet_image,
      timestamp: serverTimestamp(),
    });
    
    setTweet(""); 
    setTweet_image("")
  }

  return (
    <div className='tweetbox'>
        <form>
            <div className='tweetbox_input'>

                <Avatar></Avatar>
                <input type="text" placeholder="What's Happening?" onChange={(e) => setTweet(e.target.value)} value={tweet}/>
                
            </div>
            <input type="text" className='image_input' placeholder='Optional: Image URL' onChange={(e) => setTweet_image(e.target.value)} value={tweet_image}/> 
            <div className="tweetbttn_wrapper">
            <Button className='tweet_bttn' onClick={sendTweet} type='submit'>Tweet</Button>
            </div>
            
        </form>
      
    </div>
  )
}

export default Tweetbox
