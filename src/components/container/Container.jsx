import React from 'react'

function Container({children,className = ""}) {
  return (
    <div className={` dark:text-white mx-auto py-10 w-[90vw] h-screen overflow-y-auto scrollbar-hide ${className}`}>
      {children}
    </div>
  )
}

export default Container
