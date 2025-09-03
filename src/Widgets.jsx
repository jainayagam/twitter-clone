import React from 'react'
import './Widgets.css'
import {TwitterTimelineEmbed, TwitterShareButton, TwitterTweetEmbed } from 'react-twitter-embed'; 
import SearchIcon from '@mui/icons-material/Search';

function Widgets() {
  return (
    <div className='widgets'>
      <div className="widgets_input">
        <SearchIcon className='widgets_searchIcon' /> 
        <input type="text" placeholder='Search Twitter' />
      </div>
      <div className="widgets_widgetContainer">
        <h2>What's Happening</h2>
        <TwitterTweetEmbed tweetId={"1282750287229456385"} /> 
        <TwitterTweetEmbed tweetId={"1907121732860911954"} />
 
      </div>
    </div>
  )
}

export default Widgets
