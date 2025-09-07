import { UserCircle2Icon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import authservice from '../../backend/authService'
import databaseService from '../../backend/databaseService'
import storageService from '../../backend/storageService'
import { logout, setUserProfile } from '../../store/features/authSlice'
import Container from '../container/Container'
import BufferLoading from '../ui/BufferLoading'
import Button from '../ui/CustomBtn'
import Input from '../ui/Input'
import { Avatar, ConfirmPopup as PopupMessage, ThemeButton } from '../ui/UI_Index'
import UploadProfile from '../ui/UploadPost'
import { VerifyEmail } from '.'

function Settings({ title = "Edit Profile" }) {
    const userData = useSelector((state) => state.auth.userData)
    const [url, setUrl] = useState("")
    const [file, setFile] = useState(null)
    const [error, setError] = useState("")
    const [profileImage, setProfileImage] = useState("")
    const [preview, setPreview] = useState(false)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const [showPopup, setShowPopup] = useState(false)
    const userProfile = useSelector(state => state.auth.userProfile)
    const [password, setPassword] = useState({
        oldPass: "",
        newPass: ""
    })
    const dispatch = useDispatch()

    const [profileData, setProfileData] = useState({
        name: "",
        bio: "",
    })


    async function fetchProfileImage() {
        const imageUrl = await storageService.viewProfilePic(userProfile?.profilePic)

        setProfileImage(imageUrl)
    }
    useEffect(() => {

        if (userProfile?.profilePic) {

            const { bio, name } = userProfile
            setProfileData({ bio, name })
            fetchProfileImage()
        }
    }, [])

    const [msg, setMsg] = useState("")
    async function submitUpdate(e) {
        setMsg("")
        e.preventDefault()
        setLoading(true)
        await databaseService.updateProfile(userProfile?.$id, { ...profileData })
        setLoading(false)

       
        if (password.oldPass && password.newPass) {
            if (password.oldPass.length >= 8 && password.newPass.length >= 8) {
                try {
                  await  authservice.updatePassword({ password : password.newPass.trim().trimEnd().trimStart(),oldPassword : password.oldPass.trim().trimEnd().trimStart()})
                }
                catch {
                    setMsg("password updation failed!")
                }
            }
            else {
                setMsg("Invaid password Error!!")
            }
        }


    }

    async function changeProfileImage() {

        setProfileImage(url)
        setPreview(false)
        const res = await storageService.upLoadProfilePic(file)
        const documentId = res.$id
        await databaseService.updateProfile(userProfile?.$id, { profilePic: documentId })

    }


    function deleteUserAccount() {
        alert("Account Deleted sucessfully")
    }

    async function logoutAcconut() {
        await authservice.logoutAccount()
        dispatch(logout())
        dispatch(setUserProfile(null))
        navigate("/login")
    }

      if(!userData.emailVerification){
    return <VerifyEmail/>
  }

    return (
        <Container className='pb-20'>

            {showPopup && <PopupMessage
                message='Are you sure you want to delete your account?'
                response={(res) => {
                    if (res) deleteUserAccount()
                    setShowPopup(false)
                }}
                closeWindow={() => setShowPopup(false)}
            />}
            <div className='w-full flex flex-col items-end space-y-3'>
                <Button onClick={logoutAcconut} className='flex gap-x-2 cursor-pointer'>Logout<UserCircle2Icon /></Button>
                <ThemeButton />
            </div>
            <div className='space-y-4 mx-auto max-w-200 p-3 lg:px-8'>
                <h1 className='text-2xl font-bold text-center'>{title}</h1>
                
                <div className=' flex flex-col items-center space-y-3 md:flex-row md:space-y-0 justify-between w-full dark:bg-gray-800 bg-slate-300 p-3 rounded-2xl'>
                    <div className="left flex justify-between space-x-2 sm:space-x-5">
                        <Avatar src={profileImage} />
                        <div className='flex flex-col'>
                            <strong>{userProfile?.username}</strong>
                            <span className='font-light'>{userProfile?.name}</span>
                        </div>
                    </div>

                    <div className="right flex flex-wrap">
                        {userProfile?.profilePic && <Button
                            onClick={async () => {
                                setProfileImage("")
                                setPreview(false)
                                await storageService.deleteProfilePic(userProfile?.profilePic)
                                databaseService.updateProfile(userProfile?.$id, { profilePic: "" })
                            }}
                        >Delete Avatar</Button>}
                        <Button type='button' className='cursor-pointer text-nowrap'
                            buttonType='default'
                            onClick={changeProfileImage}
                            color='Blue'
                            disabled={!preview}
                        >
                            Change Avatar
                        </Button>
                    </div>
                </div>

                {preview && <div className='w-fit mx-auto'>
                    <img className='w-40 h-40 object-center object-cover rounded-full' src={url} alt="profile" />
                </div>}
                <UploadProfile getFile={(url, file, error) => {
                    setUrl(url)
                    setFile(file)
                    setError(error)
                    if (!error) setPreview(true)
                }} />
                {error && <p className='text-center text-red-700'>{error}</p>}


            </div>


            <form className='mb-30 sm:w-full md:w-2xl mx-auto mt-3 rounded-2xl border border-gray-500 p-3'>

                <section className="bio">

                    <label
                        htmlFor="message"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                        Edit Bio
                    </label>
                    <textarea
                        value={profileData.bio}
                        onChange={({ target: { value } }) => setProfileData(prev => ({ ...prev, bio: value }))}
                        id="message"
                        rows={4}
                        className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="Write your thoughts here..."
                        maxLength={100}
                    />


                </section>

                <Input disabled={loading} label="Name" placeholder="name" value={profileData.name}
                    onChange={({ target: { value } }) => setProfileData(prev => ({ ...prev, name: value }))} />
                <div disabled={loading} className='relative space-y-3'>
                    {/* <Input disabled={loading}
                        label="Username" placeholder="username" /> */}

                    {loading && <span className='absolute inset-0 top-20 scale-200'><BufferLoading /></span>}
                    <span className='text-red-600 mt-2'>Note : No white space character is allowed for password!!</span>
                    <Input disabled={loading} label="Old Password *" placeholder="Password" value = {password.oldPass} onChange={({ target: { value } }) => setPassword(prev => ({ ...prev, oldPass: value.trim() }))} />
                    <Input disabled={loading} label="New Password *" placeholder="Password" value = {password.newPass} onChange={({ target: { value } }) => setPassword(prev => ({ ...prev, newPass: value.trim() }))} />
                </div>


                <div className='mt-5'>
                    {msg && <p>{msg}</p>}
                    <Button className='cursor-pointer' buttonType='default' color='Blue' onClick={submitUpdate}>Update</Button>
                </div>
            </form>

        </Container>
    )
}

export default Settings
