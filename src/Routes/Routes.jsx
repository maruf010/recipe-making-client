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
import Loading from "../components/Loading";



export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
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
                loader: () => fetch('http://localhost:3000/recipes'),
                Component: AllRecipe,
                hydrateFallbackElement: <Loading></Loading>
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
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: '/recipe-details/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/recipes/${params.id}`),
                element: (
                    <PrivateRoute>
                        <RecipeDetails></RecipeDetails>
                    </PrivateRoute>
                ),
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: '/update-recipe/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/recipes/${params.id}`),
                Component: UpdateRecipe,
                hydrateFallbackElement: <Loading></Loading>,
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