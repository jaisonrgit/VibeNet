import React, { useEffect, useState } from 'react'
import { Input } from "../ui/UI_Index"
import Button from '../ui/CustomBtn'
import { useNavigate, useParams } from 'react-router-dom'
import createPostImage from "../../assets/images/bg-1.png"
import Container from "../container/Container"
import { UploadProfile as UploadPost } from '../ui/UI_Index'
import { X } from 'lucide-react'
import config from '../../config/config'
import storageService from '../../backend/storageService'
import databaseService from '../../backend/databaseService'
import { useSelector } from 'react-redux'
import { VerifyEmail } from '.'
function Create({ post = {} }) {
  const [url, setUrl] = useState("")
  const [file, setFile] = useState(null)
  const [error, setError] = useState("")
  const [profileImage, setProfileImage] = useState("")
  const [title, setTitle] = useState("title")
  const [content, setContent] = useState("discription")
  const navigate = useNavigate()
  const userData = useSelector(state => state.auth.userData)
  const userProfile = useSelector(state => state.auth.userProfile)
  const { documentId } = useParams()
  const [$isEdit, $setisEdit] = useState(false)

  const [editPostData,setEditPostData] = useState()
  async function fetchSelectedPost() {
    const res = await databaseService.viewPost(documentId)
    setEditPostData(res)
    const storageId = res?.storageId
    const postUrl = await storageService.viewPostFile(storageId)
    setUrl(postUrl)
    setTitle(res?.title)
    setContent(res?.content)
  }

  useEffect(() => {
    if (documentId) {
      $setisEdit(true)
      fetchSelectedPost()
    }
  }, [])

  const uploadPost = async (e) => {
    e.preventDefault()
    if (!file) {
      setError("File not uploaded!")
      return
    }
    try {
      const fileId = await storageService.upLoadPost(file)
      const data = {
        ownerId: userData.$id,
        storageId: fileId.$id,
        title: title,
        content: content,
        ownerUsername: userProfile.username
      }
      const newPost = await databaseService.createPost({ ...data })
      // console.log(data)
      navigate(`/view-post/${newPost.$id}`)
    } catch (error) {
      console.log(error)
    }
  }


  async function updatePost() {

   
    if(file){
      await storageService.deletePost(editPostData.storageId)
     const response = await storageService.upLoadPost(file)

     const data = {
      title: title,
      content: content,
      storageId: response.$id
    }

    await databaseService.updatePost(documentId, { ...data })
    navigate(`/view-post/${documentId}`)
    console.log(file)
    console.log(editPostData)

    }
    
    else if(!file){
      const data = {
      title: title,
      content: content,
    }
    await databaseService.updatePost(documentId, { ...data })
    navigate(`/view-post/${documentId}`)
    }

  }

  if(!userData.emailVerification){
    return <VerifyEmail/>
  }

  return (
    <Container className='md:px-20 pt-3'>

      <div className=''>
        {$isEdit && <Button onClick={()=>navigate(`/view-post/${documentId}`)} buttonType='default' color='Blue'>Back</Button>}
        {!url && <>
          <h1 className='text-center text-3xl font-bold text-pink-600 my-3 animate-bounce '>Upload your Post</h1>
          <UploadPost className="xl:w-2/3 mx-auto"
            getFile={(url, file, error) => {
              setUrl(url)
              setFile(file)
              setError(error)
            }}
          />
        </>}
        {error && <p className='text-center text-red-700'>{error}</p>}
        <section className='space-y-10'>

          {url && <div className=' mx-auto   relative'>
            <div className=' cursor-pointer w-full px-10 font-bold 
          select-none absolute
           text-white flex justify-end 
           text-2xl '
              onClick={() => setUrl("")}
            >

            </div>

            <div className='relative mx-auto w-80 sm:w-120 md:w-140 lg:w-200 p-6'>
              <img className='dark:shadow-2xl shadow-pink-600 w-full border-1 rounded-2xl' src={url} alt="" />
              <button className='absolute inset-0 flex justify-end p-10'>
                <X onClick={() => setUrl("")} className='text-white cursor-pointer' />
              </button>
            </div>

          </div>}



          {url && <form className='border-2 p-3 mx-auto lg:w-4xl rounded-2xl ' onSubmit={uploadPost}>

            <Input value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100} label="Title" placeholder="Title" />
            <label htmlFor="discription">Discription</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              id="discription"
              rows={4}
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Write your thoughts here..."
              maxLength={300}
            />
            <div className='w-full flex justify-center'>
              {!$isEdit ? <Button
                className='cursor-pointer m-3'
                buttonType='monochrome'
                color='Pink'
                type='submit'
              >Submit</Button>
                :
                <Button onClick={updatePost} className='mt-3' buttonType='shadows' color='Blue'>Update</Button>
              }
            </div>
          </form>}



        </section>




      </div>



    </Container>
  )

}

export default Create
