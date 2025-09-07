import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMode } from "../../store/features/themeSlice";
export default function ThemeButton() {
    const theme = useSelector(state => state.theme)
    const dispatch = useDispatch()
    const toggleTheme = () => {
      if(theme === "dark"){
      document.documentElement.className = "light"
      dispatch(toggleMode("light"))     
    }
    else if(theme === "light"){
      
      document.documentElement.className = "dark"
      dispatch(toggleMode("dark"))
    }

  };



  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center p-2 rounded-xl 
                 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100
                 shadow-md hover:scale-105 hover:shadow-lg transition duration-300"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5 text-gray-700" />
      )}
    </button>
  );
}
