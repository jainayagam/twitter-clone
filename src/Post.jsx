import React from 'react'
import './Post.css'
import Avatar from '@mui/material/Avatar'
import VerifiedIcon from '@mui/icons-material/Verified';
import ChatIcon from '@mui/icons-material/Chat';
import RepeatIcon from '@mui/icons-material/Repeat';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PublishIcon from '@mui/icons-material/Publish';


function Post({displayName, username, verified, text, image, avatar}) {
  return (
    <div className='post'>
        <div className="post_avatar">
            <Avatar></Avatar>
        </div>
        <div className="post_body">
            <div className="post_header">
                <div className="post_headerText">
                    <h3>
                        {displayName} {""}
                        <span className='post_headerSpecial'>
                            {verified && <VerifiedIcon className='post_badge'></VerifiedIcon>} 
                            
                        </span>
                        
                    </h3>
                </div>
                <div className="post_header_description">
                    <p>{text}</p>
                </div>  
            </div>
            <img src={image} alt="" />
            <div className="post_footer">
                <ChatIcon fontSize='small' />
                <RepeatIcon fontSize='small'/> 
                <FavoriteIcon fontSize='small'/> 
                <PublishIcon fontSize='small'/> 

            </div>
        </div>
      
    </div>
  )
}

export default Post
