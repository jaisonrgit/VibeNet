import React from 'react'

function ProfilePosts({children}) {
  return (
    <div className={`mt-40 mb-25 grid justify-items-center grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 p-3 h-2/3 gap-y-10 gap-x-2 sm:gap-x-0 scrollbar-hide`}>
    
      {children}
    </div>
  )
}

export default ProfilePosts
