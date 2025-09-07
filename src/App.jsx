import { useEffect, useState } from 'react'
import DesktopNavbar from './components/layout/Navbars/DesktopNavbar'
import MobileNavbar from './components/layout/Navbars/MobileNavbar'
import { Loader } from "./components/ui/UI_Index"
import  Container  from "./components/container/Container"
import { Outlet, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import authservice from './backend/authService'
import databaseService from './backend/databaseService'
import { login,logout,setUserProfile } from './store/features/authSlice'
import { useDispatch } from 'react-redux';
function App() {
  const dispatch = useDispatch()
  const theme = useSelector(state => state.theme)
  const authStatus = useSelector(state => state.auth.authStatus) 
  const [isLoading,setisLoading] = useState(true)
  const navigate = useNavigate()

  async function getCurrentUserAccountAndProfile() {
    try{
      const userData = await authservice.getCurrentUserAccount()
      const userProfile = await databaseService.getUserProfileByUserId({userId : userData.$id})
      dispatch(login(userData))
      dispatch(setUserProfile(userProfile.documents[0]))
    }
    catch(error){
    dispatch(logout())
    console.log(error)
    }
    finally{
      setisLoading(false)
    }
  }

 useEffect(()=>{
   document.documentElement.className = theme
  getCurrentUserAccountAndProfile()
 },[authStatus])
    

  if(isLoading){
   return (
   <Container className="mx-auto">
    <Loader/>
   </Container>
  )
  }

  else{
    return (
    <>
     {authStatus &&<DesktopNavbar className='hidden md:flex'/>}
    {authStatus && <MobileNavbar className='md:hidden'/>}
    <main className='scrollbar-hide overflow-y-hidden'>
      {/* <Container className='dark:bg-black'> */}
        <Outlet/>
      {/* </Container> */}
    </main>
    </>
  )
  }
}

export default App
