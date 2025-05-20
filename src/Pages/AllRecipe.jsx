import React from 'react';
import { useLoaderData } from 'react-router';
import RecipeCard from '../components/RecipeCard';
import Home from './Home';

const AllRecipe = () => {
    const recipes = useLoaderData()

    return (
        <div className='mx-5 md:w-11/12 md:mx-auto '>
            <div className='my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                {
                    recipes.map(recipe => <RecipeCard
                        key={recipe._id}
                        recipe={recipe}
                    ></RecipeCard>
                )
                }
            </div>
        </div>
    );
};

export default AllRecipe;