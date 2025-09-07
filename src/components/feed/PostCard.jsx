import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../ui/Avatar'
import storageService from '../../backend/storageService'
import databaseService from '../../backend/databaseService'
function PostCard({post,ref}) {
  const [postImage,setPostImage] = useState()
  const [avatar,setAvatar] = useState("")
  async function fetchPostData(){
    try {
      const postImageUrl = await storageService.viewPostFile(post?.storageId)
      setPostImage(postImageUrl)
      const result = await databaseService.getUserProfileByUserId({userId : post?.ownerId})
      const ownerProfile = result.documents[0]
     
      const avatarUrl = await storageService.viewProfilePic(ownerProfile?.profilePic)
      setAvatar(avatarUrl)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    fetchPostData()
  },[])
  return (
    <div ref={ref} className='mx-auto 
      shadow-black shadow-xl
      my-6 rounded-2xl 
      border max-w-120 min-h-190 p-2
      dark:text-white
      dark:shadow-pink-600
      flex flex-col justify-between items-center
      '>
      <div className='topp flex items-center space-x-4'>
        <Link to={`/profile/${post?.ownerUsername}`} className='flex items-center'> 
        <Avatar src={avatar} className='m-2 inline-block'/>
         <span className='font-bold text-pink-600'>{post?.ownerUsername}</span>
        </Link>
         <span>{new Date(post?.$createdAt).toDateString()} {(post?.$createdAt !== post?.$updatedAt) && <span className='mx-3 font-mono shadow-xl shadow-pink-600'>Edited</span>}
         </span>
          </div>


      <Link className='w-full' to={`/view-post/${post.$id}`}>
      <img className='hover:border-3 hover:dark:border-white
       transition-all duration-75
       w-full rounded-2xl' 
       src={postImage} alt="image" />
      </Link>
      <div className='flex flex-col items-center space-y-5'>
        <div className=" text-2xl title font-bold text-center text-pink-600  h-15 overflow-ellipsis overflow-y-hidden overflow-x-hidden">{post?.title || ""}</div>
      <div className="discription text-center w-50  overflow-ellipsis overflow-x-hidden truncate">{post?.content || ""}</div>
      </div>
    </div>
  )
}

export default PostCard
