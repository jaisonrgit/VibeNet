import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom"
import storageService from '../../backend/storageService'
function UserPostCard({post, }) {
    const [postImageUrl,setPostImageUrl] = useState("")
    useEffect(()=>{
        storageService.viewPostFile(post?.storageId)
        .then((url)=>{
            setPostImageUrl(url)
        })
    },[])
    return (

        <Link to={`/view-post/${post?.$id}`}>
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700 
            shadow-2xl
            dark:shadow-pink-600 
            my-10
            h-120
            ">

            <img className="rounded-t-lg object-center object-cover w-full h-full" src={postImageUrl || " "} alt="image" />

            <div className="p-5">

                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {post?.title || "title"}
                </h5>

                <p className="mb-3 font-normal text-gray-700
                 dark:text-gray-400 
                 truncate
                 break-words w-64 p-2 
                 ">
                    {post?.content || "content   This is a very long paragraph that will only show three lines before truncating with an ellipsis. The rest will be hidden."}
                </p>

            </div>
        </div>

            </Link>
    )
}

export default UserPostCard
