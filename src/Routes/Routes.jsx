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
import RecipeDetails from "../Pages/RecipeDetails";
import UpdateRecipe from "../components/UpdateRecipe";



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
                loader: ({params}) => fetch(`http://localhost:3000/my-recipes/${params.email}`),
                element: (
                    <PrivateRoute>
                        <MyRecipe></MyRecipe>
                    </PrivateRoute>
                ),
            },
            {
                path: '/recipe-details/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/recipes/${params.id}`),
                element: (
                    <PrivateRoute>
                        <RecipeDetails></RecipeDetails>
                    </PrivateRoute>
                )
            },
            {
                path: '/update-recipe/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/recipes/${params.id}`),
                Component: UpdateRecipe,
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