import { Search as SearchIco } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../ui/CustomBtn";
import { useSelector } from "react-redux";
export default function Search() {
const authStatus = useSelector(state => state.auth.userData)

  const navigate = useNavigate()
  const [searchUsername,setSearchUsername] = useState("")


  function findUsername(e){
    e.preventDefault()
    if(searchUsername){
    navigate(`/profile/${searchUsername.trim()}`)
    }
  }


  return (
    <form action="" onSubmit={findUsername}
    className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-red-600 flex flex-col items-center justify-center px-4">
      
      {/* Title */}
      <div className="text-4xl relative  md:text-5xl font-bold text-white drop-shadow-lg mb-8">
        Find Your Friends <span className=" absolute animate-bounce">🔎</span>
      </div>

      {/* Search Box */}
      <div className="w-full max-w-xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg flex items-center px-4 py-3">
        <SearchIco className="text-pink-600" size={22} />
        <input
          type="text"
          required = {true}
          onChange={({target : {value}}) => setSearchUsername(value)}
          onInvalid={({target})=>target.setCustomValidity("Please enter a valid username")}
          aria-required = "true"
          placeholder="Type username here..."
          className="flex-1 bg-transparent outline-none px-3 text-gray-700 placeholder-gray-400"
        />
        {/* <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-red-600 text-white font-semibold hover:scale-105 transition-transform shadow">
          Search
        </button> */}
        <Button type="submit" buttonType="unique" color="Pink">
          Search
        </Button>

      </div>

      {/* Optional Footer */}
      <p className="text-white/90 text-sm mt-6">
        Powered by <strong className="font-bold text-xl">VibeNet</strong>
      </p>
    </form>
  );
}
