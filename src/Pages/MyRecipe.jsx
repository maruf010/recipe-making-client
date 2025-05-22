import React, { useContext, useEffect, useState } from 'react';
import MyRecipeCard from './MyRecipeCard';
import { AuthContext } from '../Context/AuthContext';
import { useLoaderData } from 'react-router';

const MyRecipe = () => {
    const { user } = useContext(AuthContext)
    // console.log(user);
    const initialRecipe = useLoaderData()

    const [recipes, setRecipes] = useState(initialRecipe);

    useEffect(() => {
        if (user?.email) {
            fetch(`https://recipe-server-iota.vercel.app/my-recipes/${user.email}`)
                .then(res => res.json())
                .then(data => setRecipes(data));
        }
    }, [user?.email]);

    return (
        <div className='my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-3 lg:mx-auto lg:w-11/12'>
            {
                recipes.map(recipe =>
                    <MyRecipeCard key={recipe._id}
                        recipes={recipes}
                        setRecipes={setRecipes}
                        recipe={recipe}>
                        </MyRecipeCard>
                )
            }
        </div>
    );
};

export default MyRecipe;