import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import HomeCard from './HomeCard';

const RecipeContainer = () => {
    const [topRecipes, setTopRecipes] = useState([]);

    useEffect(() => {
        fetch('https://recipe-server-iota.vercel.app/top-recipes')
            .then(res => res.json())
            .then(data =>
                setTopRecipes(data))
            .catch(err =>
                console.error(err));
    }, []);

    return (
        <div className='py-12'>
            <h2 className='text-4xl font-bold text-center'> Top Recipes</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-10 mx-3 lg:mx-auto' >
                {
                    topRecipes.map((singleRecipe, index) =>
                        <HomeCard key={index} singleRecipe={singleRecipe}>
                        </HomeCard>)
                }
            </div>
            <div className='flex justify-center'>
                <Link to='/allRecipe'>
                    <div className="relative px-5 py-3 overflow-hidden font-medium text-gray-600 bg-gray-100 border border-gray-100 rounded-lg shadow-inner group">
                        <span className="absolute top-0 left-0 w-0 h-0 transition-all duration-200 border-t-2 border-gray-600 group-hover:w-full ease"></span>
                        <span className="absolute bottom-0 right-0 w-0 h-0 transition-all duration-200 border-b-2 border-gray-600 group-hover:w-full ease"></span>
                        <span className="absolute top-0 left-0 w-full h-0 transition-all duration-300 delay-200 bg-gray-600 group-hover:h-full ease"></span>
                        <span className="absolute bottom-0 left-0 w-full h-0 transition-all duration-300 delay-200 bg-gray-600 group-hover:h-full ease"></span>
                        <span className="absolute inset-0 w-full h-full duration-300 delay-300 bg-gray-900 opacity-0 group-hover:opacity-100"></span>
                        <span className="relative transition-colors duration-300 delay-200 group-hover:text-white ease">See All Recipes</span>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default RecipeContainer;