import React from 'react'
import './Sidebar.css'
import TwitterIcon from '@mui/icons-material/Twitter';
import SidebarOption from './SidebarOption';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import HomeIcon from '@mui/icons-material/Home';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import PermIdentityOutlinedIcon from '@mui/icons-material/PermIdentityOutlined';
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';
import Button from "@mui/material/Button"
import {auth} from "./Firebase"
import {signOut} from "firebase/auth"
import { Link } from 'react-router-dom';


function Sidebar() {
  return (
    <div className='sidebar'>
      <TwitterIcon id="twitter-image"/>

      <SidebarOption active text="Home" Icon={HomeIcon}/>
      <SidebarOption  text="Search" Icon={SearchIcon}/>
      <SidebarOption  text="Notifications" Icon={NotificationsNoneOutlinedIcon}/>
      <SidebarOption  text="Messages" Icon={EmailOutlinedIcon}/>
      <SidebarOption  text="Bookmarks" Icon={BookmarkBorderOutlinedIcon}/>
      <SidebarOption  text="Lists" Icon={ListAltOutlinedIcon}/>
      <SidebarOption  text="Profile" Icon={PermIdentityOutlinedIcon}/>  
      <SidebarOption  text="More" Icon={MoreHorizOutlinedIcon}/>
      <Link to="/"><Button variant="outlined" className='sidebarButton' fullWidth onClick={() => signOut(auth)}>Sign Out</Button></Link>


    </div>
  )
}

export default Sidebar; 
