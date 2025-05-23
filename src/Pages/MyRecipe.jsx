import React, { useContext, useEffect, useState } from 'react';
import MyRecipeCard from './MyRecipeCard';
import { AuthContext } from '../Context/AuthContext';
import { Link, useLoaderData } from 'react-router';
import Loading from '../components/Loading';

const MyRecipe = () => {
    const { user } = useContext(AuthContext)
    // console.log(user);
    const initialRecipe = useLoaderData()

    const [recipes, setRecipes] = useState(initialRecipe);

    useEffect(() => {
        if (user?.email) {
            fetch(`${import.meta.env.VITE_baseurl}/my-recipes/${user.email}`)
                .then(res => res.json())
                .then(data => setRecipes(data));
        }
    }, [user?.email]);

    return (
        <div className='my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-3 lg:mx-auto lg:w-11/12'>
            {
                recipes.length > 0 ?
                    recipes.map(recipe =>
                        <MyRecipeCard key={recipe._id}
                            recipes={recipes}
                            setRecipes={setRecipes}
                            recipe={recipe}>
                        </MyRecipeCard>
                    )
                    :
                    (
                        <div className='col-span-3 min-h-screen flex justify-center items-center'>
                            <div>
                                <h1 className='text-4xl text-red-500 text-center '>You have no Recipe</h1>
                                <div className='text-2xl text-center mt-3'>
                                    <Link to='/addRecipe' className=''>
                                        <div className="relative inline-flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all bg-white rounded hover:bg-white group border border-violet-500">
                                            <span className="w-48 h-48 rounded rotate-[-40deg] bg-purple-600 absolute bottom-0 left-0 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>
                                            <span className="relative w-full text-left text-black transition-colors duration-300 ease-in-out group-hover:text-white">Add Recipe Now</span>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )
            }
        </div>
    );
};

export default MyRecipe;