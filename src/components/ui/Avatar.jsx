import React from 'react'

function Avatar({
    src = "",
    profileAvator = false,
    className = ""
}) {

    if (profileAvator) {
        
        if (src) {
            return (
                <div className={`cursor-pointer flex items-center justify-center relative w-35 h-35 rounded-full overflow-hidden ring-5 ring-pink-600  ${className}`}>
                    <img
                        className="w-33 h-33 border border-gray-600 rounded-full object-cover"
                        src={src}
                        alt="Bordered avatar"
                    />
                </div>
            )

        }

        else {
            return (<div className={`relative w-10 h-10 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600 ${className}`}>
                <svg class="absolute w-full mt-2 ml-1 text-gray-400 -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
            </div>)
        }
    }


    else if (!profileAvator) {
        if (src) {
            return (
                <div className= {`w-12 h-12 rounded-full overflow-hidden  ${className}`}>
                    <img
                        className="w-full h-full object-cover"
                        src={src}
                        alt="Bordered avatar"
                    />
                </div>
            )
        }


        else {
            return (<div className={`relative w-10 h-10 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600 ${className}`}>
                <svg
                    className="absolute w-12 h-12 text-gray-400 -left-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                    />
                </svg>
            </div>)
        }
    }

}

export default Avatar
