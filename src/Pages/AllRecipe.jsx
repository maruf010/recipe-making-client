import React, { useEffect, useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import Loading from '../components/Loading';

const AllRecipe = () => {
    const [recipes, setRecipes] = useState([]);
    const [cuisineFilter, setCuisineFilter] = useState("");

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const url = cuisineFilter.trim()
                    ? `${import.meta.env.VITE_baseurl}/recipes?cuisine=${encodeURIComponent(cuisineFilter.trim())}`
                    : `${import.meta.env.VITE_baseurl}/recipes`;

                const res = await fetch(url);
                const data = await res.json();
                setRecipes(data);
            } catch (err) {
                console.error("Error fetching recipes:", err);
            }
        };

        fetchRecipes();
    }, [cuisineFilter]);



    return (
        <div className='min-h-screen mx-5 md:w-11/12 md:mx-auto '>
            <div className='my-5'>
                <select
                    className='select select-bordered w-full max-w-xs'
                    value={cuisineFilter}
                    onChange={(e) => setCuisineFilter(e.target.value)}
                >
                    <option value="">All Cuisines</option>
                    <option value="Italian">Italian</option>
                    <option value="Mexican">Mexican</option>
                    <option value="Indian">Indian</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Others">Others</option>
                </select>
            </div>
            <div className='my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                {
                    recipes.length > 0 ? recipes.map(recipe => (
                        <RecipeCard
                            key={recipe._id}
                            recipe={recipe}
                        />
                    )) : (
                        <div className='flex flex-col justify-center items-center'>
                            <h2 className='text-4xl font-medium text-red-500'>No Recipe in this Cuisine</h2>
                            <div className="flex flex-col m-8 rounded shadow-md w-60 sm:w-80 animate-pulse h-96">
                                <div className="h-48 rounded-t dark:bg-gray-300"></div>
                                <div className="flex-1 px-4 py-8 space-y-4 sm:p-8 dark:bg-gray-50">
                                    <div className="w-full h-6 rounded dark:bg-gray-300"></div>
                                    <div className="w-full h-6 rounded dark:bg-gray-300"></div>
                                    <div className="w-3/4 h-6 rounded dark:bg-gray-300"></div>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default AllRecipe;