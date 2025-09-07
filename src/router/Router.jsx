import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import App from "../App";
import {
    Home,
    Create,
    Profile,
    ViewPost,
    Search,
    Settings,
    Login,
    Signup,
    ErrorPage,
    VerifyEmail,
    Verify
} from "../components/page/index"

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<App />}  >
            <Route path="/" element={(
                <AuthLayout authentication = {true}>
                    <Home />
                </AuthLayout>
            )} />
            <Route path="/create" element={(
                <AuthLayout authentication = {true}>
                    <Create/>
                </AuthLayout>
            )} />
            <Route path="/profile/:username" element={(
                <AuthLayout authentication = {true}>
                    <Profile/>
                </AuthLayout>
            )} />
            <Route path="/search" element={(
                <AuthLayout authentication = {true}>
                    <Search />
                </AuthLayout>
            )} />
            <Route path="/settings" element={(
                <AuthLayout authentication = {true}>
                    <Settings />
                </AuthLayout>
            )} />
            <Route path="/login" element={(
                <AuthLayout authentication = {false}>
                    <Login />
                </AuthLayout>
            )} />
            <Route path="/signup" element={(
                <AuthLayout authentication = {false}>
                    <Signup />
                </AuthLayout>
            )} />
            <Route path="/view-post/:documentId" element={(
                <AuthLayout authentication = {true}>
                    <ViewPost />
                </AuthLayout>
            )} />

            <Route path="/edit-post/:documentId" element = {(
                <AuthLayout authentication = {true}>
                    <Create/>
                </AuthLayout>
            )}/>

            <Route path="/verify-email" element = {<Verify/>}/>
            
            <Route path="*" element = {<ErrorPage/>}/>
        </Route>
    )
)

export default router