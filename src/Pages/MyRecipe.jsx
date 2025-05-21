import React, { useContext, useEffect, useState } from 'react';
import MyRecipeCard from './MyRecipeCard';
import { AuthContext } from '../Context/AuthContext';
import { useLoaderData } from 'react-router';

const MyRecipe = () => {
    const { user } = useContext(AuthContext)
    console.log(user);
    const initialRecipe = useLoaderData()
    // console.log(initialRecipe);
    
    const [recipes, setRecipes] = useState(initialRecipe);

    useEffect(() => {
        if (user?.email) {
            fetch(`http://localhost:3000/my-recipes/${user.email}`)
                .then(res => res.json())
                .then(data => setRecipes(data));
        }
    }, [user?.email]);

    return (
        <div className='min-h-screen grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 gap-10 lg:w-11/12 mx-5 lg:mx-auto'>
            {
                recipes.map(recipe =>
                    <MyRecipeCard key={recipe._id}
                        recipes={recipes}
                        setRecipes={setRecipes}
                        recipe={recipe}></MyRecipeCard>
                )
            }
        </div>
    );
};

export default MyRecipe;