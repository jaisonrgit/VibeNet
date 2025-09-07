import React,{useState,useEffect} from "react";
import { Home, Compass, Video, Plus, Send,Search,Menu,Settings } from "lucide-react";
import {Avatar} from "../../ui/UI_Index";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import storageService from "../../../backend/storageService";
export default function MobileNavbar({className = ""}) {
  const userProfile = useSelector(state => state.auth.userProfile)
  const [url,setUrl] = useState("")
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
    <nav className={`fixed z-100 bottom-0 left-0 w-full bg-black text-white flex justify-around items-center py-3 border-t border-gray-800 ${className}`}>
      {/* Navigation Icons */}
      {/* <NavLink to="/settings"><Settings className="w-6 scale-125 h-6 mb-1 cursor-pointer hover:scale-110 transition"/></NavLink> */}
      <NavLink to = "/settings"><Menu className="w-6 h-6 cursor-pointer hover:scale-110 transition" /></NavLink>
       <NavLink to="/search"><Search/></NavLink>
      <NavLink to="/"><Home className="w-6 h-6 cursor-pointer hover:scale-110 transition" /></NavLink>
      <NavLink to="/create"><Plus className="w-6 h-6 cursor-pointer hover:scale-110 transition" /></NavLink>
      <NavLink to={`/profile/${userProfile?.username}`}><Avatar src={url} /></NavLink>
    </nav>
  );
}
