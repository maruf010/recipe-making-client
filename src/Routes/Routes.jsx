import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Root from "../Layout/Root";
import SignUp from "../Pages/SignUp";
import SignIn from "../Pages/SignIn";
import AllRecipe from "../Pages/AllRecipe";
import AddRecipe from "../Pages/AddRecipe";
import Profile from "../Pages/Profile";
import UpdateProfile from "../Pages/UpdateProfile";
import PrivateRoute from "../Context/PrivateRoute";
import ErrorPage from "../Pages/ErrorPage";
import MyRecipe from "../Pages/MyRecipe";
import ForgotPasswordPage from "../components/ForgotPasswordPage";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('http://localhost:3000/recipes'),
                Component: Home,
            },
            {
                path: '/signUp',
                Component: SignUp
            },
            {
                path: '/signIn',
                Component: SignIn
            },
            {
                path: '/allRecipe',
                loader: () => fetch('http://localhost:3000/recipes'),
                Component: AllRecipe
            },
            {
                path: '/addRecipe',
                element: (
                    <PrivateRoute>
                        <AddRecipe></AddRecipe>
                    </PrivateRoute>
                )
            },
            {
                path: '/myRecipe',
                element: (
                    <PrivateRoute>
                        <MyRecipe></MyRecipe>
                    </PrivateRoute>
                )
            },
            {
                path: '/profile',
                Component: Profile
            },
            {
                path: '/updateProfile',
                Component: UpdateProfile
            },
            {
                path: '/forget-password',
                Component: ForgotPasswordPage
            }

        ]
    },
]);