import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import MyRecipeCard from './MyRecipeCard';

const MyRecipe = () => {
    const initialRecipes = useLoaderData()
    console.log(initialRecipes);
    const [recipes, setRecipes] = useState(initialRecipes);

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 gap-10 lg:w-11/12 mx-5 lg:mx-auto'>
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