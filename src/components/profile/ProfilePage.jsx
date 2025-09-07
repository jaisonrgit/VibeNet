import React, { useEffect, useState } from 'react'
import ProfilePosts from './ProfilePosts';
import protoImage from "../../assets/images/proto.png"
import Container from '../container/Container';
import UserPostCard from './UserPostCard';
import { Avatar, BufferLoading, Button } from '../ui/UI_Index';
import { Loader } from '../ui/UI_Index';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import databaseService from '../../backend/databaseService';
import UserNotFoundSVG from '../ui/UserNotFoundSVG';
import storageService from '../../backend/storageService';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
function ProfilePage() {
  const userData = useSelector(state => state.auth.userData)
  const userProfile = useSelector(state => state.auth.userProfile)
  const navigate = useNavigate()


  const { username } = useParams()
  const [isFollow, setIsFollow] = useState(false)
  const [profile, setProfile] = useState()
  const [loading, setLoading] = useState(true)
  const [isOwner, setIsOwner] = useState()
  const [error, setError] = useState(false)
  // const isOwner = username === userData?.prefs.username

  const [profileImage, setProfileImage] = useState("")
  
    const [userPostData, setUserPostData] = useState(
    {
      postsCount: 0,
      followerCounts: 0,
      followingCounts: 0,
    }
  )

  async function fetchProfileImage(documentId) {
    if (documentId) {
      const imageUrl = await storageService.viewProfilePic(documentId)
      setProfileImage(imageUrl)
    }
  }




  async function fetchProfile() {
   
    try {
      const profile = await databaseService.viewProfile({ username })
      setProfile(profile)
      await fetchProfileImage(profile?.profilePic)
      
      const data = {
        ownerId: profile?.userId,
        userId: userData?.$id
      }
      const likeRes = await databaseService.isUserFollowingThisCreator({ ...data })
      await fetchUserSocialStatus(data)
      
      setIsFollow(likeRes)
      const totalPostsCount = await databaseService.getUserTotalPostCount({ownerId : profile?.userId,ownerUsername : profile?.username})
      setUserPostData(prev => ({...prev,postsCount : totalPostsCount}))
      setError(false)
      setLoading(false)

      
    }
    catch (error) {
      setError(true)
      setLoading(false)
      
    }
  }

    const fetchUserSocialStatus = async ({ownerId,userId}) => {
    const follwers = await databaseService.getTotalFollowers({ownerId : ownerId})
    const following = await databaseService.getTotalFollowing({ownerId : ownerId})
      
    setUserPostData(prev => ({
      ...prev,
      followerCounts : follwers,
      followingCounts : following
    }))

    return
  }


  useEffect(() => {
    if (username === userProfile?.username) {
      setIsOwner(true)
      // setProfile(userProfile)
      // fetchProfileImage(userProfile?.profilePic)
      // fetchUserSocialStatus()
      // setLoading(false)
    }
    
      fetchProfile()     
    
  }, [username])











  async function followCreator() {
    const data = {
      ownerId: profile?.userId,
      userId: userData?.$id
    }
    const res = await databaseService.followCreator({ ...data })
    setIsFollow(res)
  }

  async function unFollowCreator() {
    const data = {
      ownerId: profile?.userId,
      userId: userData?.$id
    }
    const res = await databaseService.unFollowCreator({ ...data })
    setIsFollow(res)

  }



  const { ref, inView } = useInView()


  const [page,setPage] = useState(1)
  const [userPosts,SetUserPosts] = useState([])
  const [hasNextPage, setHasNextPage] = useState(true)
 async function fetchUserPosts(){
  const result = await databaseService.getUserAllPosts((page-1) * 10,10,{ownerId : profile?.userId})

  if(result){
    SetUserPosts((prev)=> ([...prev,...result.documents]))

    setPage((prev) => prev+1)
  }
  else{
    setHasNextPage(false)
  }

 }
  useEffect(()=>{
    if(inView){
      if(hasNextPage){
        fetchUserPosts()
      } 
        
    }
  },[inView,profile])


  if (loading) {
    return <Loader />
  }

  else if (error) {
    return (
      <div className='dark:text-white text-black h-screen flex flex-col items-center justify-center'>
        <h1 className=' xl:text-6xl font-bold text-2xl md:text-4xl dark:text-white text-center my-3'>User Not Found</h1>
        <UserNotFoundSVG />
      </div>
    )
  }

  return (
    <Container >
      <div className='xl:w-xl w-fit  flex flex-col sm:flex-row gap-y-4 items-center mx-auto  space-x-3 dark:text-white'>
        <div className="left w-20 sm:w-auto">
          <div className=''>
            <Avatar profileAvator={true} src={profileImage} className=' w-20 h-20' />
          </div>
        </div>
        <div className="right flex flex-col space-y-7 items-center">
          <div className="topp flex justify-start mr-0 md:mr-30 gap-10">
            <div className='md:text-2xl'>{profile?.username}</div>

            {
              (isOwner) ? <Button onClick={() => navigate("/settings")}
                buttonType='default' color='Dark' >Edit Profile</Button> :
                isFollow ? <Button onClick={unFollowCreator}
                  buttonType='default'
                  color="Dark" >Unfollow
                </Button> : <Button onClick={followCreator} buttonType='default' color='Blue'>Follow</Button>
            }

          </div>

          <ul className='space-y-2'>
            <li>Name : {profile?.name}</li>
            <li><strong>Date joined :</strong> {new Date(profile?.$createdAt).toDateString()}</li>
            <li>Bio : {profile?.bio} </li>
            <li className='space-x-3'>
              <span>{userPostData.postsCount} posts</span>
              <span>{userPostData.followerCounts} followers</span>
              <span>{userPostData.followingCounts} following</span>
            </li>
          </ul>
        </div>

      </div>
            <div className='flex flex-col'>

            <ProfilePosts>
          {userPosts?.map((post)=>{
           
           return <UserPostCard key={post?.$id}  post={post} />
          })}
            </ProfilePosts>
      
      {hasNextPage ? <div className='scale-130'>
          <BufferLoading ref={ref} />
        </div> : null}
            </div>
        
        
    </Container>
  )
}

export default ProfilePage
