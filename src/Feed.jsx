import React from 'react'; 
import './Feed.css'
import Tweetbox from './Tweetbox.jsx';
import Post from './Post.jsx';
import { useState, useEffect } from 'react'; 
import { db } from "./Firebase.jsx"
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';


function Feed() {
    const [posts, setPosts] = useState([]); 

    useEffect(() => {
        const q = query(
            collection(db, "posts"),
            orderBy("timestamp", "desc")
        );
        onSnapshot(q, (snapshot) => (
            setPosts(snapshot.docs.map((doc) => ({
                id:doc.id,
                ...doc.data()})))
        ))
    }, [])

  return (
    <div className='feed'>

        <div className='feed_header'>

            <h2>Home</h2>
        </div>
        
        <Tweetbox /> 
        

        {posts.map((post) => (
            <Post  key= {post.id} displayName={post.displayName} username={post.username} text={post.text} image={post.image} timestamp={post.timestamp?.toDate().toLocaleString()} />
            // < Post displayName={post.displayName} verified={post.verified} username={post.username} text={post.text} image={post.image} />
        ))}
        <Post displayName="Jai Nayagam" verified={true} username="jainayagam23" text="Second post." image="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGd3MG56dzQ3bnJndTRrZTI0cTNkNzEydGJxMjB3Y3k1cnJud212bCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l3q2wJsC23ikJg9xe/giphy.gif"/> 
        <Post displayName="Nikki Lauda" verified={false} username="jainayagam24 " text="third bruh" image="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGd3MG56dzQ3bnJndTRrZTI0cTNkNzEydGJxMjB3Y3k1cnJud212bCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l3q2wJsC23ikJg9xe/giphy.gif"/> 
        


    </div>
  )
}

export default Feed;