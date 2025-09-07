import React, { useEffect, useRef, useState } from 'react'
import PostCard from './../feed/PostCard';
import { Link } from "react-router-dom"
import {Loader,BufferLoading, Button} from "../ui/UI_Index"
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import databaseService from '../../backend/databaseService';

function Home() {
  const [postEnd,setPostEnd] = useState(false)
  async function fetchPost({pageParam},limit = 10) {
      // console.log(pageParam)
      try{
        
       const res = await databaseService.viewPosts((pageParam - 1) * limit,limit)       
       setPostEnd(false)
        return res.documents
      }
      catch(error){
        setPostEnd(true)
      }
  }
  const {inView,ref} = useInView()
  const {data,fetchNextPage,hasNextPage} = useInfiniteQuery({
    queryKey : ["infinity"],
    queryFn : fetchPost,
    initialPageParam : 1,
    getNextPageParam : (lastPage,allPage,lastpageParam,allPageParam) => {

      if(!postEnd){
        return allPage.length + 1
      }
      else{
        return undefined
      }
      
    }
  })

  const posts = data?.pages?.flat()
  .filter((eachPost)=> eachPost?.$id)

  useEffect(()=>{
    if(inView){
     if(!postEnd) fetchNextPage()
    }
  },[inView])
 
  if(!posts){
    return <Loader/>
  }
  return (
    <div  className='p-3  h-screen overflow-y-auto' onClick={fetchPost}>
      {posts?.map((post,index)=>{
        
       return <PostCard key={post?.$id} post={post}/>   
      }
      )}
      {
      hasNextPage ?
       <BufferLoading ref={ref}/> : 
       <p className='text-center dark:text-white tracking-widest'>No more Posts Available ........</p>
      }
     


    </div>
  )
}

export default Home
