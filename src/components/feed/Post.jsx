
import React, { useEffect, useState } from "react";
import { Avatar,  BufferLoading,  CommentCard, LikeBtn, } from "../ui/UI_Index";
import Button from "../ui/CustomBtn";
import { useForm } from "react-hook-form";
import Container from "../container/Container";
import { useInView } from "react-intersection-observer";
import { Link, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import databaseService from "../../backend/databaseService";
import storageService from "../../backend/storageService";
import { Loader } from "../ui/UI_Index";
import { useSelector } from "react-redux";
import { Trash,Edit } from "lucide-react";
function Post() {
  const userData = useSelector(state => state.auth.userData)
  const userProfile = useSelector(state => state.auth.userProfile)
  const { register, handleSubmit, formState: { errors } } = useForm()
  const {documentId} = useParams()
  const [avatarUrl,setAvatarUrl] = useState("")
  const [isOwner,setIsOwner] = useState(false)

  const fetchProfileImage = async (profileDocumentId) => {
    const userProfile = await databaseService.getUserProfileByUserId({userId : profileDocumentId})
    const profilePic = userProfile.documents[0]?.profilePic
    const getprofileImageUrl = await storageService.viewProfilePic(profilePic)
    setAvatarUrl(getprofileImageUrl)
    return
  }

  const [isLike,setIsLike] = useState(false)
  const [likeCounts,setLikesCounts] = useState(0)
  const [showComments,setShowComments] = useState(false)
  const navigate = useNavigate()
  const [post,setPost] = useState()
  const [postUrl,setPostUrl] = useState("")
  const [isLoading,setIsLoading] = useState(true)

  
  const {ref,inView} = useInView({})
  const [commentText,setCommentText] = useState("")
  const [customQuery,setCustomQuery] = useState({
    page : 1,
    comments : [],
    hasNextPage : true
  })

   const submitComment = async (e) => {
    e.preventDefault()
    if(commentText.trimEnd().trimStart().trim().length < 1){
      return
    }
    const commentData = {
      postId : documentId,
      Post_Author_Id : post?.ownerId,
      Comment_Owner_Id : userData?.$id,
      commentText : commentText,
      Comment_Owner_Username : userProfile?.username,
    }

    const res = await databaseService.createComment({...commentData})
  
    setCommentText("")
    setCustomQuery(prev => ({...prev,page : 1,comments : [], hasNextPage : true}))
    
  }
  
  
  
  
  async function fetchComments(){
    const limit = 10
    const res = await databaseService.listComments((customQuery.page - 1)* limit,limit,{postId : documentId})
    
    
    if(res){
       setCustomQuery((prev) => {
      return {...prev,comments : [...prev.comments,...res.documents],page : prev.page+1}
    })
    }
    else{
      setCustomQuery((prev)=>{
        return {...prev,hasNextPage : false}
      })
    }
   }

   useEffect(() => {
    if(inView){
      if(customQuery.hasNextPage){
        fetchComments()
      }
    }
   },[inView,customQuery])


  async function fetchpostData() {
    try {
    const res = await databaseService.viewPost(documentId)
  
    setPost(res)
    const data = {
      ownerId : res?.ownerId,
      userId : userData?.$id,
      postId : res?.$id,
    }
    
    const postUrl = await storageService.viewPostFile(res?.storageId)
    setPostUrl(postUrl)
      const isLiked = await databaseService.isUserLiked({...data})    
      setIsLike(isLiked)
      const resLikeCount = await databaseService.totalLikes({postId : res.$id})
      setLikesCounts(resLikeCount)
      await fetchProfileImage(data.ownerId)
      setIsOwner(data.ownerId === data.userId)
      setIsLoading(false)
    } catch (error) {
     
      navigate("/")
    }
  }


   async function likePost(){
        const data = {
      ownerId : post?.ownerId,
      userId : userData?.$id,
      postId : post?.$id,
    }
    const res = await databaseService.likePost({...data})
    setIsLike(res)
   }

   async function unLikePost() {
     const data = {
      ownerId : post?.ownerId,
      userId : userData?.$id,
      postId : post?.$id,
    }
    const res = await databaseService.unLikePost({...data})
    setIsLike(res)
   
   }

  useEffect(()=>{
   fetchpostData()
  },[])

  useEffect(()=>{
    if(post){
      databaseService.totalLikes({postId : post?.$id})
     .then((total)=>setLikesCounts(total))
    }
  },[isLike])


  if(isLoading) return <Loader/>

 else return (
    <Container>
    <Button onClick={()=>navigate("/")} buttonType="monochrome" color="Pink" className="mx-3 cursor-pointer flex items-center justify-start" >
      <svg
  className="w-3.5 h-3.5 mr-3"
  aria-hidden="true"
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 14 10"
>
  <path
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    d="M13 5H1m0 0l4-4M1 5l4 4"
  />
</svg>
Back


    </Button>    
    <div className="md:p-2 rounded-2xl min-h-120 h-180 w-full flex flex-col md:flex-row dark:text-white ">
      <div className="left  h-full w-full mx-auto">

        {
         isOwner && <div className="flex">
        <Button onClick={()=>navigate(`/edit-post/${post?.$id}`)} buttonType="duotone" color="Purple to Blue" className="flex gap-x-2">Edit <Edit/></Button>
        <Button buttonType="shadows" onClick={async ()=>{
          await storageService.deletePost(post?.storageId)
          await databaseService.deletePost(post?.$id)
          navigate("/")
        }}
        color="Red" 
        className="inline-flex items-center justify-center gap-x-1"
        >Delete Post <Trash/></Button>
          </div>
        }
      <img  src={postUrl}
       className="w-full h-full border border-gray-500 rounded-2xl bg-black dark:bg-slate-950 object-contain" alt="" />
      </div>

      <div className=" md:w-1/2 mt-14 md:mt-0">
        <Link to={`/profile/${post?.ownerUsername}`} className="top h-30 mx-2 flex items-center gap-2">
       <Avatar src={avatarUrl}/> {post?.ownerUsername}
        </Link>

        {!showComments && <section>
          <div className="flex flex-col">
            <strong className="ml-5">Date : {new Date(post?.$createdAt).toDateString()}</strong>
            <strong className="ml-5">Updated At : {new Date(post?.$updatedAt).toDateString()}</strong>
          </div>
        <h1 className="mx-5 mb-3 my-3"><strong>Title : </strong><span className=" ml-2 tracking-widest">{post?.title}</span></h1>
        <h3 className="mx-5 max-h-80 overflow-y-scroll scrollbar-hide">          
          <strong>Discription : </strong>
          <span className=" tracking-widest">{post?.content}</span>
          </h3>
          <div className=" w-fit p-2  mx-2 my-2 rounded-sm ">
          <LikeBtn like = {isLike} onClick={
            isLike ? unLikePost : likePost
          }/>
          <strong className="text-pink-600">{likeCounts} Likes</strong>
          </div>
        </section>}

          <div onClick={()=>setShowComments(prev => !prev)} className={`text-center text-blue-500
           underline hover:text-blue-700 cursor-pointer ${!showComments? "mb-100" : ""} md:mb-2`}
           >{`${showComments ? "hide comments" : "show comments"}`}</div>

        {showComments && <div className=" mx-3 space-y-3 md:h-2/4 max-h-100  overflow-y-auto">
          {customQuery.comments?.map((comment) => (
            <CommentCard key={comment?.$id} post = {post} comment={comment}/>
          )
          )}
          {customQuery.hasNextPage ? <BufferLoading ref={ref}/> : <p className="text-center">{customQuery.comments.length>0 ? "No more comments" : "No comments"}</p>}
        </div>}
        <div className=" md:h-4/10 ">
        
        
      

 {showComments && <form  onSubmit={submitComment} //form
          action=""
          className="flex items-center gap-3 mb-30 border-t border-gray-200 dark:border-gray-700 pt-3 px-2"
          >
          <div><Avatar src={storageService.getAvatar(userProfile?.profilePic)}/></div>

          <input
            value={commentText}
            onChange={({target : {value}})=>setCommentText(value)}
              required = {true}
              type="text"
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 rounded-lg 
              border border-gray-300 dark:border-gray-600
              bg-gray-50 dark:bg-gray-700 
              text-sm focus:outline-none 
              focus:ring-2 focus:ring-blue-500"
              />

          <Button
            type="submit"
            buttonType="monochrome"
            color="Pink"
            >
            Post
          </Button>
        </form>}
        </div>
      </div>
    </div>

             


              </Container>
  );
}

export default Post;


































