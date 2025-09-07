import React,{useEffect, useState} from "react";
import { Home, Search, Compass, Video, Send, Heart, Plus, Menu,Settings,  } from "lucide-react";
import VibeNet from "../../../assets/logo.png"
import {Avatar} from "../../ui/UI_Index";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import storageService from "../../../backend/storageService";
export default function DesktopNavbar({className = ""}) {
  const userProfile = useSelector(state => state.auth.userProfile)
  const [url,setUrl]  = useState("")

  async function fetchProfilePic (){
    const url_Res = await storageService.viewProfilePic(userProfile?.profilePic)
    const img = new Image()
    img.onload = () => setUrl(url_Res)
    img.onerror = () => setUrl("")
    img.src = url_Res
    setUrl(url)
  }

  useEffect(()=>{
   fetchProfilePic()
  },[])
  return (
    <nav className={`z-50 fixed left-0 top-0 h-full w-16 bg-black text-white flex flex-col items-center py-4 space-y-6 ${className}`}>
      {/* Logo */}
      <NavLink  to="/" >
        <div className="mb-3">
        <img
          src={VibeNet}
          alt="Logo"
          className="w-8 h-8 rounded-sm"
          draggable = {false}
        />
      </div>
      </NavLink>

      {/* Navigation Icons */}
      <ul className="flex flex-col items-center space-y-8">
       

        <NavLink >
        <li title="Home"><Home className="w-6 h-6 cursor-pointer hover:scale-110 transition" /></li>
        </NavLink>

        <NavLink className={({isActive})=>isActive ? "outline-3 outline-pink-600 p-2 rounded-full" : ""} to="/create">
        <li title="Create"><Plus className="w-6 h-6 cursor-pointer hover:scale-110 transition" /></li>
        </NavLink>
        
        <NavLink className={({isActive})=>isActive ? "outline-3 outline-pink-600 p-2 rounded-full" : ""} to="/search">
        <li>
          <Search/>
        </li>
        </NavLink>

        {/* Profile Avatar */}
        <NavLink to={`/profile/${userProfile?.username}`} className={({isActive})=>isActive ? "outline-3 outline-pink-600 rounded-full  transition-all duration-75" : ""}>

        <li title="Profile">
          <Avatar src={url}/>
        </li>
        </NavLink>
      </ul>

      {/* Bottom Menu */}

      <div className="mt-auto mb-4">
        <NavLink to="/settings" title="settings" >
           <Menu className="w-6 h-6 cursor-pointer hover:scale-110 transition" />
          </NavLink>
        {/* <NavLink to="/settings"><Settings className="w-6 h-6 mt-3 cursor-pointer hover:scale-110 transition"/></NavLink> */}
      </div>
    </nav>
  );
}
