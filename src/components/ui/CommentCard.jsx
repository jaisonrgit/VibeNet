import React, { useEffect, useState } from 'react'
import  Avatar  from "./Avatar"
import Button from './CustomBtn';
import { useSelector } from 'react-redux';
import databaseService from '../../backend/databaseService';
import storageService from '../../backend/storageService';
import { Link } from 'react-router-dom';
import { Star,Verified } from 'lucide-react';
export default function CommentCard({comment = {},post = {}}) {

  const userData = useSelector((state) => state.auth.userData)
  const [meatballMenu,setMeatballMenu] = useState(false)
  const [DeleteUI,setDeleteUI] = useState(false)
  const isOwner = userData?.$id === comment?.Comment_Owner_Id
  const isAuther =  post?.ownerId === comment?.Comment_Owner_Id

  const [imageUrl,setImageUrl] = useState("")
  const DeleteComment = async () =>{
    await databaseService.deleteCommment({documentId : comment?.$id})
    setDeleteUI(true)
  }

  async function fetchProfile(){
    const res = await databaseService.getUserProfileByUserId({userId : comment?.Comment_Owner_Id})
    const profilePic = res.documents[0]?.profilePic
    const imageUrl = storageService.getAvatar(profilePic)
   
    setImageUrl(imageUrl)
  }

  useEffect(()=>{
    fetchProfile()
  },[])
  return !DeleteUI && (
    <div className={`my-3 bg-gray-100 dark:bg-gray-800 p-4 
    rounded-lg text-gray-800
     dark:text-gray-200 max-w-lg
     ${isAuther ? "border-1 border-pink-600 shadow-lg shadow-pink-500" : ""}
     `}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">          
          <Link className='flex items-center gap-2' to={`/profile/${comment.Comment_Owner_Username}`}>
              <Avatar src={imageUrl} /> {isAuther && <Verified stroke='pink'/>}        
          </Link>
          <div>
            <Link to={`/profile/${comment.Comment_Owner_Username}`}>
            <span className="font-semibold text-sm text-gray-900 dark:text-white">{comment?.Comment_Owner_Username}</span>
            </Link>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">{new Date(comment?.$createdAt).toDateString()}</span>
          </div>
        </div>


        {isOwner && <div className='felx flex-row  relative'>
        {meatballMenu && <Button onClick={DeleteComment} className='cursor-pointer text-nowrap'>Delete Comment</Button>}
        <div onClick={()=>setMeatballMenu(prev => !prev)} 
        className="cursor-pointer text-gray-500
         dark:text-gray-400 hover:text-gray-700
         dark:hover:text-gray-300 flex mt-3 float-end ">•••</div>
        </div>}


         </div>
     
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
       {comment?.commentText}
      </p>

    </div>
  );
}

