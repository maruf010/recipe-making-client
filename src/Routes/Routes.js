import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Root from "../Layout/Root";
import SignUp from "../Pages/SignUp";
import SignIn from "../Pages/SignIn";
import AllRecipe from "../Pages/AllRecipe";
import AddRecipe from "../Pages/AddRecipe";
import MyRecipe from "../Pages/MyRecipe";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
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
                Component: AllRecipe
            },
            {
                path: '/addRecipe',
                Component: AddRecipe
            },
            {
                path: '/myRecipe',
                Component: MyRecipe
            }
        ]
    },
]);